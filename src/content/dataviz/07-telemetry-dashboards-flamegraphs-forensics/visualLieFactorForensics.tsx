import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula } from '@/primitives';
import { LatencyHeatmapLieFactorLab } from './labs/LatencyHeatmapLieFactorLab';

function TruncatedVsHonestBarSvg() {
  return (
    <svg
      viewBox="0 0 820 230"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of a truncated Y-axis bar chart exaggerating a 4.2% gain by 24x versus an honest zero-baseline bar chart"
    >
      {/* Left: Truncated Y-axis */}
      <rect x="20" y="14" width="375" height="202" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="207" y="36" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        Deceptive: Truncated Baseline (Y starts at 95%)
      </text>
      <line x1="78" y1="54" x2="78" y2="170" stroke="var(--text-muted)" strokeWidth="1.3" />
      <line x1="78" y1="170" x2="350" y2="170" stroke="var(--text-muted)" strokeWidth="1.3" />
      <text x="72" y="173" textAnchor="end" fontSize="9" fill="var(--danger)">95%</text>
      <text x="72" y="64" textAnchor="end" fontSize="9" fill="var(--text-muted)">100%</text>
      {/* Bar A: 96% -> height = 1/5 = 20% = 22px */}
      <rect x="130" y="148" width="60" height="22" rx="3" fill="var(--text-faint)" />
      <text x="160" y="142" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">96%</text>
      <text x="160" y="186" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">Model A</text>
      {/* Bar B: 100% -> height = 5/5 = 110px (5x taller!) */}
      <rect x="240" y="60" width="60" height="110" rx="3" fill="var(--danger)" />
      <text x="270" y="54" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">100%</text>
      <text x="270" y="186" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">Model B</text>
      <text x="207" y="205" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">
        Visual height grows +400% for a +4.17% gain &rarr; Lie Factor = 96.0!
      </text>

      {/* Right: Honest Zero-Baseline */}
      <rect x="425" y="14" width="375" height="202" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="612" y="36" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        Honest: Zero-Baseline Bars (Y starts at 0%)
      </text>
      <line x1="483" y1="54" x2="483" y2="170" stroke="var(--text-muted)" strokeWidth="1.3" />
      <line x1="483" y1="170" x2="755" y2="170" stroke="var(--text-muted)" strokeWidth="1.3" />
      <text x="477" y="173" textAnchor="end" fontSize="9" fill="var(--ok)">0%</text>
      <text x="477" y="64" textAnchor="end" fontSize="9" fill="var(--text-muted)">100%</text>
      {/* Bar A: 96% -> 105.6px */}
      <rect x="535" y="64" width="60" height="106" rx="3" fill="var(--text-faint)" />
      <text x="565" y="58" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">96%</text>
      <text x="565" y="186" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">Model A</text>
      {/* Bar B: 100% -> 110px */}
      <rect x="645" y="60" width="60" height="110" rx="3" fill="var(--ok)" />
      <text x="675" y="54" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">100%</text>
      <text x="675" y="186" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">Model B</text>
      <text x="612" y="205" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        Visual height grows +4.17% for +4.17% data &rarr; Lie Factor = 1.00!
      </text>
    </svg>
  );
}

