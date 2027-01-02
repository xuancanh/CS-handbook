import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';
import { PerceptualLatencySpringLab } from './labs/PerceptualLatencySpringLab';

function DirectManipulationDiagramSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between indirect command interface with wide gulf of execution and direct manipulation with continuous feedback loop"
    >
      {/* Left: Command-based */}
      <rect x="24" y="24" width="368" height="172" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="208" y="48" textAnchor="middle" fontSize="13" fontWeight="750" fill="var(--danger)">Indirect / Form-Based Control</text>
      <rect x="46" y="68" width="128" height="52" rx="7" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="110" y="90" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">User Goal</text>
      <text x="110" y="107" textAnchor="middle" fontSize="10" fill="var(--text-muted)">“Move card to #2”</text>

      <rect x="242" y="68" width="128" height="52" rx="7" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="306" y="90" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">Typed Syntax</text>
      <text x="306" y="107" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--danger)">rank=2; save()</text>

      <line x1="176" y1="94" x2="238" y2="94" stroke="var(--danger)" strokeWidth="2" strokeDasharray="4 3" />
      <text x="208" y="148" textAnchor="middle" fontSize="11" fill="var(--text-secondary)">Wide Gulf of Execution &amp; Evaluation</text>
      <text x="208" y="168" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Result hidden until Submit; hard to undo mentally.</text>

      {/* Right: Direct Manipulation */}
      <rect x="428" y="24" width="368" height="172" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="612" y="48" textAnchor="middle" fontSize="13" fontWeight="750" fill="var(--ok)">Direct Manipulation (Shneiderman)</text>
      <rect x="452" y="68" width="128" height="52" rx="7" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="516" y="90" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">Pointer / Finger</text>
      <text x="516" y="107" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Grab &amp; slide card</text>

      <rect x="644" y="68" width="128" height="52" rx="7" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="708" y="90" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">Live Object</text>
      <text x="708" y="107" textAnchor="middle" fontSize="10" fill="var(--ok)">60–120 fps motion</text>

      {/* Feedback loop arrows */}
      <path d="M 582 84 Q 612 72 642 84" fill="none" stroke="var(--ok)" strokeWidth="2" />
      <path d="M 642 106 Q 612 118 582 106" fill="none" stroke="var(--accent)" strokeWidth="2" />
      <text x="612" y="148" textAnchor="middle" fontSize="11" fill="var(--text-secondary)">1. Continuous visual representation</text>
      <text x="612" y="166" textAnchor="middle" fontSize="10" fill="var(--text-muted)">2. Physical gestures · 3. Rapid, reversible feedback</text>
    </svg>
  );
}

function SpringRegimesSvg() {
  return (
    <svg
      viewBox="0 0 820 196"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Three damped harmonic oscillator step responses: underdamped oscillates past target, critically damped settles fastest without overshoot, overdamped approaches sluggishly"
    >
      <rect x="28" y="18" width="764" height="148" rx="8" fill="var(--bg-code)" stroke="var(--border)" />
      {/* Target rest line */}
      <line x1="60" y1="68" x2="770" y2="68" stroke="var(--text-faint)" strokeWidth="1.2" strokeDasharray="5 4" />
      <text x="54" y="72" textAnchor="end" fontSize="10" fill="var(--text-faint)">target</text>
      <text x="54" y="146" textAnchor="end" fontSize="10" fill="var(--text-faint)">start</text>

      {/* Underdamped (blue, oscillates) */}
      <path
        d="M 60 144 C 125 144, 155 24, 210 24 C 255 24, 285 96, 330 92 C 375 88, 405 56, 455 62 C 505 68, 550 71, 760 68"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.5"
      />
      {/* Critically damped (green, fastest clean settle) */}
      <path
        d="M 60 144 C 145 144, 195 68, 320 68 L 760 68"
        fill="none"
        stroke="var(--ok)"
        strokeWidth="2.8"
      />
      {/* Overdamped (amber, sluggish) */}
      <path
        d="M 60 144 C 180 144, 310 92, 520 74 C 620 69, 700 68, 760 68"
        fill="none"
        stroke="var(--warn)"
        strokeWidth="2.3"
        strokeDasharray="6 3"
      />

      {/* Legend pills */}
      <rect x="470" y="114" width="304" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <line x1="484" y1="128" x2="508" y2="128" stroke="var(--accent)" strokeWidth="2.5" />
      <text x="515" y="132" fontSize="10.5" fill="var(--text)">Underdamped (zeta &lt; 1): bouncy</text>
      <line x1="484" y1="144" x2="508" y2="144" stroke="var(--ok)" strokeWidth="2.8" />
      <text x="515" y="148" fontSize="10.5" fill="var(--text)">Critical (zeta = 1): crisp, zero overshoot</text>

      <text x="410" y="185" textAnchor="middle" fontSize="11" fill="var(--text-muted)">
        Overdamped (amber dashed, zeta &gt; 1) never overshoots, but feels sluggish and “muddy” during fast UI navigation.
      </text>
    </svg>
  );
}

