import type { Topic } from '@/types/content';
import { CheckQuestion, Fragment } from '@/primitives';

function ComparisonIdiomsSvg() {
  const rows = [
    { label: 'Auth', v1: 92, v2: 97 },
    { label: 'Billing', v1: 88, v2: 81 },
    { label: 'Search', v1: 76, v2: 91 },
    { label: 'Media', v1: 68, v2: 72 },
  ];

  return (
    <svg
      viewBox="0 0 820 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Four comparison idioms side by side: Sorted Horizontal Bar (0 baseline), Cleveland Dot Plot (non-zero zoomed domain), Slopegraph (before/after delta), and Bump Chart (rank trajectories)"
    >
      {/* 1. Sorted Horizontal Bar */}
      <rect x="8" y="10" width="194" height="205" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="105" y="30" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">1. Sorted Bar (0-base)</text>
      {rows.map((r, i) => {
        const y = 50 + i * 36;
        const w = (r.v2 / 100) * 110;
        return (
          <g key={r.label}>
            <text x="18" y={y + 13} fontSize="9.2" fill="var(--text)">{r.label}</text>
            <rect x="64" y={y} width={w} height="17" rx="3" fill="var(--accent)" />
            <text x={68 + w} y={y + 12} fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">{r.v2}</text>
          </g>
        );
      })}
      <text x="105" y="203" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">Totals &amp; ratios from 0</text>

      {/* 2. Cleveland Dot Plot */}
      <rect x="210" y="10" width="194" height="205" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="307" y="30" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">2. Cleveland Dot (60–100)</text>
      <line x1="266" y1="45" x2="266" y2="180" stroke="var(--border-strong)" />
      {rows.map((r, i) => {
        const y = 58 + i * 36;
        const x1 = 266 + ((r.v1 - 60) / 40) * 115;
        const x2 = 266 + ((r.v2 - 60) / 40) * 115;
        return (
          <g key={r.label}>
            <text x="220" y={y + 3} fontSize="9.2" fill="var(--text)">{r.label}</text>
            <line x1="266" y1={y} x2="384" y2={y} stroke="var(--border)" strokeDasharray="2 2" />
            <line x1={x1} y1={y} x2={x2} y2={y} stroke="var(--text-muted)" strokeWidth="2" />
            <circle cx={x1} cy={y} r="4.5" fill="var(--text-muted)" />
            <circle cx={x2} cy={y} r="5" fill={r.v2 >= r.v1 ? 'var(--ok)' : 'var(--danger)'} />
          </g>
        );
      })}
      <text x="307" y="203" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">Zoomed scale legal (no bar)</text>

      {/* 3. Slopegraph */}
      <rect x="412" y="10" width="194" height="205" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="509" y="30" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">3. Slopegraph (v1 → v2)</text>
      <line x1="464" y1="48" x2="464" y2="180" stroke="var(--border-strong)" />
      <line x1="558" y1="48" x2="558" y2="180" stroke="var(--border-strong)" />
      {rows.map((r) => {
        const y1 = 175 - ((r.v1 - 65) / 35) * 120;
        const y2 = 175 - ((r.v2 - 65) / 35) * 120;
        const col = r.v2 >= r.v1 ? 'var(--ok)' : 'var(--danger)';
        return (
          <g key={r.label}>
            <line x1="464" y1={y1} x2="558" y2={y2} stroke={col} strokeWidth="2.2" />
            <circle cx="464" cy={y1} r="3.5" fill={col} />
            <circle cx="558" cy={y2} r="3.5" fill={col} />
            <text x="458" y={y1 + 3} textAnchor="end" fontSize="8.2" fill="var(--text-secondary)">{r.v1}</text>
            <text x="564" y={y2 + 3} fontSize="8.2" fill={col}>{r.label} {r.v2}</text>
          </g>
        );
      })}
      <text x="509" y="203" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">Highlights 2-period delta</text>

      {/* 4. Bump Chart */}
      <rect x="614" y="10" width="198" height="205" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="713" y="30" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">4. Bump Chart (Ranks)</text>
      {[
        { name: 'Auth', ranks: [1, 1, 1], col: 'var(--accent)' },
        { name: 'Search', ranks: [3, 2, 2], col: 'var(--ok)' },
        { name: 'Billing', ranks: [2, 3, 3], col: 'var(--danger)' },
        { name: 'Media', ranks: [4, 4, 4], col: 'var(--text-muted)' },
      ].map((s) => {
        const pts = s.ranks.map((rk, i) => `${660 + i * 50},${54 + (rk - 1) * 34}`).join(' ');
        return (
          <g key={s.name}>
            <polyline points={pts} fill="none" stroke={s.col} strokeWidth="2.5" />
            {s.ranks.map((rk, i) => (
              <circle key={i} cx={660 + i * 50} cy={54 + (rk - 1) * 34} r="4.5" fill={s.col} />
            ))}
            <text x="652" y={57 + (s.ranks[0] - 1) * 34} textAnchor="end" fontSize="8.2" fill={s.col}>#{s.ranks[0]}</text>
          </g>
        );
      })}
      <text x="713" y="203" textAnchor="middle" fontSize="8.4" fill="var(--text-muted)">Rank swaps across Q1–Q3</text>
    </svg>
  );
}

