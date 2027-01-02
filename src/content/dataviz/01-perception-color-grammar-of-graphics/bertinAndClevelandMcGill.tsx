import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MathFormula, MetricChart } from '@/primitives';

function BertinChannelsTableSvg() {
  const rows = [
    { name: 'Position (2D x, y)', kind: 'Magnitude + Identity', q: 'Best', o: 'Best', n: 'Good', tone: 'var(--ok)' },
    { name: 'Length / Size (1D)', kind: 'Magnitude', q: 'Best', o: 'Good', n: 'Avoid', tone: 'var(--ok)' },
    { name: 'Angle / Slope', kind: 'Magnitude', q: 'Fair', o: 'Fair', n: 'Avoid', tone: 'var(--accent)' },
    { name: 'Area (2D)', kind: 'Magnitude', q: 'Fair', o: 'Fair', n: 'Avoid', tone: 'var(--warn)' },
    { name: 'Luminance / Value', kind: 'Magnitude (Ordered)', q: 'Low', o: 'Good', n: 'Avoid', tone: 'var(--warn)' },
    { name: 'Color Hue', kind: 'Identity (Unordered)', q: 'Avoid!', o: 'Fair', n: 'Best (≤7)', tone: 'var(--purple)' },
    { name: 'Shape / Texture', kind: 'Identity', q: 'Avoid!', o: 'Avoid', n: 'Good (≤5)', tone: 'var(--purple)' },
  ];

  return (
    <svg
      viewBox="0 0 800 246"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Bertin visual variables mapped to Quantitative, Ordinal, and Nominal data types showing Expressiveness and Effectiveness alignment"
    >
      <rect x="10" y="8" width="780" height="230" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      {/* Header */}
      <rect x="18" y="16" width="764" height="28" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="32" y="34" fontSize="10.5" fontWeight="700" fill="var(--text)">Bertin Visual Variable</text>
      <text x="235" y="34" fontSize="10.5" fontWeight="700" fill="var(--text)">Channel Class</text>
      <text x="435" y="34" fontSize="10.5" fontWeight="700" fill="var(--accent)">Quantitative (Numbers)</text>
      <text x="585" y="34" fontSize="10.5" fontWeight="700" fill="var(--teal)">Ordinal (Ranks)</text>
      <text x="705" y="34" fontSize="10.5" fontWeight="700" fill="var(--purple)">Nominal (Labels)</text>

      {rows.map((r, idx) => {
        const y = 52 + idx * 26;
        return (
          <g key={r.name}>
            <rect x="18" y={y} width="764" height="23" rx="4" fill={idx % 2 === 0 ? 'var(--bg-elevated)' : 'transparent'} />
            <text x="32" y={y + 15} fontSize="10" fontWeight="700" fill={r.tone}>{r.name}</text>
            <text x="235" y={y + 15} fontSize="9.5" fill="var(--text-secondary)">{r.kind}</text>
            <text x="435" y={y + 15} fontSize="9.5" fontWeight="650" fill={r.q.startsWith('Avoid') ? 'var(--danger)' : 'var(--text)'}>{r.q}</text>
            <text x="585" y={y + 15} fontSize="9.5" fill="var(--text-secondary)">{r.o}</text>
            <text x="705" y={y + 15} fontSize="9.5" fontWeight="650" fill={r.n.startsWith('Avoid') ? 'var(--danger)' : 'var(--text)'}>{r.n}</text>
          </g>
        );
      })}
    </svg>
  );
}

