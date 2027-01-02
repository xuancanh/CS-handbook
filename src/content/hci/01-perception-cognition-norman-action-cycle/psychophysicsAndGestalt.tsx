import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula, MetricChart } from '@/primitives';

function FoveaAndWeberSvg() {
  return (
    <svg
      viewBox="0 0 780 230"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Retinal acuity drop-off from fovea to periphery alongside Weber just-noticeable-difference scaling"
    >
      <rect x="10" y="10" width="365" height="210" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="192" y="34" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">
        Visual Acuity vs. Eccentricity (Degrees)
      </text>
      {/* Axes */}
      <line x1="48" y1="176" x2="345" y2="176" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="48" y1="54" x2="48" y2="176" stroke="var(--border-strong)" strokeWidth="1.5" />
      {/* Foveal zone */}
      <rect x="48" y="54" width="34" height="122" fill="var(--ok-soft)" opacity="0.7" />
      <text x="65" y="70" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">Fovea</text>
      <text x="65" y="82" textAnchor="middle" fontSize="8.5" fill="var(--ok)">~2 deg</text>
      {/* Curve */}
      <path
        d="M 48 64 C 66 64, 78 122, 110 144 C 155 162, 230 169, 340 172"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="3"
      />
      <circle cx="52" cy="64" r="4" fill="var(--accent)" />
      <circle cx="110" cy="144" r="4" fill="var(--purple)" />
      <circle cx="245" cy="169" r="4" fill="var(--warn)" />
      {/* Labels */}
      <text x="130" y="128" fontSize="10" fill="var(--purple)" fontWeight="600">Parafovea (5 deg)</text>
      <text x="200" y="156" fontSize="10" fill="var(--warn)" fontWeight="600">Periphery: motion &amp; glow only</text>
      <text x="196" y="198" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        Distance from gaze center (deg)
      </text>
      <text x="28" y="118" textAnchor="middle" fontSize="10" fill="var(--text-muted)" transform="rotate(-90 28 118)">
        Sharpness
      </text>

      {/* Right panel: Weber Ratio */}
      <rect x="395" y="10" width="375" height="210" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="582" y="34" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">
        Weber Law: Same Ratio Feels Like Same Step
      </text>
      {/* Small base */}
      <rect x="420" y="62" width="320" height="58" rx="8" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="434" y="83" fontSize="11" fontWeight="700" fill="var(--text)">Dim room: 10 cd/m² + 1 cd/m²</text>
      <rect x="434" y="92" width="44" height="16" rx="3" fill="var(--accent)" />
      <rect x="482" y="92" width="12" height="16" rx="3" fill="var(--ok)" />
      <text x="506" y="104" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--ok)" fontWeight="700">
        ΔI/I = 10% (clearly brighter)
      </text>
      {/* Large base */}
      <rect x="420" y="134" width="320" height="68" rx="8" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="434" y="155" fontSize="11" fontWeight="700" fill="var(--text)">Bright screen: 100 cd/m² + 1 cd/m²</text>
      <rect x="434" y="164" width="180" height="16" rx="3" fill="var(--accent)" />
      <rect x="618" y="164" width="6" height="16" rx="3" fill="var(--danger)" />
      <text x="434" y="194" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--danger)" fontWeight="700">
        ΔI/I = 1% (invisible — need +10 cd/m²!)
      </text>
    </svg>
  );
}