function DualAxisAndSimpsonSvg() {
  return (
    <svg
      viewBox="0 0 820 235"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Dual-axis manipulation creating fake line crossings alongside Simpson aggregation reversal where overall average slopes upward while both subgroups slope downward"
    >
      {/* Left: Dual-Axis Illusion */}
      <rect x="20" y="14" width="380" height="206" rx="8" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="210" y="36" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)">
        1. Dual-Axis Scale Manipulation
      </text>
      <rect x="64" y="52" width="290" height="118" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="58" y="64" textAnchor="end" fontSize="8.5" fill="var(--accent)">$100M</text>
      <text x="58" y="166" textAnchor="end" fontSize="8.5" fill="var(--accent)">$0M</text>
      <text x="360" y="64" fontSize="8.5" fill="var(--danger)">10%</text>
      <text x="360" y="166" fontSize="8.5" fill="var(--danger)">8%</text>
      {/* Revenue flatly drifting up */}
      <polyline fill="none" stroke="var(--accent)" strokeWidth="2.4" points="80,145 170,130 260,114 340,100" />
      {/* Tiny 8%->9% wobble stretched across entire panel height! */}
      <polyline fill="none" stroke="var(--danger)" strokeWidth="2.4" points="80,160 170,150 260,82 340,66" />
      <text x="210" y="190" textAnchor="middle" fontSize="9.2" fill="var(--warn)">
        Rescaling right Y-axis creates a fake &ldquo;crossover&rdquo; event!
      </text>
      <text x="210" y="206" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Visual intersection point has zero mathematical meaning
      </text>

      {/* Right: Simpson's Paradox Aggregation Trap */}
      <rect x="420" y="14" width="380" height="206" rx="8" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="610" y="36" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        2. Simpson&apos;s Aggregation Paradox
      </text>
      <rect x="464" y="52" width="290" height="118" fill="var(--bg-subtle)" stroke="var(--border)" />
      {/* Subgroup A (Desktop): drops 80% -> 75% */}
      <line x1="490" y1="74" x2="725" y2="90" stroke="var(--accent)" strokeWidth="2.4" />
      <circle cx="490" cy="74" r="5" fill="var(--accent)" />
      <circle cx="725" cy="90" r="5" fill="var(--accent)" />
      <text x="610" y="72" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--accent)">
        Desktop: 80% &rarr; 75% (DOWN!)
      </text>
      {/* Subgroup B (Mobile): drops 40% -> 35% */}
      <line x1="490" y1="138" x2="725" y2="154" stroke="var(--teal)" strokeWidth="2.4" />
      <circle cx="490" cy="138" r="5" fill="var(--teal)" />
      <circle cx="725" cy="154" r="5" fill="var(--teal)" />
      <text x="610" y="156" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--teal)">
        Mobile: 40% &rarr; 35% (DOWN!)
      </text>
      {/* Aggregate line slopes UP from 50% -> 67%! */}
      <line x1="490" y1="122" x2="725" y2="98" stroke="var(--danger)" strokeWidth="2.5" strokeDasharray="5 3" />
      <text x="610" y="106" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--danger)">
        Pooled Avg: 50% &rarr; 67% (UP!)
      </text>
      <text x="610" y="190" textAnchor="middle" fontSize="9.2" fill="var(--purple)">
        Traffic shifted from Mobile (40%) to Desktop (80%)!
      </text>
      <text x="610" y="206" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Pooled trend reverses BOTH segments&apos; true decline
      </text>
    </svg>
  );
}