export const comparisonIdiomsTopic: Topic = {
  id: 'comparison-idioms',
  number: '2.1',
  title: 'Categorical & Ranked Comparison Idioms',
  summary:
    'Select cleanly among sorted bar charts, Cleveland dot plots, lollipop charts, slopegraphs, and bump charts based on zero-baseline validity, high-cardinality label legibility, and rank-change questions.',
  status: 'ready',
  sections: [
    {
      id: 'bar-dot-lollipop-slope-bump',
      number: '2.1.1',
      title: 'Bar, Dot, Lollipop, Slope & Bump Idioms',
      depth: 'concept',
      summary:
        'Replace cluttered grouped vertical bars and truncated axes with sorted horizontal bars, Cleveland dot plots, slopegraphs, and bump charts.',
      terms: ['Cleveland dot plot', 'lollipop chart', 'slopegraph', 'bump chart', 'sorted horizontal bar'],
      slides: [
        {
          id: 'comparison-vocab-primer',
          title: 'Five Precision Idioms for Comparing Categories & Ranks',
          subtitle: 'Stop defaulting to vertical grouped bars for every comparison table.',
          tag: 'Idiom Selection',
          fragments: 1,
          takeaway: 'Every comparison idiom answers a distinct question: totals (bar), zoomed differences (dot), stem-to-value density (lollipop), 2-point delta (slope), or rank crossings (bump).',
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
                <strong style={{ color: 'var(--accent)' }}>The Rotated-Label Crisis:</strong> Put 18 microservice
                names on a vertical bar chart’s X-axis and you are forced into 45°-tilted labels that torture your
                reader’s neck. Flip bars horizontally, sort them descending, and consider whether you even need filled
                bars at all!
              </div>
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Magnitude Comparisons (Zero vs. Zoomed)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li><strong>Sorted Horizontal Bar:</strong> Encodes length from a mandatory <code>0</code> baseline; horizontal layout gives clean left-aligned labels.</li>
                      <li><strong>Cleveland Dot Plot:</strong> Encodes <em>position</em> with dots instead of bar ink — legal on a zoomed non-zero axis (e.g., 60%–100%) and pairs well with dumbbell gaps.</li>
                      <li><strong>Lollipop Chart:</strong> Thin stem + bright endpoint dot; cuts visual “moiré” clutter when comparing 25–40 rows from zero.</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      Change &amp; Rank Trajectories
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li><strong>Slopegraph (Tufte):</strong> Connects two time points (<code>Before → After</code>) with a line segment so line angle directly encodes increase vs. drop.</li>
                      <li><strong>Bump Chart:</strong> Maps Y-axis to <strong>Rank (#1, #2, #3…)</strong> rather than raw value across time periods — isolating overtaking events!</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['Cleveland dot plot', 'lollipop chart', 'slopegraph', 'bump chart'],
          notes: (
            <>
              <p>
                Notice how each idiom upgrades a specific weakness of standard vertical bar charts:
              </p>
              <ul>
                <li>
                  When values live in a narrow band like <code>92%–99%</code>, a zero-baseline bar chart makes every bar
                  look identical (Weber’s Law!). A <strong>Cleveland dot plot</strong> legitimately zooms to{' '}
                  <code>90%–100%</code> because dots encode <em>position</em>, not area or bar length from zero.
                </li>
                <li>
                  When comparing <strong>30+ items</strong>, thick solid bars create heavy zebra stripes (moiré flicker).
                  A <strong>lollipop chart</strong> preserves the zero baseline while reducing ink by ~80%.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'comparison-visual-gallery',
          title: 'Visual Anatomy: Four Idioms on the Same Service Dataset',
          subtitle: 'Watch what each encoding makes effortless — and what it hides.',
          tag: 'Visual Gallery',
          takeaway: 'Use bars for ratios from 0, dots/dumbbells for zoomed before-after gaps, slopes for 2-period winners/losers, and bump charts for pure rank churn.',
          visual: <ComparisonIdiomsSvg />,
          terms: ['dumbbell dot plot', 'rank trajectory'],
          notes: (
            <>
              <p>
                Walk across panels 1 → 4 on the exact same 4 services (<code>Auth, Billing, Search, Media</code>):
              </p>
              <ol>
                <li><strong>Sorted Bar:</strong> Instantly ranks current scores and preserves exact ratios from 0.</li>
                <li><strong>Cleveland Dot (Dumbbell):</strong> Zooms into <code>60–100</code> and shows both <code>v1</code> (gray) and <code>v2</code> (green/red) on the same row — Search jumped +15 while Billing dropped −7!</li>
                <li><strong>Slopegraph:</strong> Lets crossing green/red slopes pop out preattentively as upward vs. downward trends.</li>
                <li><strong>Bump Chart:</strong> Drops raw numbers completely so you can trace Search overtaking Billing for #2 across Q1–Q3.</li>
              </ol>
            </>
          ),
        },
        {
          id: 'comparison-worked-table',
          title: 'Worked Decision Example: Redesigning an 18-Team Sprint Velocity Chart',
          subtitle: 'Compare ink density, label readability, and distortion across three candidate idioms.',
          tag: 'Worked Example',
          takeaway: 'Switching a grouped vertical bar chart (18 teams × 2 sprints = 36 tilted bars) to a sorted dumbbell dot plot reduces eye fixations and eliminates legend lookups.',
          visual: (
            <div className="panel-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text)' }}>
                Worked Comparison: 18 Teams × 2 Releases (Q1 vs. Q2 Latency SLA Score, 70%–100%)
              </div>
              <table className="state-trace-table">
                <thead>
                  <tr>
                    <th>Candidate Idiom</th>
                    <th>Mark Count &amp; Layout</th>
                    <th>Baseline Validity</th>
                    <th>Verdict</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Grouped Vertical Bars</td>
                    <td>36 bars + 18 rotated 45° labels</td>
                    <td>Must start at 0% → 70–100% differences crushed</td>
                    <td style={{ color: 'var(--danger)', fontWeight: 700 }}>Reject</td>
                  </tr>
                  <tr>
                    <td>Slopegraph (18 lines)</td>
                    <td>18 crossing lines between 2 columns</td>
                    <td>Too many overlapping labels near 88–92%</td>
                    <td style={{ color: 'var(--warn)', fontWeight: 700 }}>Only if top-5 highlighted</td>
                  </tr>
                  <tr>
                    <td>Sorted Dumbbell Dot Plot</td>
                    <td>18 horizontal rows, Q1 dot → Q2 dot</td>
                    <td>Zoomed 65%–100% scale is 100% honest!</td>
                    <td style={{ color: 'var(--ok)', fontWeight: 700 }}>Optimal (Zero overlap)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ),
          terms: ['dumbbell plot', 'cardinality limit'],
          notes: (
            <>
              <p>
                Notice why <strong>cardinality</strong> (number of categories) governs the choice: a slopegraph shines
                with <strong>4–8 categories</strong>, whereas at <strong>18+ categories</strong> crossing lines tangle
                and labels collide — making a sorted dumbbell dot plot strictly superior.
              </p>
            </>
          ),
        },
        {
          id: 'comparison-check',
          title: 'Comparison Idiom Check',
          subtitle: 'Select the right idiom when baseline, rank, and cardinality constraints interact.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="Product leadership wants to track how the top 10 programming languages swapped popularity positions (#1 through #10) every year from 2016 to 2026 — caring strictly about overtaking order rather than raw survey percentages."
              prompt="Which idiom communicates rank changes across 10 years with the least clutter and zero false magnitude assumptions?"
              options={[
                { id: 'a', label: 'Bump chart (X = year, Y = Rank #1–#10, one colored curve per language)', detail: 'Tests direct rank-crossing encoding' },
                { id: 'b', label: '10-slice pie chart repeated 11 times', detail: 'Tests angle inaccuracy + tracking across time' },
                { id: 'c', label: '100% stacked bar chart across 11 years', detail: 'Tests unaligned middle segments' },
                { id: 'd', label: 'Radar / spider chart with 11 spokes', detail: 'Tests radial area distortion' },
              ]}
              correctId="a"
              explanation="A bump chart places Rank #1..#10 directly on aligned Y positions across years, turning every overtaking event into an unmistakable crossing curve while avoiding stacked-bar middle-segment distortion and repeated pie charts."
            />
          ),
          notes: (
            <>
              <p>
                Remember: bump charts intentionally hide <em>how big</em> the gap between #1 and #2 is (for example, #1
                might have 60% share while #2 has 8%). Whenever absolute gap size also matters, pair or replace with
                small-multiple line charts!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