function GestaltPrinciplesSvg() {
  return (
    <svg
      viewBox="0 0 780 235"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Four Gestalt grouping laws: Proximity, Similarity, Common Region, and Continuity"
    >
      {/* Proximity */}
      <rect x="10" y="10" width="180" height="215" rx="9" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="100" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">1. Proximity</text>
      {[56, 76, 96].map((y) => (
        <g key={`p1-${y}`}>
          <circle cx="52" cy={y} r="6" fill="var(--accent)" />
          <circle cx="72" cy={y} r="6" fill="var(--accent)" />
          <circle cx="128" cy={y} r="6" fill="var(--accent)" />
          <circle cx="148" cy={y} r="6" fill="var(--accent)" />
        </g>
      ))}
      <text x="100" y="138" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">2 vertical groups</text>
      <text x="100" y="156" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Gap = stronger divider</text>
      <text x="100" y="172" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">than drawn borders.</text>
      <text x="100" y="205" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">Form labels &lt;8px</text>

      {/* Similarity */}
      <rect x="203" y="10" width="180" height="215" rx="9" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="293" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--purple)">2. Similarity</text>
      {[56, 76, 96].map((y, rIdx) => (
        <g key={`s-${y}`}>
          {[242, 276, 310, 344].map((x) => (
            <circle
              key={`s-${x}-${y}`}
              cx={x}
              cy={y}
              r="7"
              fill={rIdx === 1 ? 'var(--purple)' : 'var(--text-faint)'}
            />
          ))}
        </g>
      ))}
      <text x="293" y="138" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">Middle row pops out</text>
      <text x="293" y="156" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Shared hue/shape links</text>
      <text x="293" y="172" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">distant interactive items.</text>
      <text x="293" y="205" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">Primary link styling</text>

      {/* Common Region */}
      <rect x="396" y="10" width="180" height="215" rx="9" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="486" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--teal)">3. Common Region</text>
      <rect x="414" y="48" width="66" height="62" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <rect x="492" y="48" width="66" height="62" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <circle cx="436" cy="79" r="6" fill="var(--teal)" />
      <circle cx="458" cy="79" r="6" fill="var(--teal)" />
      <circle cx="514" cy="79" r="6" fill="var(--text-muted)" />
      <circle cx="536" cy="79" r="6" fill="var(--text-muted)" />
      <text x="486" y="138" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">Cards beat spacing</text>
      <text x="486" y="156" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">A subtle box overrides</text>
      <text x="486" y="172" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">proximity ambiguity.</text>
      <text x="486" y="205" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">Dashboard cards</text>

      {/* Continuity */}
      <rect x="589" y="10" width="180" height="215" rx="9" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="679" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--warn)">4. Continuity</text>
      <line x1="612" y1="62" x2="746" y2="104" stroke="var(--warn)" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="612" y1="104" x2="746" y2="62" stroke="var(--accent)" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="6 4" />
      <text x="679" y="138" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">Eye follows smooth path</text>
      <text x="679" y="156" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Aligned edges read as</text>
      <text x="679" y="172" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">one single flow line.</text>
      <text x="679" y="205" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">Grid baselines</text>
    </svg>
  );
}