export const visualLieFactorForensicsTopic: Topic = {
  id: 'visual-lie-factor-forensics',
  number: '7.3',
  title: 'Visual Lie-Factor Forensics: Truncated Axes, Dual Axes & Simpson Traps',
  summary:
    'Detect and quantify visual deception using Tufte’s Lie Factor, prevent truncated-bar and area-squaring distortion, and catch dual-axis and Simpson’s aggregation traps.',
  status: 'ready',
  sections: [
    {
      id: 'lie-factor-truncated-axes',
      number: '7.3.1',
      title: 'Tufte’s Lie Factor, Truncated Y-Axes & Area Squaring',
      depth: 'concept',
      summary:
        'Compute Tufte’s Lie Factor quantitatively, see why bar charts demand zero baselines while line charts allow cropped domains, and avoid 2D radius-to-area squaring.',
      terms: [
        'Tufte’s Lie Factor',
        'Truncated Baseline',
        'Area-Squaring Distortion',
        'Length Encoding',
        'Zero-Baseline Rule',
      ],
      slides: [
        {
          id: 'lie-factor-vocab',
          title: 'How One Cropped Y-Axis Turns a 4% Gain Into a 400% Visual Spike',
          subtitle: 'Defining Tufte’s Lie Factor, length encoding, and area squaring on-canvas',
          tag: 'Motivation & Vocab',
          fragments: 2,
          takeaway:
            'Because bar charts encode numbers via length from a baseline, cropping the zero baseline violates perceptual proportionality.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner lab-banner--danger">
                <span style={{ fontSize: '0.85rem' }}>
                  <strong>The Executive Slide Trap:</strong> Model B improves benchmark accuracy from{' '}
                  <strong>96% to 100%</strong> (+4.17% relative gain). The slide deck plots a bar
                  chart whose Y-axis starts at <strong>95%</strong>: Model B&apos;s bar looks{' '}
                  <strong>5&times; taller</strong> than Model A&apos;s! Is cropping ever allowed,
                  and how do we measure how badly a chart lies?
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Tufte&apos;s Lie Factor</div>
                    <MathFormula tex="\text{Lie Factor} = \frac{\text{size of effect shown in graphic}}{\text{size of effect in data}}" display />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Values outside <strong>[0.95, 1.05]</strong> signal material visual
                      distortion (Tufte, <em>The Visual Display of Quantitative Information</em>).
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">2D Area-Squaring Error</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Mapping a 2&times; data increase onto circle <strong>radius</strong>{' '}
                      (instead of <MathFormula tex="\sqrt{\text{value}}" />) multiplies area by{' '}
                      <MathFormula tex="2^2 = 4\times" />—a built-in Lie Factor of{' '}
                      <strong>3.0+</strong>! Always scale bubbles by area (<MathFormula tex="r \propto \sqrt{v}" />).
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Bar Charts vs. Line Charts (Crucial Nuance)</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <strong>Bar / Area Charts:</strong> Encode values by <em>length/area from zero</em>{' '}
                    &rarr; <strong>NEVER truncate zero</strong>.{' '}
                    <strong>Line / Dot Charts:</strong> Encode values by <em>vertical position</em>{' '}
                    &rarr; cropping to a meaningful range (e.g., global temperature 13.5&deg;C–15.0&deg;C
                    or stock ticks) is valid when clearly labeled!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Watch out for that distinction in engineering reviews: people sometimes shout
              &ldquo;Start every Y-axis at zero!&rdquo; blindly. If you plot human body temperature
              from 0&deg;F to 105&deg;F, a lethal 104&deg;F fever looks indistinguishable from
              98.6&deg;F! Use zero baselines strictly for <strong>length/area marks</strong> (bars,
              stacked areas), and allow focused domains for <strong>position marks</strong> (lines,
              scatter/dot plots) when fine variations matter.
            </p>
          ),
        },
        {
          id: 'lie-factor-diagram',
          title: 'Visual Forensics: Truncated Baseline vs. Honest Zero-Baseline',
          subtitle: 'Seeing how cropping Y=0..95 turns +4.17% into +400% visual growth',
          tag: 'Visual Forensics',
          takeaway:
            'Bar ratios are read preattentively by comparing pixel heights; if zero is cropped, the visual ratio contradicts the numeric ratio.',
          visual: <TruncatedVsHonestBarSvg />,
          notes: (
            <p>
              Look at the two side-by-side panels: the underlying numbers (<code>96%</code> vs.{' '}
              <code>100%</code>) are identical, yet on the left Model B looks five times taller
              than Model A (<code>110 px</code> vs. <code>22 px</code>), whereas on the right Model B
              is accurately 4.17% taller (<code>110 px</code> vs. <code>105.6 px</code>).
            </p>
          ),
        },
        {
          id: 'lie-factor-derivation',
          title: 'Worked Calculation: Lie Factor for Truncated Bars & Bubble Radius',
          subtitle: 'Step-by-step arithmetic proving LF = 96.0 for the 95%-baseline bar chart',
          tag: 'Worked Math',
          takeaway:
            'Computing Lie Factor takes 3 lines of arithmetic and turns subjective aesthetic complaints into an objective quantitative audit.',
          visual: (
            <Derivation
              title="Computing Tufte's Lie Factor (Model A = 96%, Model B = 100%, Baseline = 95%)"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Size of Effect in Data (Relative Change)',
                  tex: '\\Delta_{\\text{data}} = \\frac{100 - 96}{96} = \\frac{4}{96} = 0.0417\\;(4.17\\%)',
                  note: 'Model B outperforms Model A by 4.17% in real accuracy.',
                },
                {
                  label: '2. Size of Effect in Graphic (Bar Height Change)',
                  tex: 'h_A = 96 - 95 = 1\\text{ unit},\\quad h_B = 100 - 95 = 5\\text{ units}',
                  note: 'With Y-axis starting at 95, Model B bar is 5x taller than Model A bar.',
                },
                {
                  label: '3. Relative Visual Change',
                  tex: '\\Delta_{\\text{graphic}} = \\frac{5 - 1}{1} = 4.00\\;(400\\%)',
                  note: 'Visually, the bar grows by +400%!',
                },
                {
                  label: '4. Tufte Lie Factor Ratio',
                  tex: '\\text{LF} = \\frac{\\Delta_{\\text{graphic}}}{\\Delta_{\\text{data}}} = \\frac{4.00}{0.0417} \\approx 96.0\\;(\\gg 1.05!)',
                  note: 'A Lie Factor of 96x exaggerates the improvement nearly one hundredfold!',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Notice how devastating that number is: <strong>Lie Factor = 96.0</strong>. You can run
              this exact same formula on bubble charts where someone sets{' '}
              <code>r = value</code> instead of <code>r = sqrt(value)</code>: if value doubles
              (+100%), area quadruples (+300%), giving <code>LF = 3.00</code>!
            </p>
          ),
        },
        {
          id: 'lie-factor-lab-check',
          title: 'Interactive Lab & Check: Test Lie Factor Live',
          subtitle: 'Switch to the Lie-Factor tab in the lab to watch LF drop to 1.00 at baseline 0',
          tag: 'Lab & Check',
          takeaway:
            'Use zero baselines for bars and area charts, scale circle markers by sqrt(value), and switch to dot/line plots if you need zoomed resolution.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              <LatencyHeatmapLieFactorLab />
              <CheckQuestion
                scenario="A product review chart displays monthly cloud spend ($10M in Jan vs. $20M in Feb) using two circular bubbles whose radii are set directly proportional to spend (r_Feb = 2 * r_Jan)."
                prompt="What is the Tufte Lie Factor of this bubble chart due to area-squaring distortion?"
                options={[
                  {
                    id: 'a',
                    label: 'Lie Factor = 0.50 (undercounts growth by half)',
                    detail: 'Area grows faster than radius, not slower.',
                  },
                  {
                    id: 'b',
                    label: 'Lie Factor = 3.00 (+300% visual circle area growth divided by +100% data growth)',
                    detail: 'Correct: doubling radius quadruples area (pi*(2r)^2 = 4*pi*r^2 -> +300% area increase / +100% data increase = 3.0).',
                  },
                  {
                    id: 'c',
                    label: 'Lie Factor = 1.00 (circle radius scales linearly with human area perception)',
                    detail: 'Human psychophysics (Stevens exponent ~0.7 for area) perceives area, not radius—so scaling by radius exaggerates!',
                  },
                  {
                    id: 'd',
                    label: 'Lie Factor = 2.00 (+200% visual area growth)',
                    detail: 'Area increases from 1x to 4x, which is a +300% relative change.',
                  },
                ]}
                correctId="b"
                explanation="Doubling a circle's radius multiplies its area by 2^2 = 4 (a +300% increase in visual ink area) for a +100% increase in spend, yielding a Lie Factor of 300% / 100% = 3.00. Always map quantitative bubble size to area via r = k * sqrt(value)."
              />
            </div>
          ),
          notes: (
            <p>
              In the lab above, select the <strong>Lie-Factor &amp; Truncated Axis</strong> tab and
              slide the Y-axis baseline back down to <strong>0</strong> to watch Tufte&apos;s Lie
              Factor snap right back to <strong>1.00x</strong>!
            </p>
          ),
        },
      ],
    },
    {
      id: 'dual-axis-simpson-traps',
      number: '7.3.2',
      title: 'Dual-Axis Manipulation & Simpson’s Aggregation Paradox',
      depth: 'mechanism',
      summary:
        'Spot how dual Y-axes fabricate fake correlations and crossings, calculate Simpson’s reversal by hand, and apply a Staff dashboard forensics checklist.',
      terms: [
        'Dual-Axis Manipulation',
        'Spurious Correlation',
        'Simpson’s Paradox',
        'Confounding Mix Shift',
        'Small Multiples',
      ],
      slides: [
        {
          id: 'dual-simpson-vocab',
          title: 'Two Ways Clean-Looking Dashboards Invent Opposite Conclusions',
          subtitle: 'Defining dual-axis manipulation, spurious crossings, and Simpson’s paradox on-canvas',
          tag: 'Motivation & Vocab',
          fragments: 2,
          takeaway:
            'Dual axes let an author place two curves anywhere relative to each other; pooled averages can reverse every subgroup’s true trend when mix shifts.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner lab-banner--warn">
                <span style={{ fontSize: '0.85rem' }}>
                  <strong>Two Executive Dashboard Traps:</strong> (1) An ops report overlays Revenue
                  (left axis) and Error Rate (right axis) so the lines cross right on launch day—yet
                  shifting the right axis min/max moves the crossing to any week! (2) Pooled
                  conversion rises from 50% to 67%, yet conversion fell inside <em>both</em>{' '}
                  Desktop and Mobile!
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Dual-Axis Manipulation</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Putting two different units (e.g., Dollars vs. %) on two independent Y-axes
                      gives 4 arbitrary degrees of freedom (two mins, two maxes). You can make any
                      two upward trends cross, diverge, or overlap identically!
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Simpson&apos;s Aggregation Paradox</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A trend that appears in <strong>every disaggregated subgroup</strong> reverses
                      direction when the subgroups are pooled together because subgroup weights
                      (traffic mix) shifted between periods.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">The Visual Remedy: Small Multiples &amp; Disaggregation</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Replace dual-axis charts with <strong>vertically stacked Small Multiples</strong>{' '}
                    sharing a synchronized X-axis (zero fake crossings, independent honest scales!).
                    Replace pooled-only KPI lines with subgroup breakdowns or mix-adjusted
                    reweighting.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Note the one narrow exception where a secondary axis is fine: when both axes encode
              the <strong>exact same quantity in locked unit conversions</strong> (e.g., Celsius on
              left, Fahrenheit on right; or milliseconds on left, requests/sec inverse if labeled
              carefully). Whenever the two axes measure independent metrics, prefer stacked small
              multiples!
            </p>
          ),
        },
        {
          id: 'dual-simpson-diagram',
          title: 'Visualizing Fake Crossings & Simpson’s Trend Reversal',
          subtitle: 'Why visual intersections on dual axes are meaningless and why mix shifts invert pooled trends',
          tag: 'Forensics Diagram',
          takeaway:
            'Whenever a dashed pooled line slopes opposite to every solid subgroup line, a traffic mix shift (confounder) is driving the aggregate.',
          visual: <DualAxisAndSimpsonSvg />,
          notes: (
            <>
              <p>
                Walk through both panels:
              </p>
              <ul>
                <li>
                  <strong>Left (Dual Axis):</strong> Stretching the right axis from <code>8%–10%</code>{' '}
                  makes a small 1-percentage-point wiggle shoot steeply above the blue Revenue line,
                  creating a dramatic visual &ldquo;crossover&rdquo; that disappears if the right
                  axis spans <code>0%–20%</code>.
                </li>
                <li>
                  <strong>Right (Simpson&apos;s Paradox):</strong> Desktop dropped 80% &rarr; 75%
                  and Mobile dropped 40% &rarr; 35%, yet the dashed red pooled average jumped from
                  50% &rarr; 67% simply because Desktop&apos;s share of visitors surged!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'simpson-worked-table',
          title: 'Worked Example: Proving Simpson’s Reversal With Exact Counts',
          subtitle: 'Verify how Desktop share rising from 25% to 80% flips pooled conversion from 50% to 67%',
          tag: 'Worked Table',
          fragments: 1,
          takeaway:
            'Always accompany aggregate rate charts with subgroup shares (traffic mix) so mix-shift illusions cannot disguise real product regressions.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">1,000-User Funnel Across Week 1 vs. Week 2</div>
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' }}>
                    <thead>
                      <tr style={{ borderBottom: '1px solid var(--border-strong)', textAlign: 'left' }}>
                        <th style={{ padding: '0.35rem' }}>Segment</th>
                        <th style={{ padding: '0.35rem' }}>Week 1 (Conv / Users)</th>
                        <th style={{ padding: '0.35rem' }}>Week 2 (Conv / Users)</th>
                        <th style={{ padding: '0.35rem' }}>Segment Trend</th>
                      </tr>
                    </thead>
                    <tbody className="mono">
                      <tr>
                        <td style={{ padding: '0.35rem' }}>Desktop</td>
                        <td style={{ padding: '0.35rem' }}>200 / 250 = <strong>80.0%</strong></td>
                        <td style={{ padding: '0.35rem' }}>600 / 800 = <strong>75.0%</strong></td>
                        <td style={{ padding: '0.35rem', color: 'var(--danger)' }}>-5.0 pp (DOWN)</td>
                      </tr>
                      <tr>
                        <td style={{ padding: '0.35rem' }}>Mobile</td>
                        <td style={{ padding: '0.35rem' }}>300 / 750 = <strong>40.0%</strong></td>
                        <td style={{ padding: '0.35rem' }}>70 / 200 = <strong>35.0%</strong></td>
                        <td style={{ padding: '0.35rem', color: 'var(--danger)' }}>-5.0 pp (DOWN)</td>
                      </tr>
                      <tr style={{ borderTop: '1px solid var(--border-strong)', background: 'var(--bg-subtle)' }}>
                        <td style={{ padding: '0.35rem' }}><strong>Pooled Total</strong></td>
                        <td style={{ padding: '0.35rem' }}>500 / 1000 = <strong>50.0%</strong></td>
                        <td style={{ padding: '0.35rem' }}>670 / 1000 = <strong>67.0%</strong></td>
                        <td style={{ padding: '0.35rem', color: 'var(--ok)' }}>+17.0 pp (UP?!)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <Fragment index={1}>
                <Callout kind="invariant" title="Staff Telemetry & Dashboard Forensics Checklist">
                  Before trusting any executive or SRE chart, check 4 things: (1){' '}
                  <strong>Baseline &amp; Lie Factor</strong> (bars at 0, circles scaled by{' '}
                  <MathFormula tex="\sqrt{v}" />), (2) <strong>Dual Axes</strong> (split into
                  aligned small multiples), (3) <strong>Aggregation &amp; Mix</strong> (disaggregate
                  major segments &amp; merge histograms, never average quantiles), and (4){' '}
                  <strong>Distribution Shape</strong> (check heatmaps/ECDFs for bimodality).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Look at that table: <em>both</em> Desktop and Mobile lost exactly 5 percentage points,
              yet an aggregate conversion dashboard celebrated a +17 percentage-point jump because a
              desktop marketing campaign shifted Desktop from 25% to 80% of traffic!
            </p>
          ),
        },
        {
          id: 'forensics-final-check',
          title: 'Final Forensics Check: Fixing Deceptive Executive Dashboards',
          subtitle: 'Synthesize dual-axis, Simpson’s paradox, and small-multiples remediation',
          tag: 'Capstone Check',
          takeaway:
            'Replace dual-axis charts with shared-X small multiples and plot subgroup trends alongside traffic mix.',
          visual: (
            <CheckQuestion
              scenario="An executive dashboard shows one dual-axis chart where 'Overall Checkout Rate' (left axis: 45%–70%) rises sharply and crosses 'Average Order Value' (right axis: $82–$84), while a marketing mix shift tripled Desktop traffic share."
              prompt="Which pair of dashboard fixes makes this view honest and decision-safe?"
              options={[
                {
                  id: 'a',
                  label: 'Keep the dual-axis chart, add 3D perspective bars, and smooth both curves with a 30-day moving average',
                  detail: '3D perspective and heavy smoothing worsen visual distortion and hide mix shifts.',
                },
                {
                  id: 'b',
                  label: 'Truncate the left axis to 65%–70% so the crossover aligns with the marketing launch date',
                  detail: 'Manipulating axis limits to manufacture a visual crossover is deceptive.',
                },
                {
                  id: 'c',
                  label: 'Replace Checkout Rate with Arithmetic Mean P99 Latency on the right axis',
                  detail: 'Mixing unrelated metrics on a dual axis still permits arbitrary scale crossings.',
                },
                {
                  id: 'd',
                  label: 'Split the dual-axis chart into vertically aligned small multiples sharing the X-axis, and plot disaggregated Desktop vs. Mobile checkout rates + traffic share',
                  detail: 'Correct: small multiples remove arbitrary crossings while disaggregated subgroup plots expose any Simpson mix-shift reversal.',
                },
              ]}
              correctId="d"
              explanation="Vertically aligned small multiples preserve temporal correlation along the shared time axis without fabricating meaningless crossings, and plotting Desktop/Mobile segments separately alongside traffic share prevents Simpson's paradox from disguising per-segment declines."
            />
          ),
          notes: (
            <p>
              Congratulations! Across Chapters 5–7 you have mastered interactive exploratory design
              (Shneiderman, linked brushing, Vega-Lite vs. D3, object constancy, WCAG a11y),
              high-volume browser rendering (SVG cliffs, Canvas color picking, WebGL instancing,
              DuckDB-WASM/Mosaic, LTTB/M4), and telemetry/forensic rigor (Golden Signals, bimodal
              heatmaps, trace waterfalls, Flame Graphs, AI evals, and Lie-Factor forensics).
            </p>
          ),
        },
      ],
    },
  ],
};