function LieFactorSvg() {
  return (
    <svg
      viewBox="0 0 800 230"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of a truncated Y-axis bar chart producing a Lie Factor of 5.5 versus an honest zero-baseline bar chart with Lie Factor 1.0"
    >
      {/* Left: Truncated */}
      <rect x="12" y="10" width="380" height="210" rx="10" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="202" y="31" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        Truncated Bar Axis (90% → 98%): Lie Factor = 5.5×
      </text>
      <line x1="66" y1="48" x2="66" y2="178" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="66" y1="178" x2="360" y2="178" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="58" y="178" textAnchor="end" fontSize="9.2" fontWeight="700" fill="var(--danger)">90%</text>
      <text x="58" y="64" textAnchor="end" fontSize="9.2" fill="var(--text-muted)">100%</text>
      {/* 92% bar: height = (2/10)*114 = 22.8 */}
      <rect x="115" y="155" width="76" height="23" rx="3" fill="var(--text-muted)" />
      <text x="153" y="148" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">92%</text>
      <text x="153" y="193" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">v1 Model</text>
      {/* 98% bar: height = (8/10)*114 = 91.2 */}
      <rect x="235" y="87" width="76" height="91" rx="3" fill="var(--danger)" />
      <text x="273" y="80" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">98%</text>
      <text x="273" y="193" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">v2 Model</text>
      <text x="202" y="210" textAnchor="middle" fontSize="8.8" fill="var(--danger)">
        Visual bar grew 4.0× (91/23), data grew only 1.065×!
      </text>

      {/* Right: Honest zero baseline */}
      <rect x="408" y="10" width="380" height="210" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.6" />
      <text x="598" y="31" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Honest Zero-Baseline Bars: Lie Factor = 1.0×
      </text>
      <line x1="462" y1="48" x2="462" y2="178" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="462" y1="178" x2="756" y2="178" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="454" y="178" textAnchor="end" fontSize="9.2" fontWeight="700" fill="var(--ok)">0%</text>
      <text x="454" y="64" textAnchor="end" fontSize="9.2" fill="var(--text-muted)">100%</text>
      {/* 92% bar: height = 0.92 * 114 = 104.9 */}
      <rect x="511" y="73" width="76" height="105" rx="3" fill="var(--accent)" />
      <text x="549" y="66" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">92%</text>
      <text x="549" y="193" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">v1 Model</text>
      {/* 98% bar: height = 0.98 * 114 = 111.7 */}
      <rect x="631" y="66" width="76" height="112" rx="3" fill="var(--ok)" />
      <text x="669" y="59" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">98%</text>
      <text x="669" y="193" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">v2 Model</text>
      <text x="598" y="210" textAnchor="middle" fontSize="8.8" fill="var(--ok)">
        Bar height = exact 6.5% gain (use dot plot if zooming in!)
      </text>
    </svg>
  );
}