export const psychophysicsAndGestaltTopic: Topic = {
  id: '01-psychophysics-and-gestalt',
  number: '1.1',
  title: 'Visual & Auditory Psychophysics and Gestalt Grouping',
  summary:
    'Start from first principles: how photons and pressure waves become perceived brightness, pitch, color, and grouped objects — and why human sensory hardware dictates UI spacing, contrast, and alerts.',
  status: 'ready',
  sections: [
    {
      id: 'sec-psychophysics-primer',
      number: '1.1.1',
      title: 'Why Human Perception Shapes Every Pixel and Alert',
      depth: 'concept',
      summary:
        'A plain-English introduction to psychophysics, foveal vs. peripheral vision, Weber–Fechner scaling, and auditory localization.',
      terms: ['Psychophysics', 'Just Noticeable Difference (JND)', 'Weber Ratio', 'Fovea', 'Saccade', 'Auditory Masking'],
      slides: [
        {
          id: 'hci-1-1-1-s1',
          title: 'The Problem: Why Users Miss Red Error Badges',
          subtitle: 'Interfaces talk to biological sensors, not ideal mathematical screens',
          tag: 'Motivation & Primer',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ background: 'var(--accent-soft)', borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                  Motivating Scenario
                </div>
                <p style={{ margin: 0, fontSize: '0.9rem', lineHeight: 1.55 }}>
                  You ship a clean checkout form. When payment fails, a small red toast appears in the top-right corner
                  while the user stares at the bottom-left Submit button. In usability testing, <strong>62% of users click Submit again</strong> without ever noticing the error.
                  Their eyes were not broken — your UI ignored the geometry of the human retina.
                </p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                {[
                  { term: 'Psychophysics', def: 'The science mapping physical stimuli (light cd/m², sound dB, pixels) to perceived sensation.' },
                  { term: 'Fovea (~2° arc)', def: 'The tiny central pit of the retina packed with cones; only ~1–2 thumbnail widths at arm’s length are sharp.' },
                  { term: 'JND (ΔI)', def: 'Just Noticeable Difference: the smallest physical change a human notices at least 50% (or 75%) of the time.' },
                  { term: 'Saccade', def: 'Ballistic eye jump (20–60 ms) moving the fovea to a new spot; vision is suppressed mid-flight.' },
                ].map((item) => (
                  <div key={item.term} className="panel-box" style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: '0.84rem', color: 'var(--text)' }}>{item.term}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 3, lineHeight: 1.45 }}>{item.def}</div>
                  </div>
                ))}
              </div>
            </div>
          ),
          notes: (
            <p>
              Welcome to Human–Computer Interaction! Before talking about buttons, menus, or AI copilots, we start with the
              physical receiver at the end of every pixel and speaker cone: the human nervous system. <strong>Psychophysics</strong> asks a
              deceptively simple question: if a screen doubles its physical brightness, does it <em>look</em> twice as bright? (No — it looks only
              modestly brighter.) Notice the four vocabulary terms on canvas: every single one explains a real production bug.
              Because your sharp <strong>fovea</strong> covers only about 2 degrees of visual angle — roughly your thumbnail held at arm’s length —
              any error message placed far from the user’s focus point lands in low-acuity peripheral vision, where color and fine text blur away.
            </p>
          ),
          terms: ['Psychophysics', 'Fovea', 'JND', 'Saccade'],
        },
        {
          id: 'hci-1-1-1-s2',
          title: 'Retinal Acuity & Relative Brightness Scaling',
          subtitle: 'Sharpness collapses outside 2 degrees; perception scales in ratios',
          tag: 'Visual Diagram',
          visual: <FoveaAndWeberSvg />,
          notes: (
            <p>
              Walk through both panels left to right. On the <strong>left</strong>, the vertical axis is sharpness (visual acuity) and the horizontal
              axis is degrees away from where your eyes point. Inside the green 2° foveal band, you can read 12 px body text effortlessly.
              By just 5° out (the purple dot), acuity has dropped steeply — you can recognize word shapes, not individual letters. Beyond 15°
              (the orange dot), the periphery is tuned mostly to <em>motion and brightness onset</em>, not color detail.
              On the <strong>right</strong>, Weber’s Law explains why adding +1 cd/m² jumps out in a dim room (a 10% relative step)
              yet vanishes on a bright 100 cd/m² display (a 1% step). Our brains encode <em>ratios</em>, not raw differences.
            </p>
          ),
        },
        {
          id: 'hci-1-1-1-s3',
          title: 'Worked Example: Sizing an Error Step & Audio Chime',
          subtitle: 'Calculating physical increments by hand for dark and light modes',
          tag: 'Worked Example',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title" style={{ textTransform: 'none' }}>
                  Hand Calculation — Weber Ratio for Brightness (k ≈ 0.08)
                </div>
                <p style={{ margin: '0 0 0.5rem', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  Assume a designer wants a subtle card elevation to be <strong>reliably noticeable</strong> (at least 1 JND, using Weber fraction <MathFormula tex="k = 0.08" />):
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                  <Fragment index={1}>
                    <div className="panel-box" style={{ background: 'var(--bg-subtle)', minWidth: 0 }}>
                      <div style={{ fontWeight: 700, fontSize: '0.82rem', color: 'var(--purple)' }}>Dark Mode Surface (I = 10 cd/m²)</div>
                      <div style={{ fontSize: '0.8rem', marginTop: 4, lineHeight: 1.5 }}>
                        <MathFormula tex="\Delta I = k \cdot I = 0.08 \times 10 = 0.8\text{ cd/m}^2" />
                        <div style={{ marginTop: 4, color: 'var(--text-muted)' }}>
                          Even a tiny physical bump (+0.8 cd/m²) lifts the card clearly above the background.
                        </div>
                      </div>
                    </div>
                  </Fragment>
                  <Fragment index={2}>
                    <div className="panel-box" style={{ background: 'var(--bg-subtle)', minWidth: 0 }}>
                      <div style={{ fontWeight: 700, fontSize: '0.82rem', color: 'var(--accent)' }}>Light Mode Surface (I = 200 cd/m²)</div>
                      <div style={{ fontSize: '0.8rem', marginTop: 4, lineHeight: 1.5 }}>
                        <MathFormula tex="\Delta I = k \cdot I = 0.08 \times 200 = 16\text{ cd/m}^2" />
                        <div style={{ marginTop: 4, color: 'var(--text-muted)' }}>
                          You need <strong>20× more physical luminance change</strong> in light mode for the same perceived step!
                        </div>
                      </div>
                    </div>
                  </Fragment>
                </div>
              </div>
              <Callout kind="pitfall" title="Auditory Masking Mirror">
                A quiet 500 Hz confirmation chime played over 500 Hz background music vanishes because nearby frequencies share the same
                cochlear critical band (~1/3 octave). Put critical UI alerts in a clear spectral window (1–4 kHz) where the ear canal naturally amplifies sound.
              </Callout>
            </div>
          ),
          notes: (
            <p>
              This tiny multiplication explains why copying a fixed hex delta from light mode into dark mode always looks harsh — and copying a
              dark-mode delta into light mode makes cards disappear! With a Weber ratio of <MathFormula tex="k = 0.08" />, Dark Mode needs only
              +0.8 cd/m², whereas Light Mode needs +16 cd/m² — twenty times larger in physical photons to feel identical. The same ratio rule
              governs sound (decibels are logarithmic) and haptic vibration amplitude.
            </p>
          ),
        },
        {
          id: 'hci-1-1-1-s4',
          title: 'Formal Laws: Weber–Fechner vs. Stevens Power Law',
          subtitle: 'From logarithmic JND accumulation to direct magnitude scaling',
          tag: 'Formal Theory',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Deriving Perceived Sensation from Weber’s Constant"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Weber’s Law (Relative Threshold)',
                    tex: '\\frac{\\Delta I}{I} = k',
                    note: 'I = physical stimulus intensity (e.g., cd/m², grams, Hz); ΔI = JND; k = modality-specific Weber fraction (light ≈ 0.01–0.08, weight ≈ 0.02, line length ≈ 0.03).',
                  },
                  {
                    label: 'Fechner’s Differential Assumption',
                    tex: 'dS = c \\cdot \\frac{dI}{I}',
                    note: 'S = perceived sensation strength; c = proportionality constant. Fechner assumes every JND adds one equal psychological step.',
                  },
                  {
                    label: 'Integrate to Obtain Weber–Fechner Law',
                    tex: 'S(I) = c \\ln\\!\\left(\\frac{I}{I_0}\\right)',
                    note: 'I₀ = absolute detection threshold. Doubling physical light adds a constant perceived step, motivating logarithmic dB and sRGB gamma curves.',
                  },
                  {
                    label: 'Stevens’ Power Law Refinement',
                    tex: 'S(I) = a \\cdot I^{n}',
                    note: 'Empirical exponent n replaces log: brightness n ≈ 0.33 (compressive — dimmer looks bright fast), line length n ≈ 1.0 (faithful!), electric shock n ≈ 3.5 (expansive!).',
                  },
                ]}
              />
              <MetricChart
                title="Why Visual Encodings Differ: Stevens Power Exponent (n)"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  { label: 'Brightness', sublabel: 'Compressive (hard to read ratios)', value: 0.33, displayValue: 'n ≈ 0.33', tone: 'danger' },
                  { label: 'Area (bubble size)', sublabel: 'Underestimates big circles', value: 0.70, displayValue: 'n ≈ 0.70', tone: 'warn' },
                  { label: 'Line Length (bars)', sublabel: 'Nearly linear & accurate!', value: 1.00, displayValue: 'n ≈ 1.00', tone: 'ok' },
                  { label: 'Color Saturation', sublabel: 'Slightly expansive', value: 1.70, displayValue: 'n ≈ 1.70', tone: 'purple' },
                ]}
                footnote="Bar charts beat bubble charts and heatmaps for quantitative precision because length has n ≈ 1.0."
              />
            </div>
          ),
          notes: (
            <p>
              Step through the derivation card to connect physics to perception. Weber’s empirical constant <MathFormula tex="k" /> says
              thresholds scale proportionally with background intensity. Integrating gives <strong>Weber–Fechner</strong> (logarithmic perception).
              Later, S. S. Stevens asked people to give numbers directly (“call this light 10, how bright is that one?”) and found a cleaner fit:
              a <strong>power law</strong> <MathFormula tex="S(I) = a \cdot I^n" />. For HCI and visualization, the payoff is huge:
              brightness (<MathFormula tex="n \approx 0.33" />) compresses big numbers badly, area (<MathFormula tex="n \approx 0.7" />)
              makes a 4× bigger circle look only ~2.6× bigger, while length (<MathFormula tex="n \approx 1.0" />) is nearly 1:1 faithful!
            </p>
          ),
        },
      ],
    },
    {
      id: 'sec-gestalt-grouping',
      number: '1.1.2',
      title: 'Gestalt Grouping & Pre-Attentive Visual Hierarchy',
      depth: 'concept',
      summary:
        'How the visual cortex parses messy pixels into cards, columns, and flows in under 150 ms — before conscious reading begins.',
      terms: ['Proximity', 'Similarity', 'Common Region', 'Continuity', 'Closure', 'Figure-Ground', 'Pop-Out Effect'],
      slides: [
        {
          id: 'hci-1-1-2-s1',
          title: 'How the Brain Groups Pixels Before You Read a Word',
          subtitle: 'Gestalt laws convert flat rectangles into mental structure in <150 ms',
          tag: 'Visual Diagram',
          visual: <GestaltPrinciplesSvg />,
          notes: (
            <p>
              Before your conscious mind reads a single label, early visual areas (V1–V4) apply automatic grouping shortcuts called
              <strong> Gestalt laws</strong> (from the German word for “unified whole”). Look at panel 1 (<strong>Proximity</strong>):
              tight horizontal gaps fuse dots into pairs with zero lines needed. Panel 2 (<strong>Similarity</strong>): a shared color snaps
              distant items into one mental row. Panel 3 (<strong>Common Region</strong>): drawing a faint card border creates an even
              stronger group than raw distance — that’s why modern UIs rely heavily on cards instead of heavy gridlines. Panel 4
              (<strong>Continuity</strong>): aligned baselines carry the eye smoothly through multi-column forms and tables.
            </p>
          ),
          terms: ['Proximity', 'Similarity', 'Common Region', 'Continuity'],
        },
        {
          id: 'hci-1-1-2-s2',
          title: 'Worked Audit: Fixing an Ambiguous Form Spacing Bug',
          subtitle: 'Comparing equal spacing vs. Gestalt proximity ratio (≥2:1)',
          tag: 'Worked Example',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)' }}>
                <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--danger)' }}>
                  Broken: Equal 16px Gaps Everywhere
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16, fontSize: '0.8rem' }}>
                  <div>Email address</div>
                  <div style={{ border: '1px solid var(--border-strong)', borderRadius: 4, padding: '6px 8px', background: 'var(--bg-subtle)' }}>alex@example.org</div>
                  <div>Password</div>
                  <div style={{ border: '1px solid var(--border-strong)', borderRadius: 4, padding: '6px 8px', background: 'var(--bg-subtle)' }}>••••••••</div>
                </div>
                <div style={{ marginTop: 10, fontSize: '0.76rem', color: 'var(--danger)' }}>
                  Inner gap (16 px) == Outer gap (16 px): “Password” floats ambiguously between both fields!
                </div>
              </div>
              <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--ok)' }}>
                  Fixed: 4px Inner / 20px Outer (5:1 Ratio)
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 20, fontSize: '0.8rem' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                    <span style={{ fontWeight: 600 }}>Email address</span>
                    <div style={{ border: '1px solid var(--border-strong)', borderRadius: 4, padding: '6px 8px', background: 'var(--bg-subtle)' }}>alex@example.org</div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                    <span style={{ fontWeight: 600 }}>Password</span>
                    <div style={{ border: '1px solid var(--border-strong)', borderRadius: 4, padding: '6px 8px', background: 'var(--bg-subtle)' }}>••••••••</div>
                  </div>
                </div>
                <div style={{ marginTop: 10, fontSize: '0.76rem', color: 'var(--ok)' }}>
                  Inner gap (4 px) ≪ Outer gap (20 px): grouping snaps effortlessly with zero boxes or dividers.
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              Here is a classic 30-second UI fix grounded in visual neuroscience. When a label sits the exact same 16 px away from the input
              above it and the input below it, Proximity gives no winner — users accidentally read the wrong field name. Enforcing an
              <strong> outer-to-inner gap ratio of at least 2:1</strong> (here 20 px ÷ 4 px = 5:1) lets the visual cortex bind each label to its
              own input instantly with zero extra border clutter.
            </p>
          ),
        },
        {
          id: 'hci-1-1-2-s3',
          title: 'Retrieval Check: Psychophysics & Gestalt',
          subtitle: 'Predict the perceptual outcome before checking the answer',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              prompt="You design a dark-mode observability dashboard (background 8 cd/m²) and a light-mode version (background 200 cd/m²). Using Weber’s Law (k ≈ 0.08), why does a fixed +2 cd/m² card highlight look clear in dark mode yet invisible in light mode?"
              options={[
                { id: 'a', label: 'The retina contains fewer cones in daylight, reducing contrast sensitivity.' },
                { id: 'b', label: 'In dark mode +2 cd/m² is a 25% relative jump (clearly >8%), whereas in light mode it is only a 1% jump (far below the 8% JND).' },
                { id: 'c', label: 'Gestalt Similarity cancels out brightness cues above 100 cd/m².' },
                { id: 'd', label: 'Saccades take 20× longer on light backgrounds than on dark backgrounds.' },
              ]}
              correctId="b"
              explanation="Weber’s Law states ΔI / I = k. At I = 8 cd/m², +2 cd/m² gives 2/8 = 0.25 (25% > 8%, easily visible). At I = 200 cd/m², +2 cd/m² gives only 2/200 = 0.01 (1% < 8%, below the Just Noticeable Difference)."
            />
          ),
          notes: (
            <p>
              Always test your intuition numerically! Relative change (ΔI/I), not raw physical difference (ΔI), drives what humans perceive.
              In production design systems, this is why perceptually uniform color spaces like <strong>OKLCH</strong> (2024–2026 CSS standard)
              replaced naive RGB hex arithmetic.
            </p>
          ),
        },
      ],
    },
  ],
};
