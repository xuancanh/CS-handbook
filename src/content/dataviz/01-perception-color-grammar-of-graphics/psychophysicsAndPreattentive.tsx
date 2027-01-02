import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula } from '@/primitives';

function PreattentiveSearchSvg() {
  const cols = 6;
  const rows = 5;
  const items: { x: number; y: number; isBlue: boolean; isSquare: boolean; isTarget?: boolean }[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const idx = r * cols + c;
      const isBlue = (r + c) % 2 === 0;
      const isSquare = idx % 3 === 0;
      items.push({ x: c, y: r, isBlue, isSquare });
    }
  }
  // Left grid: single feature pop-out (1 red circle among blue circles)
  // Right grid: conjunction search (1 red square among red circles & blue squares)
  return (
    <svg
      viewBox="0 0 800 245"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of preattentive single-feature pop-out versus serial conjunction search across a 30-item visual field"
    >
      {/* Left panel: Pop-out */}
      <rect x="12" y="10" width="376" height="225" rx="10" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.6" />
      <text x="200" y="33" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">
        1. Preattentive Pop-Out — O(1), &lt;200 ms
      </text>
      <text x="200" y="49" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Find the ONE red circle (distinct hue channel alone)
      </text>
      {Array.from({ length: 30 }).map((_, i) => {
        const c = i % 6;
        const r = Math.floor(i / 6);
        const cx = 62 + c * 55;
        const cy = 76 + r * 31;
        const target = i === 16;
        return (
          <circle
            key={`l-${i}`}
            cx={cx}
            cy={cy}
            r="9"
            fill={target ? 'var(--danger)' : 'var(--accent)'}
          />
        );
      })}
      <text x="200" y="224" textAnchor="middle" fontSize="9.2" fontWeight="650" fill="var(--ok)">
        Parallel V1 visual cortex detection — latency stays flat as N grows
      </text>

      {/* Right panel: Conjunction */}
      <rect x="412" y="10" width="376" height="225" rx="10" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="600" y="33" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--danger)">
        2. Conjunction Search — O(N), ~25 ms/item
      </text>
      <text x="600" y="49" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Find the ONE red square (must bind hue AND shape)
      </text>
      {Array.from({ length: 30 }).map((_, i) => {
        const c = i % 6;
        const r = Math.floor(i / 6);
        const cx = 462 + c * 55;
        const cy = 76 + r * 31;
        const isTarget = i === 20;
        const isRedCircle = !isTarget && (r + c) % 2 === 0;
        if (isTarget) {
          return <rect key={`r-${i}`} x={cx - 8} y={cy - 8} width="16" height="16" rx="2" fill="var(--danger)" />;
        }
        if (isRedCircle) {
          return <circle key={`r-${i}`} cx={cx} cy={cy} r="8.5" fill="var(--danger)" />;
        }
        return <rect key={`r-${i}`} x={cx - 8} y={cy - 8} width="16" height="16" rx="2" fill="var(--accent)" />;
      })}
      <text x="600" y="224" textAnchor="middle" fontSize="9.2" fontWeight="650" fill="var(--danger)">
        Serial spotlight scan — 30 items takes ~400–750 ms!
      </text>
    </svg>
  );
}