export const directManipulationMotionTopic: Topic = {
  id: 'direct-manipulation-springs',
  number: '5.2',
  title: 'Direct Manipulation, Spring Physics & Momentum',
  summary:
    'Shneiderman’s direct manipulation invariants, why springs beat fixed-duration easing curves for interruptible gestures, damped harmonic oscillator math, momentum projection, and an interactive lab.',
  status: 'ready',
  sections: [
    {
      id: 'direct-manipulation-principles',
      number: '5.2.1',
      title: 'Direct Manipulation & Continuous Feedback',
      depth: 'concept',
      summary:
        'Understand Shneiderman’s three pillars of direct manipulation and Norman’s gulfs of execution and evaluation.',
      terms: [
        'Direct manipulation',
        'Gulf of execution',
        'Gulf of evaluation',
        'Interruptible animation',
        'Spatial continuity',
      ],
      slides: [
        {
          id: 'hci05-dm-primer',
          title: 'Why Dragging a File Feels Safer Than Typing a Command',
          subtitle: 'Bridging intention and outcome with continuous physical metaphors',
          tag: 'Motivation & Primer',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Everyday Intuition</div>
                <p style={{ margin: 0, fontSize: '0.91rem', lineHeight: 1.55 }}>
                  When you drag a Trello/Linear card across columns, other cards slide aside <em>while your finger is still moving</em>, and a faint shadow previews the landing slot. If you change your mind halfway, you simply pull it back. That tight physical loop is <strong>Direct Manipulation</strong> — coined by Ben Shneiderman in 1983.
                </p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Core Vocabulary</div>
                  <ul className="kv-list" style={{ margin: 0, paddingLeft: '1.1rem' }}>
                    <li><strong>Gulf of execution:</strong> Effort required to figure out <em>how</em> to express your goal in the UI.</li>
                    <li><strong>Gulf of evaluation:</strong> Effort required to tell <em>whether</em> the system actually did what you intended.</li>
                    <li><strong>Reversibility:</strong> Undoing an action should be just as effortless as performing it.</li>
                  </ul>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Motion Vocabulary</div>
                  <ul className="kv-list" style={{ margin: 0, paddingLeft: '1.1rem' }}>
                    <li><strong>Interruptible motion:</strong> User can grab a moving drawer mid-flight without waiting for a timer to end.</li>
                    <li><strong>Velocity handoff:</strong> When a finger releases a sheet, the animation preserves the finger’s exact speed.</li>
                    <li><strong>Easing curve:</strong> Fixed-time CSS curve like <code>ease-out</code> (ignores real finger momentum).</li>
                  </ul>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Direct manipulation collapses both Norman’s <em>Gulf of Execution</em> and <em>Gulf of Evaluation</em>. Rather than remembering syntax (like editing a numeric “Position” input box and clicking Save), you act directly on the visible representation of the object and watch every intermediate frame respond immediately.
              </p>
              <p>
                Note the trade-off: direct manipulation excels at <strong>exploratory, spatial, one-by-one tasks</strong> (dragging slides, pinching maps, scrubbing video), whereas command/bulk interfaces (SQL, multi-select scripts, keyboard palettes) win for <strong>repetitive batch operations</strong> over thousands of items.
              </p>
            </>
          ),
        },
        {
          id: 'hci05-dm-diagram',
          title: 'Command Loop vs. Direct Manipulation Loop',
          subtitle: 'Shneiderman’s three invariants side by side with indirect forms',
          tag: 'Core Diagram',
          visual: <DirectManipulationDiagramSvg />,
          notes: (
            <>
              <p>
                Verify any gesture interface against Shneiderman’s three original invariants:
              </p>
              <ol>
                <li><strong>Continuous representation</strong> of the object of interest (the card stays visible under the pointer).</li>
                <li><strong>Physical actions / labeled gestures</strong> instead of complex syntax (drag, pinch, flick).</li>
                <li><strong>Rapid, incremental, reversible operations</strong> whose effect is immediately visible (release outside the drop zone and it glides home).</li>
              </ol>
            </>
          ),
        },
        {
          id: 'hci05-dm-worked',
          title: 'Worked Example: Velocity Handoff on a Mobile Bottom Sheet',
          subtitle: 'Why fixed-duration cubic-bezier breaks mid-gesture continuity',
          tag: 'Worked Example',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Fixed CSS Transition (300 ms ease-out)</div>
                <p style={{ margin: 0, fontSize: '0.84rem', lineHeight: 1.55 }}>
                  User flicks a sheet upward at <strong>1,800 px/s</strong> with <strong>200 px</strong> left to go:<br />
                  • ease-out starts at 0 px/s or fixed curve slope → sudden visible <strong>braking jolt</strong>.<br />
                  • If the user grabs it at <em>t</em> = 120 ms, the curve restarts from zero velocity.<br />
                  • Slow flick (150 px/s) and fast flick (1,800 px/s) both take the exact same <strong>300 ms</strong> — feels artificial!
                </p>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Spring Physics (Velocity Preserved)</div>
                <p style={{ margin: 0, fontSize: '0.84rem', lineHeight: 1.55 }}>
                  Same <strong>200 px</strong> remaining, seeded with <strong>v₀ = 1,800 px/s</strong>:<br />
                  • First animation frame moves at 1,800 px/s × 16.7 ms = <strong>30 px</strong> — zero seam!<br />
                  • Sheet smoothly decelerates to rest (or subtly rebounds if underdamped).<br />
                  • Mid-flight grab simply replaces the spring target with the pointer position; re-release keeps current <em>v</em>.
                </p>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Human motor vision tracks <em>first-derivative continuity</em> (velocity). When a sheet moves under your finger at 1,800 px/s and abruptly switches to a 300 ms cubic-bezier curve that starts much slower, your eye registers a tiny “snag” at the release frame — even if the app runs at a locked 120 Hz.
              </p>
              <p>
                Spring physics solves this automatically because a spring is defined by <em>position and velocity</em> (<MathFormula tex="x, v" />), never by a rigid start-to-end wall-clock duration.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'spring-physics-momentum',
      number: '5.2.2',
      title: 'Spring Physics, Damping Ratio & Momentum Projection',
      depth: 'internals',
      summary:
        'Derive the damped harmonic oscillator regimes and Apple/Android exponential flick-momentum projection formula.',
      terms: ['Damped harmonic oscillator', 'Natural frequency', 'Damping ratio', 'Critical damping', 'Momentum projection'],
      slides: [
        {
          id: 'hci05-spring-curves',
          title: 'Visualizing the Three Damping Regimes',
          subtitle: 'How stiffness k, damping c, and mass m shape every micro-interaction',
          tag: 'Visual Guide',
          visual: <SpringRegimesSvg />,
          notes: (
            <>
              <p>
                Every physical UI spring in iOS SwiftUI, Android Jetpack Compose, Framer Motion, and React Spring runs the exact same second-order differential equation: <MathFormula tex="m x'' + c x' + k x = 0" />.
              </p>
              <ul>
                <li><strong>Underdamped (ζ &lt; 1):</strong> Energetic and playful; overshoots target then rings down. Great for small likes/badges or gentle sheet bounces (typically ζ ≈ 0.72–0.85).</li>
                <li><strong>Critically damped (ζ = 1):</strong> Fastest mathematically possible settle with <strong>zero overshoot</strong>. Ideal for production menus, modals, and data-heavy tables where bounce feels distracting.</li>
                <li><strong>Overdamped (ζ &gt; 1):</strong> Zero overshoot, sluggish creep to rest. Rarely desired unless simulating heavy oil or extreme friction.</li>
              </ul>
            </>
          ),
        },
        {
          id: 'hci05-spring-derivation',
          title: 'Deriving the Damping Ratio & Momentum Projection',
          subtitle: 'Closed-form math used by iOS Fluid Interfaces and Jetpack Compose',
          tag: 'Formal Math',
          visual: (
            <Derivation
              title="Damped Harmonic Oscillator & Flick Landing Projection"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Force balance (Hooke spring + viscous friction)',
                  tex: 'm\\ddot{x} + c\\dot{x} + kx = 0',
                  note: 'x = distance from target rest (0), m = mass, k = stiffness (pull strength), c = damping (friction/drag).',
                },
                {
                  label: '2. Natural frequency & dimensionless damping ratio',
                  tex: '\\omega_0 = \\sqrt{\\frac{k}{m}}, \\qquad \\zeta = \\frac{c}{2\\sqrt{km}}',
                  note: 'ω₀ sets speed (higher = snappier). ζ alone classifies regime: ζ < 1 bouncy, ζ = 1 critical, ζ > 1 sluggish.',
                },
                {
                  label: '3. Critical damping rule of thumb for UI engineers',
                  tex: 'c_{\\text{crit}} = 2\\sqrt{km}',
                  note: 'Example: m = 1, k = 256 → c_crit = 2 × √256 = 32 N·s/m. Set c ≈ 26–32 for crisp, modern product motion.',
                },
                {
                  label: '4. Momentum projection for flick-to-snap scrolling',
                  tex: 'x_{\\text{proj}}(v_0, d) = x_0 + \\frac{v_0}{1000} \\cdot \\frac{d}{1 - d}',
                  note: 'Apple WWDC "Designing Fluid Interfaces" formula: d = per-ms decay rate (typically 0.998 for scroll views, 0.990 fast snap).',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Step 4 explains how iOS decides which carousel card or bottom-sheet detent a flick should land on! Instead of checking only <em>where your finger stopped</em>, the engine projects where the scrolling momentum <em>would naturally coast to a halt</em> under exponential drag <MathFormula tex="d = 0.998" /> per millisecond:
              </p>
              <p>
                At a brisk flick of <MathFormula tex="v_0 = 1500\text{ px/s}" /> with <MathFormula tex="d = 0.998" />, the projected travel is <MathFormula tex="1.5 \times (0.998 / 0.002) = 748.5\text{ px}" />. The UI then attaches a critically damped spring to the snap point closest to that projected destination!
              </p>
            </>
          ),
        },
        {
          id: 'hci05-spring-check',
          title: 'Quick Check: Tuning a Distracting Bouncy Drawer',
          subtitle: 'Compute the exact critical damping coefficient by hand',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A navigation drawer uses mass m = 1 kg and stiffness k = 400 N/m, currently paired with damping c = 14 N·s/m. QA reports it wobbles awkwardly past the screen edge."
              prompt="What is the minimum damping value c that eliminates all overshoot (critical damping)?"
              options={[
                { id: 'a', label: 'c = 20 N·s/m' },
                { id: 'b', label: 'c = 40 N·s/m' },
                { id: 'c', label: 'c = 80 N·s/m' },
                { id: 'd', label: 'c = 400 N·s/m' },
              ]}
              correctId="b"
              explanation="Critical damping is c_crit = 2 × sqrt(k × m) = 2 × sqrt(400 × 1) = 2 × 20 = 40 N·s/m. At c = 14, the damping ratio was ζ = 14 / 40 = 0.35 (heavily underdamped)."
            />
          ),
          notes: (
            <>
              <p>
                Recognizing <MathFormula tex="c_{\text{crit}} = 2\sqrt{km}" /> lets you diagnose “bouncy UI” bugs in seconds instead of guessing random magic numbers.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'latency-spring-lab-section',
      number: '5.2.3',
      title: 'Interactive Lab: Spring Physics & Perceptual Masking',
      depth: 'mechanism',
      summary:
        'Test spring damping ratios, velocity handoff, Miller/Card latency bands, optimistic rollback failures, and vestibular accessibility guidance.',
      terms: ['Reduced motion', 'Vestibular safety', 'Prefers-reduced-motion', 'CSS linear()'],
      slides: [
        {
          id: 'hci05-lab-slide',
          title: 'Experiment: Tune Springs & Feel the Miller/Card Bands',
          subtitle: 'Compare playful bounce vs. critical settle and trigger a simulated 500 rollback',
          tag: 'Interactive Lab',
          visual: <PerceptualLatencySpringLab />,
          notes: (
            <>
              <p>Try these three quick experiments in the lab above:</p>
              <ol>
                <li>Click <strong>Playful Bounce</strong>, hit <strong>Flick</strong>, and notice the overshoot %. Then click <strong>Snap Critical</strong> — the puck arrives faster with zero rebound.</li>
                <li>Drag the <strong>Simulated Delay</strong> slider across 100 ms, 1,000 ms, and 10,000 ms to watch the Miller/Card feedback rules shift.</li>
                <li>Switch masking to <strong>Optimistic UI</strong>, check <strong>Simulate server 500 error</strong>, and click <strong>Toggle Star</strong> to watch instant feedback followed by a clean honest rollback.</li>
              </ol>
            </>
          ),
        },
        {
          id: 'hci05-motion-a11y',
          title: 'Vestibular Accessibility & Staff Production Triage',
          subtitle: 'Respecting prefers-reduced-motion and avoiding motion-induced nausea',
          tag: 'Accessibility & Triage',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Vestibular Safety Rules</div>
                    <ul className="kv-list" style={{ margin: 0, paddingLeft: '1.1rem' }}>
                      <li>Honor <code>@media (prefers-reduced-motion: reduce)</code> — replace large slides, zooms, and parallax with short cross-fades (≤ 120 ms) or instant snaps.</li>
                      <li>Do <strong>not</strong> remove essential state indicators (focus rings, loading progress, error shake color cues).</li>
                      <li>Avoid multi-plane parallax and aggressive zoom scaling, which cause dizziness/migraine in vestibular-sensitive users.</li>
                    </ul>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Modern CSS &amp; Engine Tools (2024–2026)</div>
                    <ul className="kv-list" style={{ margin: 0, paddingLeft: '1.1rem' }}>
                      <li><strong>CSS <code>linear()</code> easing:</strong> Compiles sampled spring physics into GPU-only compositor keyframes with zero JS per frame.</li>
                      <li><strong>iOS/Android springs:</strong> Prefer <code>response</code> + <code>dampingRatio</code> over raw duration so velocity stays interruptible.</li>
                      <li><strong>Telemetry:</strong> Track <em>dropped frames (&gt; 16.7 ms)</em> and <em>INP p75</em> per route, not lab laptop averages.</li>
                    </ul>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <Callout kind="production" title="Staff Checklist Before Shipping Any Animated Surface">
                  (1) Animates only <code>transform</code> / <code>opacity</code>. (2) Interruptible if clicked/dragged mid-flight. (3) Honors <code>reducedMotion</code>. (4) Delay spinner onset ≥ 150 ms. (5) Every optimistic write has a rollback path and visible retry toast.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Accessibility is not “turn off all feedback.” For users with vestibular disorders, swapping a sweeping 600 px parallax swipe for a clean opacity fade preserves spatial clarity without triggering inner-ear mismatch.
              </p>
              <p>
                And notice our own interactive lab above reads <code>useSlidePlayback().reducedMotion</code> — when Reduced Motion is active, clicking Flick snaps cleanly to rest without animating across the track.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
