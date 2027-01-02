import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula } from '@/primitives';
import { LinkedBrushingVegaA11yLab } from './labs/LinkedBrushingVegaA11yLab';

function WcagContrastLuminanceSvg() {
  return (
    <svg
      viewBox="0 0 820 235"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of failing pastel bar contrast versus WCAG 1.4.11 compliant 3:1 bars and WCAG 1.4.3 compliant 4.5:1 labels with redundant patterns"
    >
      {/* Left: Failing Chart */}
      <rect x="20" y="14" width="380" height="205" rx="8" fill="#ffffff" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="210" y="36" textAnchor="middle" fontSize="11" fontWeight="700" fill="#b91c1c">
        FAIL: Color-Only Pastel Chart
      </text>
      <rect x="58" y="72" width="60" height="100" rx="4" fill="#cbd5e1" />
      <text x="88" y="64" textAnchor="middle" fontSize="10" fill="#94a3b8">
        78%
      </text>
      <rect x="148" y="102" width="60" height="70" rx="4" fill="#e2e8f0" />
      <text x="178" y="94" textAnchor="middle" fontSize="10" fill="#94a3b8">
        46%
      </text>
      <rect x="238" y="128" width="60" height="44" rx="4" fill="#dbeafe" />
      <text x="268" y="120" textAnchor="middle" fontSize="10" fill="#94a3b8">
        24%
      </text>
      <text x="210" y="196" textAnchor="middle" fontSize="9.5" fill="#b91c1c">
        #CBD5E1 on #FFFFFF = 1.48:1 (&lt; 3.0:1 graphical fail!)
      </text>
      <text x="210" y="211" textAnchor="middle" fontSize="9" fill="#52525b">
        #94A3B8 text = 2.56:1 (&lt; 4.5:1 text fail!)
      </text>

      {/* Right: Passing Accessible Chart */}
      <rect x="420" y="14" width="380" height="205" rx="8" fill="#ffffff" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="610" y="36" textAnchor="middle" fontSize="11" fontWeight="700" fill="#047857">
        PASS: WCAG AA + Redundant Pattern + Focus Ring
      </text>
      <defs>
        <pattern id="svg-pass-diag" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="7" stroke="#ffffff" strokeWidth="2" strokeOpacity="0.45" />
        </pattern>
        <pattern id="svg-pass-dots" width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="3.5" cy="3.5" r="1.4" fill="#ffffff" fillOpacity="0.55" />
        </pattern>
      </defs>
      {/* Focus ring around bar 1 */}
      <rect x="454" y="68" width="68" height="108" rx="6" fill="none" stroke="#b45309" strokeWidth="2.4" />
      <rect x="458" y="72" width="60" height="100" rx="4" fill="#1d4ed8" />
      <rect x="458" y="72" width="60" height="100" rx="4" fill="url(#svg-pass-diag)" />
      <text x="488" y="62" textAnchor="middle" fontSize="10" fontWeight="700" fill="#18181b">
        78%
      </text>

      <rect x="548" y="102" width="60" height="70" rx="4" fill="#0f766e" />
      <rect x="548" y="102" width="60" height="70" rx="4" fill="url(#svg-pass-dots)" />
      <text x="578" y="94" textAnchor="middle" fontSize="10" fontWeight="700" fill="#18181b">
        46%
      </text>

      <rect x="638" y="128" width="60" height="44" rx="4" fill="#6d28d9" />
      <text x="668" y="120" textAnchor="middle" fontSize="10" fontWeight="700" fill="#18181b">
        24%
      </text>

      <text x="610" y="196" textAnchor="middle" fontSize="9.5" fill="#047857">
        #1D4ED8 on #FFFFFF = 6.70:1 (&ge; 3.0:1 PASS!)
      </text>
      <text x="610" y="211" textAnchor="middle" fontSize="9" fill="#18181b">
        #18181B text = 17.7:1 (&ge; 4.5:1 PASS!) + distinct patterns
      </text>
    </svg>
  );
}