function StevensCurvesSvg() {
  // Plot perceived sensation S = k * I^n for I in [0, 1] normalized
  const W = 380;
  const H = 200;
  const padL = 52;
  const padB = 34;
  const padT = 22;
  const padR = 24;
  const pw = W - padL - padR;
  const ph = H - padT - padB;

  const mkPath = (n: number) => {
    const pts: string[] = [];
    for (let i = 0; i <= 40; i++) {
      const t = i / 40;
      const yVal = Math.pow(t, n);
      const x = padL + t * pw;
      const y = padT + (1 - yVal) * ph;
      pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    return pts.join(' ');
  };

  return (
    <svg
      viewBox="0 0 780 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Stevens power law exponent curves showing compressive n less than 1 for area and brightness, linear n equals 1 for length, and expansive n greater than 1 for saturation and electric shock"
    >
      {/* Left: Stevens plot */}
      <rect x="10" y="8" width="390" height="208" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="205" y="26" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Stevens’ Power Law: S = k · Iⁿ
      </text>
      <line x1={padL} y1={padT + 8} x2={padL} y2={padT + ph + 8} stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1={padL} y1={padT + ph + 8} x2={padL + pw} y2={padT + ph + 8} stroke="var(--border-strong)" strokeWidth="1.5" />

      <g transform="translate(0, 8)">
        <path d={mkPath(1.0)} fill="none" stroke="var(--ok)" strokeWidth="2.5" />
        <path d={mkPath(0.7)} fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeDasharray="5 3" />
        <path d={mkPath(0.5)} fill="none" stroke="var(--warn)" strokeWidth="2.5" strokeDasharray="2 3" />
        <path d={mkPath(1.7)} fill="none" stroke="var(--danger)" strokeWidth="2.2" />

        <text x="358" y="42" textAnchor="end" fontSize="9.2" fontWeight="700" fill="var(--ok)">n = 1.0 (Length)</text>
        <text x="358" y="68" textAnchor="end" fontSize="9.2" fontWeight="700" fill="var(--accent)">n = 0.7 (2D Area)</text>
        <text x="358" y="96" textAnchor="end" fontSize="9.2" fontWeight="700" fill="var(--warn)">n = 0.5 (Brightness)</text>
        <text x="210" y="136" fontSize="9.2" fontWeight="700" fill="var(--danger)">n = 1.7 (Saturation / Pain)</text>
      </g>
      <text x={padL + pw / 2} y="203" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Physical Stimulus Intensity (I)
      </text>
      <text x="22" y="115" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)" transform="rotate(-90 22 115)">
        Perceived Magnitude (S)
      </text>

      {/* Right: Weber-Fechner visual ruler */}
      <rect x="416" y="8" width="354" height="208" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="593" y="28" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Weber’s Law: ΔI / I = k (Relative Judgments)
      </text>
      {/* Pair 1: 10px vs 15px */}
      <text x="434" y="62" fontSize="9.5" fontWeight="700" fill="var(--ok)">Small baseline (easy to spot +5px):</text>
      <rect x="434" y="70" width="24" height="14" rx="3" fill="var(--accent)" />
      <rect x="434" y="90" width="36" height="14" rx="3" fill="var(--ok)" />
      <text x="482" y="82" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">24px vs 36px (+50%!)</text>

      {/* Pair 2: 200px vs 212px */}
      <text x="434" y="132" fontSize="9.5" fontWeight="700" fill="var(--danger)">Large baseline (same +12px looks tiny):</text>
      <rect x="434" y="140" width="200" height="14" rx="3" fill="var(--accent)" />
      <rect x="434" y="160" width="212" height="14" rx="3" fill="var(--danger)" />
      <text x="656" y="154" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">+6% ΔI/I</text>
      <text x="593" y="198" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Your eye judges percentage change (ΔI/I), not raw pixel difference!
      </text>
    </svg>
  );
}

