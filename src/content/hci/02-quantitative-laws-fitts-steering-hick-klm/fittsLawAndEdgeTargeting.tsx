import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { Derivation, Fragment, MathFormula, MetricChart } from '@/primitives';

function EdgeTargetingSvg() {
  return (
    <svg
      viewBox="0 0 780 230"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of floating target width versus screen edge infinite depth and screen corner double-infinite targeting"
    >
      <rect x="14" y="14" width="752" height="202" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="2" />
      {/* Corner pinned */}
      <rect x="16" y="16" width="84" height="40" rx="4" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2.5" />
      <text x="58" y="34" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">Corner</text>
      <text x="58" y="48" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--ok)">W_eff = ∞ × ∞</text>

      {/* Top edge bar */}
      <rect x="210" y="16" width="290" height="32" rx="4" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="2.5" />
      <text x="355" y="36" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--teal)">
        Top Edge Menu: Overshoot Clamped (∞ Depth)
      </text>

      {/* Floating small button */}
      <rect x="520" y="106" width="78" height="34" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="2" />
      <text x="559" y="127" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">Floating</text>
      <text x="559" y="155" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        W = 32 px (must brake!)
      </text>

      {/* Cursor start */}
      <circle cx="330" cy="148" r="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="330" y="175" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">Cursor Start</text>

      {/* Arrows */}
      <line x1="320" y1="142" x2="96" y2="48" stroke="var(--ok)" strokeWidth="2.5" strokeDasharray="5 3" />
      <text x="172" y="114" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">Fling blindly!</text>

      <line x1="334" y1="138" x2="352" y2="52" stroke="var(--teal)" strokeWidth="2.5" strokeDasharray="5 3" />
      <line x1="342" y1="146" x2="514" y2="125" stroke="var(--danger)" strokeWidth="2.5" strokeDasharray="5 3" />

      {/* Bottom caption inside screen */}
      <rect x="34" y="182" width="712" height="24" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="390" y="198" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">
        The hardware bezel stops cursor overshoot for free — shrinking decelerative corrective sub-movements to zero.
      </text>
    </svg>
  );
}