function AccessibleChartDomSvg() {
  return (
    <svg
      viewBox="0 0 820 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Accessible SVG semantic tree with region landmark, roving tabindex keyboard navigation, and screen-reader plus data-table fallback"
    >
      {/* Root */}
      <rect x="255" y="12" width="310" height="46" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="410" y="32" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        &lt;svg role=&quot;region&quot; aria-label=&quot;...&quot;&gt;
      </text>
      <text x="410" y="49" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Announces chart title, axes &amp; key summary first
      </text>

      <line x1="410" y1="58" x2="410" y2="82" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="145" y1="82" x2="675" y2="82" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="145" y1="82" x2="145" y2="100" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="410" y1="82" x2="410" y2="100" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="675" y1="82" x2="675" y2="100" stroke="var(--border-strong)" strokeWidth="1.5" />

      {/* Branch 1: Roving Tabindex */}
      <rect x="25" y="100" width="240" height="106" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="145" y="120" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        1. Roving Tabindex Marks
      </text>
      <text x="145" y="140" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        active bar: tabIndex=0
      </text>
      <text x="145" y="158" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        other bars: tabIndex=-1
      </text>
      <text x="145" y="182" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        1 Tab enters chart; &larr;/&rarr; steps bars
      </text>

      {/* Branch 2: ARIA Semantics */}
      <rect x="290" y="100" width="240" height="106" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="410" y="120" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--teal)">
        2. ARIA Mark Labels
      </text>
      <text x="410" y="140" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        role=&quot;graphics-symbol&quot;
      </text>
      <text x="410" y="158" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        aria-label=&quot;Cache Hit: 78%&quot;
      </text>
      <text x="410" y="182" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Decorative gridlines: aria-hidden
      </text>

      {/* Branch 3: Table + Sonification */}
      <rect x="555" y="100" width="240" height="106" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="675" y="120" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">
        3. Table &amp; Sonification
      </text>
      <text x="675" y="140" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Accessible &lt;table&gt; toggle/sr-only
      </text>
      <text x="675" y="158" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Optional pitch/tone sweep (Olli)
      </text>
      <text x="675" y="182" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Canvas charts MUST mirror DOM tree!
      </text>
    </svg>
  );
}