export const psychophysicsAndPreattentiveTopic: Topic = {
  id: 'psychophysics-and-preattentive',
  number: '1.1',
  title: 'Visual Perception, Preattentive Processing & Psychophysics',
  summary:
    'Understand how the human visual pipeline processes marks before conscious attention kicks in, and why Weber–Fechner and Stevens’ power laws govern how accurately readers decode charts.',
  status: 'ready',
  sections: [
    {
      id: 'preattentive-processing',
      number: '1.1.1',
      title: 'Preattentive Processing: Pop-Out vs. Conjunction Search',
      depth: 'concept',
      summary:
        'Design charts where anomalies jump out in under 200 milliseconds by exploiting parallel V1 visual cortex channels instead of forcing slow serial reading.',
      terms: ['preattentive processing', 'pop-out', 'conjunction search', 'visual cortex V1', 'selective attention'],
      slides: [
        {
          id: 'preattentive-motivation-vocab',
          title: 'Why Some Charts Read Instantly While Others Feel Exhausting',
          subtitle: 'Every mark passes through a 200 ms parallel filter before your conscious brain reads a single label.',
          tag: 'Motivating Problem',
          fragments: 1,
          takeaway:
            'Preattentive channels process an entire screen in parallel in O(1) time; combining two weak channels forces O(N) serial eye scanning.',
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
                <strong style={{ color: 'var(--accent)' }}>The On-Call Dashboard Problem:</strong> Imagine an incident
                wallboard displaying <strong>30 microservices</strong>. In Dashboard A, healthy services are blue
                circles and the failing service is a single red circle — you spot it before you even finish blinking.
                In Dashboard B, services vary in both color and shape (blue squares, red circles, and one red square
                for “failing”) — suddenly you have to inspect boxes one by one with your eyes.
              </div>
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Plain-English Vocabulary Primer
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Preattentive Processing:</strong> Unconscious visual detection happening in{' '}
                        <strong>&lt;200–250 ms</strong> across your entire field of view at once, before eye movement.
                      </li>
                      <li>
                        <strong>Pop-Out Effect:</strong> When a single visual feature (like bright red among muted gray)
                        separates a target instantly regardless of how many distractors exist.
                      </li>
                      <li>
                        <strong>Conjunction Search:</strong> Searching for a target defined by{' '}
                        <em>two or more</em> shared features (e.g., “red AND square” when red circles and blue squares
                        also exist).
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      What Triggers True Pop-Out?
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li><strong>Form:</strong> Line orientation (tilt), length, width, size, shape, enclosure (box around item).</li>
                      <li><strong>Color:</strong> Distinct hue (if ≤ 5–7 categories) and strong luminance contrast.</li>
                      <li><strong>Spatial Position:</strong> 2D alignment or outlier distance from a cluster.</li>
                      <li><strong>Motion:</strong> Flicker or directional motion (use sparingly — fatiguing!).</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['preattentive processing', 'pop-out', 'conjunction search'],
          notes: (
            <>
              <p>
                Data visualization works because human vision is not a single sequential camera — it is a massively
                parallel GPU-like pipeline. Early visual cortex area <strong>V1</strong> extracts basic primitives
                (edges, orientations, color opponency, size, and motion) across all retinal locations simultaneously.
              </p>
              <p>
                When a chart assigns a <strong>unique preattentive channel</strong> exclusively to the focal signal
                (for example, gray for all 29 healthy series and one vivid coral hue for the breached SLA series), the
                brain detects the anomaly in roughly <strong>150–200 ms</strong> regardless of whether there are 8
                points or 80 points.
              </p>
              <Callout kind="invariant" title="One Focal Channel Per Question">
                Never encode two unrelated dimensions with competing high-contrast hues and shapes in the same scatter
                plot unless viewers are meant to filter one away. Every extra distractor value destroys pop-out and
                forces slow serial attention.
              </Callout>
            </>
          ),
        },
        {
          id: 'preattentive-diagram-walkthrough',
          title: 'Visual Comparison: Parallel Pop-Out vs. Serial Conjunction Search',
          subtitle: 'Why adding a second encoding to an already busy chart turns instant reading into a 600 ms scan.',
          tag: 'Visual Pipeline',
          takeaway: 'Single-feature search time is constant O(1); conjunction search scales linearly O(N) at ~20–30 ms per item.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <PreattentiveSearchSvg />
              <div
                className="panel-box"
                style={{
                  borderLeft: '3px solid var(--accent)',
                  padding: '0.45rem 0.72rem',
                  fontSize: '0.78rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong>How to read the diagram:</strong> Left grid isolates <strong>Hue</strong> (red vs. blue) on
                identical shapes. Right grid mixes <strong>Hue × Shape</strong> (red circles + blue squares + 1 red
                square). Notice how your eyes effortlessly lock onto the left target, while the right target hides until
                your gaze visits rows sequentially.
              </div>
            </div>
          ),
          terms: ['V1 cortex', 'O(1) pop-out', 'O(N) serial search'],
          notes: (
            <>
              <p>
                Walk carefully through the two 30-item grids above:
              </p>
              <ol>
                <li>
                  <strong>Left Grid (Feature Search):</strong> Every item has the same shape (circle). Only one mark
                  differs on the <em>hue</em> channel. Because V1 maintains an independent map for red-green opponency,
                  the lone red neuron cluster fires with zero competition — you find it in <strong>O(1)</strong> time.
                </li>
                <li>
                  <strong>Right Grid (Conjunction Search):</strong> Half the distractors share the target’s{' '}
                  <em>red hue</em> (red circles), and the other half share its <em>square shape</em> (blue squares).
                  Neither the hue map nor the shape map alone identifies the target!
                </li>
                <li>
                  <strong>Binding Bottleneck:</strong> To verify “red AND square,” your parietal lobe’s attention
                  spotlight must inspect small groups of marks serially, costing roughly <strong>25 ms per item</strong>.
                  With 30 items, average discovery takes half the grid (~15 items × 25 ms ≈ 375 ms, worst-case 750 ms).
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'preattentive-worked-example',
          title: 'Worked Example: Alert Latency Budget on a 60-Tile Service Map',
          subtitle: 'Calculate the visual scan penalty when a dashboard encodes Status by Color AND Region by Shape.',
          tag: 'Worked Example',
          takeaway: 'Replacing a 2-channel conjunction with enclosure or a dedicated focal hue cuts scan latency from ~750 ms to ~180 ms.',
          visual: (
            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text)' }}>
                Step-by-Step Timing Calculation (N = 60 Service Tiles)
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.65rem' }}>
                <div style={{ padding: '0.6rem', borderRadius: 'var(--radius-sm)', background: 'var(--danger-soft)', border: '1px solid var(--danger-border)', minWidth: 0 }}>
                  <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--danger)', marginBottom: '0.3rem' }}>
                    Bad Design: Conjunction Encoding
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    • Regions: Circle = US, Square = EU, Triangle = APAC<br />
                    • Status: Amber = Warn, Red = Crit, Green = OK<br />
                    • Task: “Find Critical EU service” (Red Square)<br />
                    • Distractors share Red (US/APAC) and Square (EU OK)<br />
                    • Average serial visits = <code>N / 2 = 30 items</code><br />
                    • Scan time ≈ <code>180 ms + 30 × 25 ms = 930 ms</code>
                  </div>
                </div>
                <div style={{ padding: '0.6rem', borderRadius: 'var(--radius-sm)', background: 'var(--ok-soft)', border: '1px solid var(--ok-border)', minWidth: 0 }}>
                  <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--ok)', marginBottom: '0.3rem' }}>
                    Fixed Design: Spatial Grouping + Focal Hue
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    • Group Regions into 3 labeled boxes (<strong>Enclosure</strong>)<br />
                    • Healthy tiles = muted neutral gray (<code>#e4e4e7</code>)<br />
                    • Critical tiles = vivid red (<strong>unique Hue + Luminance</strong>)<br />
                    • Now inside EU box, zero distractors are red!<br />
                    • Pop-out scan time ≈ <strong>~180 ms (5× faster)</strong>
                  </div>
                </div>
              </div>
            </div>
          ),
          terms: ['enclosure', 'focal hue', 'distractor budget'],
          notes: (
            <>
              <p>
                This worked example shows why “just add another color or icon” breaks production dashboards. Whenever
                an incident responder looks for a specific combination of attributes, any distractor that matches{' '}
                <em>one</em> of those attributes forces serial checking.
              </p>
              <p>
                The fix is two-fold: (1) move categorical grouping like Region onto <strong>spatial enclosure</strong>{' '}
                (separate small-multiple boxes), and (2) reserve high-chroma red strictly for the critical fault state,
                muting normal values to neutral gray.
              </p>
            </>
          ),
        },
        {
          id: 'preattentive-check',
          title: 'Production Audit & Knowledge Check',
          subtitle: 'Apply preattentive pop-out limits before choosing multi-channel chart encodings.',
          tag: 'Synthesis Check',
          visual: (
            <CheckQuestion
              scenario="An ML eval scatter plot displays 400 model runs: 4 model families (encoded by Shape: circle, square, triangle, diamond) × 4 hardware targets (encoded by Hue: blue, orange, green, red)."
              prompt="Why do reviewers complain that finding 'Llama-3 on TPU' (red triangles) feels slow and error-prone?"
              options={[
                { id: 'a', label: 'Human eyes cannot perceive red triangles at all below 16 pixels', detail: 'Tests geometry visibility' },
                { id: 'b', label: '4 shapes × 4 hues creates a conjunction search across 400 distractors sharing either red or triangle', detail: 'Tests V1 binding bottleneck' },
                { id: 'c', label: 'Triangles have a lower Stevens power-law exponent than circles', detail: 'Tests Stevens vs pop-out' },
                { id: 'd', label: 'Scatter plots can only show one preattentive channel at a time in SVG', detail: 'Tests DOM vs perception' },
              ]}
              correctId="b"
              explanation="Red circles/squares/diamonds share the target's hue, while blue/orange/green triangles share its shape. Because neither channel uniquely isolates 'red triangles', the viewer falls back to O(N) serial conjunction search. Splitting into 4 small-multiple facets by hardware restores instant pop-out."
            />
          ),
          notes: (
            <>
              <p>
                In practice, once a scatter plot exceeds ~5–6 distinct hue categories or combines 3+ hues with 3+ shapes,
                preattentive pop-out collapses. Replacing Shape×Hue overload with <strong>small multiples</strong>{' '}
                (Chapter 2) or <strong>interactive highlighting</strong> keeps each sub-view preattentive.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'weber-fechner-stevens-laws',
      number: '1.1.2',
      title: 'Weber–Fechner & Stevens’ Psychophysical Laws',
      depth: 'mechanism',
      summary:
        'Quantify why human perception judges relative ratios (ΔI/I) rather than raw differences, and how Stevens’ power-law exponents warp bubble areas and heatmaps.',
      terms: ['Weber fraction', 'Just Noticeable Difference', 'Fechner law', 'Stevens power law', 'Flannery correction'],
      slides: [
        {
          id: 'psychophysics-vocab',
          title: 'Physical Pixels vs. Perceived Magnitude',
          subtitle: 'Doubling the number of pixels does not always double what the reader feels.',
          tag: 'Psychophysics',
          fragments: 1,
          takeaway: 'Psychophysics maps physical stimulus intensity I to perceived sensation S; charts fail when designers assume S = I everywhere.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div
                className="panel-box"
                style={{
                  borderLeft: '3px solid var(--warn)',
                  padding: '0.55rem 0.78rem',
                  fontSize: '0.82rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--warn)' }}>The Bubble-Map Underestimation Trap:</strong> Suppose City B
                has <strong>4× the population</strong> of City A. You faithfully scale City B’s circle area to{' '}
                <code>4×</code> City A’s area (so radius is <code>2×</code>). Yet when readers look at your map, they
                routinely guess City B is only <strong>~2.6×</strong> larger! Why does a mathematically accurate area
                chart systematically under-report large values?
              </div>
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Weber–Fechner Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li><strong>Stimulus Intensity (I):</strong> Objective physical quantity (bar pixels, circle area mm², luminance cd/m²).</li>
                      <li><strong>Just Noticeable Difference (JND, ΔI):</strong> Smallest physical change a human notices ≥50% of the time.</li>
                      <li><strong>Weber’s Law:</strong> <code>ΔI / I = k</code> — noticeability depends on <em>percentage</em> change, not absolute change!</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Stevens’ Power Law Vocabulary
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li><strong>Perceived Sensation (S):</strong> How big, bright, or intense the mark <em>feels</em> to the reader.</li>
                      <li><strong>Power Exponent (n):</strong> <code>S = k · Iⁿ</code>. Only <strong>length</strong> has <code>n ≈ 1.0</code>!</li>
                      <li><strong>Compressive (n &lt; 1):</strong> Area (<code>0.7</code>), Brightness (<code>0.5</code>) shrink big differences.</li>
                      <li><strong>Expansive (n &gt; 1):</strong> Saturation (<code>1.7</code>) exaggerates differences.</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['JND', 'Weber fraction', 'Stevens power law'],
          notes: (
            <>
              <p>
                In the 19th century, Ernst Weber and Gustav Fechner discovered that human senses operate logarithmically:
                adding 10 grams to a 20-gram weight feels huge (+50%), while adding 10 grams to a 2-kilogram weight is
                imperceptible (+0.5%). In charts, the exact same physics holds for bar lengths, tick spacing, and
                luminance steps.
              </p>
              <p>
                A century later, S.S. Stevens ran magnitude-estimation experiments and found an even sharper rule:{' '}
                <strong>
                  <MathFormula tex="S = k \cdot I^n" />
                </strong>
                . Because 2D circle area has <code>n ≈ 0.7</code>, a circle with <code>4×</code> the area feels like{' '}
                <code>4^0.7 ≈ 2.64×</code>!
              </p>
            </>
          ),
        },
        {
          id: 'weber-stevens-diagram',
          title: 'Psychophysical Curves: Compressive vs. Linear vs. Expansive Channels',
          subtitle: 'Why length/position (n = 1.0) preserves ratios while area and brightness compress high values.',
          tag: 'Mechanism',
          takeaway: 'Length is the unique geometric magnitude channel with n = 1.0; area (0.7) and brightness (0.5) compress large ratios.',
          visual: <StevensCurvesSvg />,
          terms: ['compressive channel', 'expansive channel', 'relative judgment'],
          notes: (
            <>
              <p>
                Inspect both halves of the figure carefully:
              </p>
              <ul>
                <li>
                  <strong>Left Panel (Stevens’ Power Curves):</strong> The green diagonal <code>n = 1.0</code> (length
                  along a scale) is a straight line — doubling physical bar length doubles perceived value. The dashed
                  blue curve <code>n = 0.7</code> (2D circle area) bends downward: physical gains near the top produce
                  smaller perceived gains. Brightness (<code>n = 0.5</code>) flattens even harder. Meanwhile, high
                  saturation (<code>n = 1.7</code>) curves upward, making small shifts near 100% feel extreme.
                </li>
                <li>
                  <strong>Right Panel (Weber’s Law in Bars):</strong> Two bars of 24 px vs. 36 px differ by only{' '}
                  <strong>12 px</strong>, yet the difference is obvious because <code>ΔI / I = 12 / 24 = 50%</code>.
                  Compare 200 px vs. 212 px: the exact same <strong>12 px</strong> difference shrinks to{' '}
                  <code>12 / 200 = 6%</code> — barely noticeable without gridlines or a zoomed baseline!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'weber-stevens-worked',
          title: 'Worked Math: Weber JND & Circle-Area Perception Error',
          subtitle: 'Step-by-step calculation of Weber thresholds and Flannery’s area-perception compensation.',
          tag: 'Worked Derivation',
          takeaway: 'When encoding data in circle area, either switch to aligned bars (n = 1.0) or understand the ~34% compression on a 4× ratio.',
          visual: (
            <Derivation
              title="Deriving Stevens Compression & Flannery’s Bubble Correction"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Weber–Fechner Differential Form',
                  tex: '\\frac{\\Delta I}{I} = k \\implies S = c \\ln\\left(\\frac{I}{I_0}\\right)',
                  note: 'Here I is physical intensity, ΔI is the Just Noticeable Difference, k is the Weber fraction (~0.02 for line length, ~0.08 for brightness), I₀ is absolute threshold, and S is perceived sensation.',
                },
                {
                  label: '2. Stevens’ Power Law & 4× Bubble Test',
                  tex: 'S = k \\cdot I^{n}, \\quad n_{\\text{area}} \\approx 0.70 \\implies \\frac{S(4I_0)}{S(I_0)} = 4^{0.70} \\approx 2.64',
                  note: 'Even when circle radius is set correctly (r ∝ √v so physical Area = 4×), readers perceive only 2.64× instead of 4.00× — a 34% underestimation.',
                },
                {
                  label: '3. Flannery’s Cartographic Compensation (r ∝ v^0.57)',
                  tex: 'A_{\\text{drawn}} \\propto v^{1 / 0.87} \\implies r \\propto v^{0.57}',
                  note: 'Cartographer James Flannery measured n ≈ 0.87 for map symbols with legends and proposed r ∝ v^0.57 (instead of v^0.50) to counteract compression — controversial today because direct labels + bars avoid guesswork.',
                },
                {
                  label: '4. Buggy Radius Scaling (r ∝ v) Catastrophe',
                  tex: 'r \\propto v \\implies A_{\\text{drawn}} = \\pi r^2 \\propto v^2 \\implies (4)^2 = 16\\times \\text{ ink!}',
                  note: 'Never map data directly to circle radius or icon width! A 4× metric creates 16× visual ink area.',
                },
              ]}
            />
          ),
          terms: ['Flannery correction', 'radius vs area', 'Weber fraction'],
          notes: (
            <>
              <p>
                Notice the huge contrast between Step 2 and Step 4:
              </p>
              <ul>
                <li>
                  If you encode data properly as <strong>Area ∝ value</strong> (<code>r ∝ √v</code>), Stevens’{' '}
                  <code>n = 0.7</code> causes mild underestimation (<code>4×</code> looks like <code>2.64×</code>).
                </li>
                <li>
                  If you accidentally code <strong>Radius ∝ value</strong> (<code>r ∝ v</code>), physical area
                  explodes quadratically (<code>4×</code> becomes <code>16×</code> ink!), creating a massive{' '}
                  <strong>Lie Factor</strong> of 4.0.
                </li>
              </ul>
              <Callout kind="pitfall" title="Why Weber Explains Reference Lines">
                Because <code>ΔI/I</code> becomes tiny when bars are all near 98% (e.g., 98.1% vs 98.8% availability),
                absolute bars hide critical SLA regressions. Plotting <strong>error rate</strong> (<code>1.9%</code> vs{' '}
                <code>1.2%</code>) or a <strong>deviation from 99% target</strong> shrinks the denominator <code>I</code>{' '}
                and restores a massive <code>ΔI/I</code>!
              </Callout>
            </>
          ),
        },
        {
          id: 'weber-stevens-check',
          title: 'Psychophysics Check',
          subtitle: 'Verify Weber–Fechner and Stevens channel reasoning on a production SLA metric.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="An API availability dashboard shows Region A = 99.90% and Region B = 99.10% as two full-height bars from 0% to 100%."
              prompt="Using Weber's Law (ΔI / I = k), why do engineers barely notice the 8× outage difference between Region A and Region B?"
              options={[
                { id: 'a', label: 'Bar length has a compressive Stevens exponent n = 0.5', detail: 'Tests Stevens exponent value' },
                { id: 'b', label: 'Humans cannot read horizontal bars accurately without pie slices', detail: 'Tests channel ranking' },
                { id: 'c', label: '99.9 vs 99.1 is only ΔI/I = 0.8% relative difference on a large baseline, whereas plotting error rate (0.1% vs 0.9%) makes ΔI/I = 800%', detail: 'Tests Weber fraction denominator' },
                { id: 'd', label: 'Green hues have lower luminance contrast than red hues in HSL', detail: 'Tests color vs geometry' },
              ]}
              correctId="c"
              explanation="Bar length is linear (n = 1.0), so the problem is Weber's Law: on a baseline I = 99.1, a 0.8 difference is ΔI/I < 1%, below easy visual discrimination. Inverting to failure rate (0.10% vs 0.90%) keeps a true zero baseline while making the 9× SLA gap unmistakable."
            />
          ),
          notes: (
            <>
              <p>
                Notice how switching from “% Success (0–100)” to “% Failure (0–1%)” solves the Weber compression trap{' '}
                <em>without</em> truncating a bar chart’s zero baseline! Never truncate a bar chart axis — transform the
                metric to its natural failure/error scale instead.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