export const fittsLawAndEdgeTargetingTopic: Topic = {
  id: '01-fitts-law-and-edge-targeting',
  number: '2.1',
  title: 'Shannon Fitts’s Law, Throughput & Screen-Edge Targeting',
  summary:
    'Turn visual intuition about button size and distance into exact millisecond predictions using Shannon’s formulation, effective width, and hardware screen-edge clamping.',
  status: 'ready',
  sections: [
    {
      id: 'sec-fitts-law-primer',
      number: '2.1.1',
      title: 'Why Big Close Buttons Win: Shannon’s Fitts Law',
      depth: 'mechanism',
      summary:
        'A complete step-by-step introduction to movement time, Index of Difficulty (ID in bits), hand-calculated worked examples, and screen-edge “magic pixels.”',
      terms: ['Fitts Law', 'Shannon Formulation', 'Index of Difficulty (ID)', 'Throughput (TP)', 'Effective Width (We)', 'Edge Targeting'],
      slides: [
        {
          id: 'hci-2-1-1-s1',
          title: 'The Problem: Why Tiny Floating Icons Waste Hours',
          subtitle: 'Every mouse click mixes one fast jump with slow error-correcting tweaks',
          tag: 'Motivation & Primer',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ background: 'var(--accent-soft)', borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                  Core Physical Intuition
                </div>
                <p style={{ margin: 0, fontSize: '0.89rem', lineHeight: 1.55 }}>
                  Pointing is a classic <strong>speed–accuracy trade-off</strong>. Your hand launches a fast ballistic stroke toward a button,
                  then slows down to make tiny visual corrections so you do not miss. Small targets far away require more corrective feedback loops —
                  and Paul Fitts (1954) proved that movement time grows strictly with the <em>logarithm</em> of the distance-to-width ratio.
                </p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.6rem' }}>
                {[
                  { t: 'D (Amplitude / Distance)', d: 'Straight-line distance from cursor starting center to the center of the target.' },
                  { t: 'W (Target Width)', d: 'Extent of the target measured along the axis of approach (not total pixel area!).' },
                  { t: 'ID (Index of Difficulty)', d: 'Dimensionless task difficulty in bits: log₂(1 + D/W). Higher ID means harder aiming.' },
                  { t: 'Throughput (TP = ID / MT)', d: 'Device efficiency in bits/second (mouse ≈ 3.7–4.9 b/s; touchpad ≈ 1.5–2.9 b/s; eye gaze ≈ 3–6 b/s).' },
                ].map((item) => (
                  <div key={item.t} className="panel-box" style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: '0.83rem' }}>{item.t}</div>
                    <div style={{ fontSize: '0.79rem', color: 'var(--text-muted)', marginTop: 3, lineHeight: 1.45 }}>{item.d}</div>
                  </div>
                ))}
              </div>
            </div>
          ),
          notes: (
            <p>
              Before looking at a single formula, feel the physics in your own wrist. Moving a mouse 500 px onto a 50 px button feels easy
              because you can afford a ±25 px landing error. Moving 500 px onto a 10 px close-tab <code>×</code> forces you to brake carefully
              and tweak twice. Notice the crucial definition of <strong>W</strong>: it is the target’s width <em>along the line of motion</em>!
              A tall thin horizontal scrollbar is hard to hit horizontally even if it has huge pixel area.
            </p>
          ),
        },
        {
          id: 'hci-2-1-1-s2',
          title: 'Shannon Formulation & MacKenzie’s Effective Width',
          subtitle: 'Why HCI standardized on log₂(1 + D/W) instead of the original 1954 log₂(2D/W)',
          tag: 'Formal Theory',
          visual: (
            <Derivation
              title="Shannon Fitts’s Law & ISO 9241-9 Effective Width"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Original Fitts (1954) vs. Shannon Problem',
                  tex: 'ID_{\\text{orig}} = \\log_2\\!\\left(\\frac{2D}{W}\\right) < 0 \\quad\\text{when } D < \\frac{W}{2}',
                  note: 'Original formula could return negative difficulty bits when the target was wider than twice the distance!',
                },
                {
                  label: 'MacKenzie’s Shannon Formulation (1992)',
                  tex: 'T = a + b \\cdot \\log_2\\!\\left(1 + \\frac{D}{W}\\right)',
                  note: 'T = movement time (ms); a = start/stop/click intercept (ms); b = slope (ms/bit, so 1/b is movement bandwidth); D = distance; W = width. Always strictly ≥ 0 bits!',
                },
                {
                  label: 'Analogous to Shannon–Hartley Channel Capacity',
                  tex: 'C = B \\log_2\\!\\left(1 + \\frac{S}{N}\\right)',
                  note: 'S = signal (intended movement amplitude D); N = noise (acceptable endpoint tolerance W). Human limbs behave like noisy information channels.',
                },
                {
                  label: 'Effective Width Normalization (ISO 9241-9)',
                  tex: 'W_e = 4.133 \\cdot SD_x, \\qquad TP = \\frac{\\log_2(1 + D_e / W_e)}{MT}',
                  note: '4.133 = 2 × 2.066 (96% Gaussian interval, assuming ~4% error rate). Adjusts for users rushing (high errors) vs. playing safe so device benchmarks are fair!',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Step through the derivation to see why HCI engineers use <strong>Shannon’s form</strong> exclusively in modern papers and benchmarks.
              Adding <code>1 +</code> inside the log guarantees <code>ID ≥ 0</code> even for giant close buttons, and directly mirrors Shannon’s
              channel-capacity theorem (<code>S/N</code> → <code>D/W</code>). When labs compare a mouse vs. a Vision Pro pinch-gaze pointer,
              they compute <strong>Effective Width</strong> (<MathFormula tex="W_e = 4.133 \cdot SD_x" />) so a sloppy tester who rushes with 20%
              misses doesn’t artificially inflate Throughput.
            </p>
          ),
        },
        {
          id: 'hci-2-1-1-s3',
          title: 'Worked Example: Double the Size vs. Half the Distance',
          subtitle: 'Hand-computing two buttons with identical ID and movement time',
          tag: 'Worked Example',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  Given: a = 120 ms, b = 150 ms/bit (desktop mouse)
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                  <Fragment index={1}>
                    <div className="panel-box" style={{ background: 'var(--bg-subtle)', minWidth: 0 }}>
                      <div style={{ fontWeight: 700, fontSize: '0.82rem', color: 'var(--danger)' }}>Small Distant Icon (D=420, W=20)</div>
                      <div style={{ fontSize: '0.8rem', lineHeight: 1.6, marginTop: 4 }}>
                        <MathFormula tex="ID = \log_2(1 + 420/20) = \log_2(22) \approx 4.46\text{ bits}" display />
                        <MathFormula tex="T = 120 + 150(4.46) = 789\text{ ms}" display />
                      </div>
                    </div>
                  </Fragment>
                  <Fragment index={2}>
                    <div className="panel-box" style={{ background: 'var(--bg-subtle)', minWidth: 0 }}>
                      <div style={{ fontWeight: 700, fontSize: '0.82rem', color: 'var(--ok)' }}>Larger Closer Button (D=240, W=80)</div>
                      <div style={{ fontSize: '0.8rem', lineHeight: 1.6, marginTop: 4 }}>
                        <MathFormula tex="ID = \log_2(1 + 240/80) = \log_2(4) = 2.00\text{ bits}" display />
                        <MathFormula tex="T = 120 + 150(2.00) = 420\text{ ms}" display />
                      </div>
                    </div>
                  </Fragment>
                </div>
              </div>
              <MetricChart
                title="Representative Device Throughput (ISO 9241-9 Empirical Ranges)"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  { label: 'Desktop Mouse', sublabel: 'Best general-purpose precision', value: 4.5, displayValue: '~4.5 bits/s', tone: 'ok' },
                  { label: 'Stylus / Tablet Pen', sublabel: 'Direct motor mapping', value: 4.3, displayValue: '~4.3 bits/s', tone: 'teal' },
                  { label: 'Laptop Trackpad', sublabel: 'Requires clutching on long moves', value: 2.3, displayValue: '~2.3 bits/s', tone: 'warn' },
                  { label: 'Joystick / D-Pad', sublabel: 'Velocity-control lag', value: 1.5, displayValue: '~1.5 bits/s', tone: 'danger' },
                ]}
              />
            </div>
          ),
          notes: (
            <p>
              Calculate along by hand: for the tiny icon, <code>420 / 20 = 21</code>, plus 1 gives <code>22</code>, and
              <code>log₂(22) ≈ 4.46 bits</code> → <strong>789 ms</strong>. For the comfortable button, <code>240 / 80 = 3</code>, plus 1 gives
              <code>4</code>, and <code>log₂(4) = 2.00 bits</code> → <strong>420 ms</strong> (almost 2× faster!). That’s why right-click
              context menus appear right at <code>D ≈ 0</code>, and why radial pie menus beat vertical dropdowns: every slice sits at an
              identical short distance!
            </p>
          ),
        },
        {
          id: 'hci-2-1-1-s4',
          title: 'Screen Edges & Corners: The “Infinite Target” Rule',
          subtitle: 'Why the macOS top menu bar and Windows corners crush floating bars',
          tag: 'Visual Diagram',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <EdgeTargetingSvg />
              <Callout kind="production" title="Watch Out for the 1 px Padding Anti-Pattern!">
                If a CSS stylesheet adds <code>margin: 4px</code> around a window close button or edge dock, users overshoot into dead pixels
                at the screen edge and must reverse direction — instantly destroying the infinite-width advantage. Always extend the clickable
                <code>hit-box</code> flush to pixel <code>(0, 0)</code> even if the visible visual chrome is inset!
              </Callout>
            </div>
          ),
          notes: (
            <p>
              The famous “infinite edge” rule (Bruce Tognazzini’s Mile-High Menu Bar) comes straight out of Fitts’s Law. Because a cursor cannot
              travel past the hardware screen boundary, pushing straight up clamps overshoot to the menu bar — effectively turning target depth
              <code>W → ∞</code>. Even better, the four <strong>corners</strong> clamp in <em>both</em> X and Y simultaneously! Notice the critical
              engineering pitfall: never leave a 2–4 px dead gutter between a top-corner close button and the display bezel.
            </p>
          ),
        },
      ],
    },
  ],
};