export const accessibleChartsWcagTopic: Topic = {
  id: 'accessible-charts-wcag',
  number: '5.3',
  title: 'Accessible Visualization: WCAG Contrast, Keyboard & Screen Readers',
  summary:
    'Engineer charts that meet WCAG 1.4.11 non-text contrast (3:1) and 1.4.3 text contrast (4.5:1), avoid color-only encodings, and expose keyboard-navigable ARIA trees.',
  status: 'ready',
  sections: [
    {
      id: 'wcag-contrast-redundant-encoding',
      number: '5.3.1',
      title: 'WCAG Contrast Ratios & Redundant Visual Channels',
      depth: 'internals',
      summary:
        'Compute exact WCAG relative luminance and contrast ratios for graphical marks vs. text, and eliminate color-only single points of failure.',
      terms: [
        'WCAG 1.4.11 Non-Text Contrast',
        'WCAG 1.4.3 Text Contrast',
        'WCAG 1.4.1 Use of Color',
        'Relative Luminance',
        'Redundant Encoding',
      ],
      slides: [
        {
          id: 'wcag-vocab',
          title: 'Why Beautiful Pastel Dashboards Lock Out Users',
          subtitle: 'Defining WCAG 1.4.1, 1.4.3, 1.4.11, and relative luminance on-canvas',
          tag: 'Motivation & Vocab',
          fragments: 2,
          takeaway:
            'Graphical marks (bars, lines, slice borders) require >= 3.0:1 contrast; text labels require >= 4.5:1; never rely on hue alone.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner lab-banner--warn">
                <span style={{ fontSize: '0.85rem' }}>
                  <strong>The Real-World Failure:</strong> A sleek dashboard renders light-gray
                  bars (<code>#CBD5E1</code>) on white, encodes SLA status solely with red vs. green
                  dots, and puts faint gray text (<code>#94A3B8</code>) above each bar. For ~8% of
                  males with red-green CVD, low-vision users, or anyone on a sunlit laptop, the
                  chart becomes illegible.
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box">
                    <div className="panel-box-title">WCAG 1.4.11 (&ge; 3.0:1)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Non-Text Contrast:</strong> Graphical objects needed to understand
                      content (bars, line strokes, scatter dots, focus rings) must achieve at least{' '}
                      <strong>3:1</strong> contrast against adjacent colors.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">WCAG 1.4.3 (&ge; 4.5:1)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Text Contrast:</strong> Normal-sized axis ticks, legends, and direct
                      data labels (&lt; 18 pt) require at least <strong>4.5:1</strong> contrast
                      against their background.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">WCAG 1.4.1 (No Color-Only)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Redundant Encoding:</strong> Never encode meaning by color alone.
                      Pair hue with <strong>shape</strong> (circles vs. triangles),{' '}
                      <strong>stroke dash/pattern</strong>, or <strong>direct text labels</strong>.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Relative Luminance (L)</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <strong>Relative Luminance</strong> maps linearized sRGB channels into a
                    perceptual brightness scale from <code>0</code> (pure black) to <code>1</code>{' '}
                    (pure white), weighting green heaviest (71.5%) because human M/L cones peak
                    there.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the sibling boundary: general UI button/form WCAG guidelines live in{' '}
                <strong>HCI</strong>, while here in <strong>Data Visualization</strong> we focus
                specifically on data marks, palettes, adjacent stacked bars, and chart scenegraphs.
              </p>
              <p>
                One subtle trap in stacked bar charts or choropleth maps: WCAG 1.4.11 applies to{' '}
                <em>adjacent</em> colors too! If two adjacent stacked segments both pass 3:1 against
                white but only have 1.2:1 contrast against each other, add a 1–2 px white/dark{' '}
                <strong>separator stroke</strong> between segments so each bar boundary remains
                crisp.
              </p>
            </>
          ),
        },
        {
          id: 'wcag-contrast-diagram',
          title: 'Visual Contrast Audit: Failing Pastel vs. Passing AA+ Chart',
          subtitle: 'Spot how patterns, focus outlines, and luminance separation fix legibility',
          tag: 'Contrast Diagram',
          takeaway:
            'High-contrast ink + distinct SVG patterns + a visible focus ring make every bar readable even in grayscale.',
          visual: <WcagContrastLuminanceSvg />,
          notes: (
            <>
              <p>
                Imagine printing this slide in black-and-white or viewing it with severe
                protanopia:
              </p>
              <ul>
                <li>
                  <strong>Left (Failing):</strong> All three pastel bars fade into the white canvas
                  (1.48:1), and the light-slate numbers (2.56:1) strain normal vision.
                </li>
                <li>
                  <strong>Right (Passing):</strong> Deep blue (6.70:1), teal, and violet easily beat
                  the 3.0:1 graphical bar threshold, near-black labels (17.7:1) beat 4.5:1,
                  diagonal/dot SVG patterns distinguish categories without color, and the amber
                  outline marks keyboard focus cleanly.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'wcag-contrast-derivation',
          title: 'Worked Calculation: WCAG Contrast Ratio by Hand',
          subtitle: 'Step-by-step sRGB linearization and contrast ratio for #1D4ED8 on #FFFFFF',
          tag: 'Worked Math',
          takeaway:
            'Linearize sRGB gamma first, compute luminance L, then evaluate (L_lighter + 0.05) / (L_darker + 0.05).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="WCAG 2.x Contrast Ratio for Blue Bar (#1D4ED8) on White (#FFFFFF)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Normalize 8-bit sRGB channels of #1D4ED8 (29, 78, 216)',
                    tex: 'R_s = \\frac{29}{255} = 0.114,\\quad G_s = \\frac{78}{255} = 0.306,\\quad B_s = \\frac{216}{255} = 0.847',
                    note: 'Divide each hex byte (0x1D=29, 0x4E=78, 0xD8=216) by 255.',
                  },
                  {
                    label: 'Linearize Gamma (c <= 0.03928 ? c/12.92 : ((c+0.055)/1.055)^2.4)',
                    tex: 'R = 0.012,\\quad G = 0.076,\\quad B = 0.687',
                    note: 'Because sRGB applies ~2.2 display gamma, linearizing lowers dark channels sharply.',
                  },
                  {
                    label: 'Compute Relative Luminance L = 0.2126R + 0.7152G + 0.0722B',
                    tex: 'L_{\\text{blue}} = 0.2126(0.012) + 0.7152(0.076) + 0.0722(0.687) \\approx 0.1065',
                    note: 'Pure white #FFFFFF has L_white = 1.0000.',
                  },
                  {
                    label: 'Compute Contrast Ratio CR = (L1 + 0.05) / (L2 + 0.05)',
                    tex: 'CR = \\frac{1.0000 + 0.05}{0.1065 + 0.05} = \\frac{1.05}{0.1565} \\approx 6.71 : 1',
                    note: '6.71:1 passes both 3.0:1 (1.4.11 graphical marks) and 4.5:1 (1.4.3 text)!',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <p>
              Every variable is defined inline: <MathFormula tex="R_s, G_s, B_s \in [0,1]" /> are
              gamma-encoded sRGB coordinates, <MathFormula tex="R, G, B" /> are linear light
              intensities, and the <MathFormula tex="+0.05" /> offset models ambient screen flare so
              pure black (<MathFormula tex="L=0" />) vs. pure white (<MathFormula tex="L=1" />)
              yields the maximum <MathFormula tex="1.05 / 0.05 = 21:1" /> ratio.
            </p>
          ),
        },
        {
          id: 'wcag-contrast-lab-check',
          title: 'Interactive Audit & Check: Contrast + Redundant Marks',
          subtitle: 'Switch to the WCAG tab in the lab to inspect live ratios and test colors',
          tag: 'Lab & Check',
          takeaway:
            'Always pair color palettes with shape/pattern or direct labels and verify 3:1 mark contrast against both light and dark themes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              <LinkedBrushingVegaA11yLab />
              <CheckQuestion
                scenario="A stacked bar chart uses two adjacent fills—medium blue (#60A5FA) and light cyan (#67E8F9)—with no gap or border between segments, sitting on a dark #111114 canvas."
                prompt="Even though both colors contrast > 6:1 against the dark background, why does this chart still fail WCAG 1.4.11 accessibility?"
                options={[
                  {
                    id: 'a',
                    label: 'Stacked bars are never allowed in WCAG 2.1',
                    detail: 'Stacked bars are fine when adjacent boundaries meet contrast or separation rules.',
                  },
                  {
                    id: 'b',
                    label: 'The two adjacent segments lack 3:1 contrast against each other (and lack a separating stroke/pattern), blurring where one segment ends and the next begins',
                    detail: 'Correct: #60A5FA vs #67E8F9 is ~1.5:1! Adding a 2px dark stroke or distinct pattern fixes boundary legibility.',
                  },
                  {
                    id: 'c',
                    label: 'Dark mode charts require 7.0:1 contrast for non-text marks',
                    detail: 'WCAG 1.4.11 specifies 3.0:1 for graphical objects in both light and dark themes.',
                  },
                  {
                    id: 'd',
                    label: 'Canvas backgrounds must always be pure white #FFFFFF',
                    detail: 'Dark themes pass WCAG cleanly when contrast ratios against the active background meet thresholds.',
                  },
                ]}
                correctId="b"
                explanation="WCAG 1.4.11 requires graphical objects to contrast >= 3:1 against adjacent colors needed to perceive the mark. Adding a 2px background-colored separator stroke and distinct patterns restores clear boundaries."
              />
            </div>
          ),
          notes: (
            <p>
              In the lab above, click <strong>WCAG Contrast &amp; Keyboard</strong>, select the{' '}
              <em>Low-Contrast Pastel</em> preset, and try picking a darker bar color via the color
              picker until the audit flips from FAIL to PASS.
            </p>
          ),
        },
      ],
    },
    {
      id: 'keyboard-screen-reader-a11y',
      number: '5.3.2',
      title: 'Keyboard Navigation, Screen Readers & Data Sonification',
      depth: 'sota',
      summary:
        'Structure accessible SVG/DOM trees using roving tabindex, ARIA graphics roles, companion tables, and 2024–2026 tools like Olli and Chartability.',
      terms: [
        'Roving Tabindex',
        'WAI-ARIA Graphics Roles',
        'Screen-Reader Fallback Tree',
        'Data Sonification',
        'Chartability',
      ],
      slides: [
        {
          id: 'a11y-tree-diagram',
          title: 'How Keyboard & Screen-Reader Users Explore a Chart',
          subtitle: 'Replacing 500 unfocusable SVG shapes with a structured semantic tree',
          tag: 'Motivation & Architecture',
          fragments: 2,
          takeaway:
            'Without explicit landmarks, roving tabindex, and ARIA labels, an SVG chart is either invisible or a 500-Tab trap.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner">
                <span style={{ fontSize: '0.85rem' }}>
                  <strong>Two Failure Modes for Non-Mouse Users:</strong> (1) Rendering a chart on{' '}
                  <code>&lt;canvas&gt;</code> leaves an empty black box in the browser accessibility
                  tree. (2) Putting <code>tabIndex=&quot;0&quot;</code> on every point of a 500-dot
                  scatter plot forces a keyboard user to press <kbd className="kbd-hint">Tab</kbd>{' '}
                  500 times just to reach the footer!
                </span>
              </div>

              <Fragment index={1}>
                <AccessibleChartDomSvg />
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="Golden Rule for Canvas & WebGL Charts">
                  Because <code>&lt;canvas&gt;</code> pixels have no DOM nodes, an accessible Canvas
                  or WebGL chart MUST maintain a mirrored{' '}
                  <strong>visually-hidden DOM/ARIA shadow tree</strong> (or an accessible companion{' '}
                  <code>&lt;table&gt;</code> / Olli tree) synchronized with the drawn marks.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the three pillars in the diagram:
              </p>
              <ul>
                <li>
                  <strong>1. Roving Tabindex:</strong> Only <em>one</em> element inside the chart
                  widget has <code>tabIndex=0</code> at a time; all sibling marks have{' '}
                  <code>tabIndex=-1</code>. Pressing <kbd>Tab</kbd> enters or exits the chart in a
                  single jump, while <kbd>&larr;</kbd> / <kbd>&rarr;</kbd> move focus between bars
                  or series.
                </li>
                <li>
                  <strong>2. WAI-ARIA Graphics Roles:</strong> Mark the container with{' '}
                  <code>role=&quot;region&quot;</code> and an informative <code>aria-label</code>{' '}
                  summarizing the chart&apos;s main takeaway; give data marks{' '}
                  <code>role=&quot;graphics-symbol&quot;</code> and hide decorative gridlines with{' '}
                  <code>aria-hidden=&quot;true&quot;</code>.
                </li>
                <li>
                  <strong>3. Companion Table &amp; Sonification:</strong> Always provide a clean{' '}
                  data table (either toggleable or screen-reader accessible) and consider pitch/tone
                  sonification for trend shape (e.g., Highcharts Sonification / MIT VoxLens / CMU
                  Data Navigator).
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'a11y-worked-sota',
          title: 'Worked Pattern & 2024–2026 SOTA: Olli, Data Navigator & Chartability',
          subtitle: 'Writing clean roving-tabindex ARIA markup plus structured screen-reader trees',
          tag: 'Worked Pattern & SOTA',
          fragments: 2,
          takeaway:
            'Modern accessible viz libraries compile Vega-Lite/Plot specs into multi-level keyboard trees (Chart -> Axis/Legend -> Bin -> Data Point).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Worked React/SVG Roving-Tabindex Snippet</div>
                <pre
                  className="mono"
                  style={{
                    margin: 0,
                    fontSize: '0.74rem',
                    lineHeight: 1.48,
                    whiteSpace: 'pre-wrap',
                    background: 'var(--bg-code)',
                    padding: '0.65rem',
                    borderRadius: '6px',
                    border: '1px solid var(--border)',
                  }}
                >
{`<svg role="region" aria-roledescription="interactive bar chart"
     aria-label="Cache hit rates: Hit 78%, Origin 46%, Miss 24%, Timeout 11%">
  <g className="gridlines" aria-hidden="true">...</g>
  {bars.map((b, i) => (
    <g key={b.name}
       tabIndex={i === activeIdx ? 0 : -1}
       role="graphics-symbol"
       aria-roledescription="bar"
       aria-label={\`\${b.name}: \${b.value} percent (\${i+1} of \${bars.length})\`}
       onKeyDown={(e) => handleArrowKeys(e, i)} />
  ))}
</svg>`}
                </pre>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">MIT Olli &amp; Data Navigator (SOTA)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Olli</strong> (Blanco et al., MIT Vis) converts Vega-Lite specs into a
                      hierarchical keyboard-navigable tree: pressing <kbd>&darr;</kbd> drills from
                      the chart overview into X/Y bin buckets and down to individual rows—scaling to
                      thousands of points without Tab overload.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Chartability Audit (Elavsky et al.)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      A 50-heuristic engineering audit covering 7 pillars: perceivable contrast,
                      operable keyboard traps, understandable titles/takeaways, robust fallback
                      tables, and cognitive load limits.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="production" title="Alt-Text Formula for Every Chart">
                  Follow Lundgard &amp; Satyanarayan&apos;s 4-level semantic model in{' '}
                  <code>aria-label</code> or caption: (1) Chart type + variables, (2) Axis ranges,
                  (3) Key trend/outlier takeaway (&ldquo;billing latency rises linearly with RPS&rdquo;),
                  and (4) Link to underlying table/tree for exact lookup.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Notice how the 4-level alt-text formula turns useless alt text (&ldquo;chart.png&rdquo;)
              into an immediate analytical summary, while <code>Olli</code>-style hierarchical
              trees solve the impossible problem of arrow-keying through 10,000 raw scatter points
              one by one.
            </p>
          ),
        },
        {
          id: 'a11y-check',
          title: 'Production Audit Check: Keyboard & Canvas Accessibility',
          subtitle: 'Diagnose accessibility failures on high-density interactive charts',
          tag: 'Concept Check',
          takeaway:
            'Use roving tabindex for small discrete series and hierarchical ARIA trees + companion tables for large or Canvas-rendered charts.',
          visual: (
            <CheckQuestion
              scenario="A team replaces an SVG 12-bar chart with an HTML5 <canvas> chart for styling reasons, leaving the <canvas> tag with only a CSS width/height and mouse hover tooltips."
              prompt="Which issue most severely breaks keyboard and screen-reader accessibility after this change?"
              options={[
                {
                  id: 'a',
                  label: 'Canvas cannot draw dashed lines or diagonal fill patterns',
                  detail: 'Canvas 2D supports setLineDash and createPattern natively.',
                },
                {
                  id: 'b',
                  label: 'Roving tabindex only works on HTML <button> elements and never inside <svg>',
                  detail: 'SVG <g> and shape elements support tabIndex, focus(), and keydown handlers directly.',
                },
                {
                  id: 'c',
                  label: 'Canvas violates WCAG 1.4.11 contrast rules regardless of palette colors',
                  detail: 'Contrast depends on the rendered pixel colors, not Canvas vs. SVG.',
                },
                {
                  id: 'd',
                  label: 'Canvas pixels expose zero semantic DOM nodes, focusable marks, or ARIA labels unless a parallel accessible DOM tree or table fallback is rendered',
                  detail: 'Correct: screen readers see an opaque bitmap unless you mirror focusable/ARIA elements inside <canvas> fallback content or an adjacent live region/table.',
                },
              ]}
              correctId="d"
              explanation="An HTML5 <canvas> is an opaque pixel buffer to assistive technology. Without mirrored fallback DOM/ARIA nodes (and keyboard focus sync) or an accessible data table + summary, screen-reader and keyboard users get zero information."
            />
          ),
          notes: (
            <p>
              HTML actually allows putting accessible DOM elements <em>inside</em>{' '}
              <code>&lt;canvas&gt;...fallback ARIA nodes...&lt;/canvas&gt;</code>, which screen
              readers and keyboard focus traverse while visual users see the crisp Canvas bitmap!
            </p>
          ),
        },
      ],
    },
  ],
};