export const bertinAndClevelandMcGillTopic: Topic = {
  id: 'bertin-and-cleveland-mcgill',
  number: '1.2',
  title: 'Bertin Visual Variables & Cleveland–McGill Channel Ranking',
  summary:
    'Match Nominal, Ordinal, and Quantitative data types to legal visual channels (Expressiveness), pick the highest-accuracy perceptual encoding (Effectiveness), and enforce Tufte’s Lie Factor.',
  status: 'ready',
  sections: [
    {
      id: 'bertin-visual-variables',
      number: '1.2.1',
      title: 'Bertin’s Visual Variables & Munzner’s Expressiveness Principle',
      depth: 'concept',
      summary:
        'Separate marks (geometric primitives) from visual channels, and never encode an unordered category with a channel that implies order — or vice versa.',
      terms: ['Bertin visual variables', 'mark', 'visual channel', 'Expressiveness', 'Effectiveness', 'Nominal', 'Ordinal', 'Quantitative'],
      slides: [
        {
          id: 'bertin-marks-channels-vocab',
          title: 'Marks vs. Visual Channels: The Building Blocks of Every Chart',
          subtitle: 'Jacques Bertin’s 1967 taxonomy still governs every visualization library from D3 to Vega-Lite.',
          tag: 'Core Taxonomy',
          fragments: 1,
          takeaway: 'Marks are the nouns (points, lines, areas); visual channels are the adjectives (position, length, hue, size) bound to data columns.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div
                className="panel-box"
                style={{
                  borderLeft: '3px solid var(--accent)',
                  padding: '0.55rem 0.78rem',
                  fontSize: '0.82rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--accent)' }}>Why Chart Type Pickers Confuse Engineers:</strong> A scatter
                plot, a bar chart, and a heatmap look completely different — yet underneath, all three are just{' '}
                <strong>Marks</strong> whose appearance is controlled by <strong>Visual Channels</strong>. Once you
                think in Marks + Channels, choosing a chart becomes an engineering type-checking problem!
              </div>
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Data Types (What You Have)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li><strong>Nominal (N):</strong> Unordered categories (e.g., <code>region = us-east | eu-west</code>). Only equality <code>=</code> / <code>≠</code> is defined.</li>
                      <li><strong>Ordinal (O):</strong> Ranked buckets (e.g., <code>P0 &gt; P1 &gt; P2</code>). Order <code>&lt;</code> is defined, not subtraction.</li>
                      <li><strong>Quantitative (Q):</strong> Numbers where arithmetic differences or ratios are meaningful (e.g., <code>42.5 ms</code>, <code>$120</code>).</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Two Channel Laws (Munzner)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li><strong>Expressiveness Principle:</strong> A channel must express <em>all</em> and <em>only</em> the structure of the data (don’t map Nominal categories to bar length, which falsely implies order!).</li>
                      <li><strong>Effectiveness Principle:</strong> Encode the <em>most important</em> attribute using the <em>highest-accuracy</em> channel available.</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Nominal', 'Ordinal', 'Quantitative', 'Expressiveness', 'Effectiveness'],
          notes: (
            <>
              <p>
                French cartographer <strong>Jacques Bertin</strong> (<em>Sémiologie Graphique</em>, 1967) cataloged the
                fundamental retinal variables: <strong>Position (x, y), Size/Length, Value (luminance), Texture, Color
                (hue), Orientation, and Shape</strong>. Modern theory (Tamara Munzner) groups them cleanly into two
                families:
              </p>
              <ul>
                <li>
                  <strong>Magnitude Channels (How much?):</strong> Position on common scale, length, tilt/angle, area,
                  luminance, saturation. Built for <strong>Quantitative</strong> &amp; <strong>Ordinal</strong> data.
                </li>
                <li>
                  <strong>Identity Channels (What kind?):</strong> Spatial region, color hue, motion, shape. Built for{' '}
                  <strong>Nominal</strong> categories.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'bertin-matrix-diagram',
          title: 'Type-Checking Visual Channels Against Data Types',
          subtitle: 'Spot illegal encodings immediately before shipping misleading charts.',
          tag: 'Type Safety',
          takeaway: 'Never encode Quantitative numbers with Shape or Nominal categories with Length/Luminance ramps.',
          visual: <BertinChannelsTableSvg />,
          terms: ['Magnitude channel', 'Identity channel'],
          notes: (
            <>
              <p>
                Treat the table above like a compiler type-checker for charts:
              </p>
              <ul>
                <li>
                  <strong>Why “Color Hue → Avoid for Quantitative!”?</strong> Rainbow hues (red → yellow → green → blue)
                  have no natural numerical ordering in human perception. Does green mean “more” than yellow? Readers
                  have to memorize the legend and make continuous mistakes.
                </li>
                <li>
                  <strong>Why “Length/Size → Avoid for Nominal!”?</strong> Making “Team B” twice as wide or tall as
                  “Team A” when teams are unordered categories violates Expressiveness by inventing a false hierarchy.
                </li>
                <li>
                  <strong>Why “Position” wins across all three:</strong> Even Nominal categories work cleanly on a
                  sorted axis when paired with spatial separation (e.g., bar categories along X, metric along Y).
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'bertin-worked-mapping',
          title: 'Worked Example: Encoding a 4-Column Microservice Telemetry Table',
          subtitle: 'Assign channels to (Service, Latency_p99, Error_Tier, Cluster) by priority.',
          tag: 'Worked Example',
          takeaway: 'Bind your primary quantitative KPI to aligned Y/X position first, then assign secondary columns down the effectiveness hierarchy.',
          visual: (
            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text)' }}>
                Worked Mapping: 4 Columns → Optimal Channels
              </div>
              <div style={{ overflowX: 'auto' }}>
                <table className="state-trace-table">
                  <thead>
                    <tr>
                      <th>Column &amp; Type</th>
                      <th>Priority</th>
                      <th>Chosen Channel</th>
                      <th>Why This Passes Expressiveness + Effectiveness</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="mono">p99_ms (Q)</td>
                      <td>#1 Primary</td>
                      <td><strong>Position (X common scale)</strong></td>
                      <td>Highest quantitative accuracy (&lt;3% error); linear Stevens n = 1.0.</td>
                    </tr>
                    <tr>
                      <td className="mono">service (N, 12 rows)</td>
                      <td>#2 Key</td>
                      <td><strong>Position (Y sorted rows)</strong></td>
                      <td>Clean spatial identity separation; sorted descending by p99_ms for instant rank.</td>
                    </tr>
                    <tr>
                      <td className="mono">error_tier (O: Low/Med/High)</td>
                      <td>#3 Alert</td>
                      <td><strong>Luminance + Hue ramp</strong></td>
                      <td>Ordered severity maps naturally to light→dark amber/red steps.</td>
                    </tr>
                    <tr>
                      <td className="mono">cluster (N: US/EU)</td>
                      <td>#4 Facet</td>
                      <td><strong>Spatial Facet or Shape</strong></td>
                      <td>2 clusters split cleanly into 2 side-by-side panels (zero conjunction clutter).</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          ),
          terms: ['channel priority', 'spatial sorting'],
          notes: (
            <>
              <p>
                Notice how <strong>sorting</strong> the Y-axis by <code>p99_ms</code> upgrades an alphabetical list into
                an instant rank readout without costing a single extra pixel!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'cleveland-mcgill-and-lie-factor',
      number: '1.2.2',
      title: 'Cleveland–McGill Channel Ranking & Lie Factor',
      depth: 'mechanism',
      summary:
        'Use the empirical Cleveland–McGill (1984) perceptual accuracy hierarchy to replace pie/bubble charts with position-based idioms, and detect distortion via Tufte’s Lie Factor.',
      terms: ['Cleveland-McGill', 'position common scale', 'Lie Factor', 'Tufte', 'area scaling'],
      slides: [
        {
          id: 'cleveland-mcgill-ranking',
          title: 'The Cleveland–McGill Empirical Accuracy Hierarchy (1984)',
          subtitle: 'Measured human ratio-estimation error across elementary graphical encodings.',
          tag: 'Empirical Benchmark',
          takeaway: 'Position along a common aligned scale beats length, slope, angle, area, and color luminance by 2×–5× in human accuracy.',
          visual: (
            <MetricChart
              title="Cleveland–McGill (1984) & Heer–Bostock (2010) Relative Perceptual Accuracy Score (Higher = More Accurate)"
              defaultScale="linear"
              allowScaleToggle={false}
              items={[
                { label: '1. Position (Common Scale)', sublabel: 'Aligned dots, bars, line plots', value: 96, displayValue: '~96% (Baseline)', tone: 'ok' },
                { label: '2. Position (Unaligned Scale)', sublabel: 'Small multiples, stacked bars', value: 86, displayValue: '~86%', tone: 'ok' },
                { label: '3. Length (Direction/Bar)', sublabel: 'Unaligned bar lengths', value: 78, displayValue: '~78%', tone: 'accent' },
                { label: '4. Angle / Slope', sublabel: 'Pie slices, slope charts', value: 64, displayValue: '~64%', tone: 'warn' },
                { label: '5. Area (Circle / Bubble)', sublabel: 'Treemaps, bubble charts', value: 54, displayValue: '~54%', tone: 'warn' },
                { label: '6. Volume / Curvature', sublabel: '3D bars (never use!)', value: 40, displayValue: '~40%', tone: 'danger' },
                { label: '7. Color Luminance / Saturation', sublabel: 'Choropleths, heatmaps', value: 32, displayValue: '~32%', tone: 'danger' },
              ]}
              footnote="Synthesis of Cleveland & McGill (JASA 1984) and crowdsourced replication by Heer & Bostock (CHI 2010)."
            />
          ),
          terms: ['Cleveland-McGill ranking', 'Heer-Bostock'],
          notes: (
            <>
              <p>
                In 1984, statisticians William Cleveland and Robert McGill tested how accurately humans judge ratios
                (“what % of the larger mark is the smaller mark?”). In 2010, Jeffrey Heer and Michael Bostock replicated
                those experiments on Mechanical Turk and confirmed the exact same ordering:
              </p>
              <ul>
                <li>
                  <strong>Position on a common scale (#1)</strong> is dramatically more accurate than{' '}
                  <strong>Angle (#4)</strong> or <strong>Area (#5)</strong>. That single empirical result explains why
                  replacing a 6-slice pie chart with a sorted horizontal bar or dot plot instantly improves comprehension.
                </li>
                <li>
                  <strong>Stacked bars</strong> put segment 1 on a common baseline (#1), but segments 2, 3, and 4 sit on
                  <em>unaligned</em> shifting baselines (#2/#3) — making middle categories hard to compare!
                </li>
                <li>
                  <strong>3D perspective bars (#6)</strong> combine foreshortening distortion with occlusion and should{' '}
                  <em>never</em> appear in engineering or scientific dashboards.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'lie-factor-diagram',
          title: 'Tufte’s Lie Factor: Quantifying Visual Distortion',
          subtitle: 'When a 6.5% real improvement looks like a 400% explosion on a truncated bar chart.',
          tag: 'Integrity Metric',
          takeaway: 'Keep Lie Factor between 0.95 and 1.05; truncating a bar chart’s zero baseline breaks proportional length perception.',
          visual: <LieFactorSvg />,
          terms: ['Lie Factor', 'zero baseline', 'truncation'],
          notes: (
            <>
              <p>
                Edward Tufte defined the <strong>Lie Factor</strong> as the ratio between the relative size of the effect
                shown in the graphic and the relative size of the effect in the underlying data:
              </p>
              <MathFormula
                tex="\text{Lie Factor} = \frac{\text{size of effect shown in graphic}}{\text{size of effect in data}} = \frac{\Delta \text{visual} / \text{visual}_0}{\Delta \text{data} / \text{data}_0}"
                display
              />
              <p>
                In the left chart above, the y-axis starts at <code>90%</code> instead of <code>0%</code>. Because bar
                charts encode magnitude by <em>bar length from the baseline</em>, readers visually compare the two bar
                heights (<code>91 px / 23 px ≈ 4.0×</code>, a <code>+296%</code> visual jump) even though the data only
                rose from <code>92%</code> to <code>98%</code> (<code>+6.5%</code>).
              </p>
              <Callout kind="invariant" title="Bars Require Zero; Line/Dot Charts Do Not">
                <strong>Bar charts encode length</strong>, so they MUST start at <code>0</code> (Lie Factor = 1.0).
                When small variations around 92–98% matter, switch to a <strong>dot plot or line chart</strong> (which
                encode <em>position</em>, not length from zero) with an explicit non-zero axis break marker!
              </Callout>
            </>
          ),
        },
        {
          id: 'lie-factor-check',
          title: 'Channel & Lie Factor Diagnostic Check',
          subtitle: 'Compute Lie Factor on a real marketing/infra slide distortion.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="A slide deck compares 2024 throughput (100 req/s) with 2026 throughput (200 req/s) using two server icons: the 2026 server icon is drawn 2× taller AND 2× wider than the 2024 icon."
              prompt="What is the Tufte Lie Factor of the 2D icon area?"
              options={[
                { id: 'a', label: '1.0 — doubling height and width matches doubling throughput', detail: 'Tests 1D vs 2D scaling' },
                { id: 'b', label: '2.0 — 2D area grew by 2×2 = 4× (a +300% visual increase) for a +100% data increase: 300% / 100% = 3.0', detail: 'Note: (4−1)/(2−1) = 3.0!' },
                { id: 'c', label: '3.0 — visual area grew +300% (4× area) while data grew +100% (2× data), so Lie Factor = 3.0', detail: 'Tests exact Δvisual/visual₀ ÷ Δdata/data₀' },
                { id: 'd', label: '0.7 — Stevens power law compensates for the extra width', detail: 'Tests psychophysics vs geometry' },
              ]}
              correctId="c"
              explanation="Data increased from 100 to 200 (+100%, or Δdata/data₀ = 1.0). Visual 2D area increased by 2 × 2 = 4× (from 1 unit² to 4 units², so Δvisual/visual₀ = (4−1)/1 = +3.0 = +300%). Lie Factor = 3.0 / 1.0 = 3.0 — three times the true effect! Note option B mixed '2.0' in its label while computing 3.0."
            />
          ),
          notes: (
            <>
              <p>
                Always test icon/bubble infographics with Tufte’s formula: <code>(V₂ − V₁) / V₁</code> divided by{' '}
                <code>(D₂ − D₁) / D₁</code>. Scaling both width and height proportionally to value is one of the most
                common chart mistakes in industry reports.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
