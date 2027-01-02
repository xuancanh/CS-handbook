import type { Topic } from '@/types/content';
import { CheckQuestion, Fragment } from '@/primitives';
import { HistogramBandwidthHopsLab } from './labs/HistogramBandwidthHopsLab';

function UncertaintyIdiomsSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of three uncertainty idioms: Bar with 95 percent error whisker causing within-the-bar bias, 20-dot Quantile Dotplot showing 5 percent probability per dot, and Fan Chart showing nested 50, 80, and 95 percent forecast intervals"
    >
      {/* 1. Error bar trap */}
      <rect x="10" y="10" width="256" height="200" rx="9" fill="var(--bg-subtle)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="138" y="30" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        1. Bar + Error Whisker Trap
      </text>
      <rect x="34" y="96" width="128" height="32" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" />
      <line x1="118" y1="112" x2="212" y2="112" stroke="var(--text)" strokeWidth="2.4" />
      <line x1="118" y1="103" x2="118" y2="121" stroke="var(--text)" strokeWidth="2" />
      <line x1="212" y1="103" x2="212" y2="121" stroke="var(--text)" strokeWidth="2" />
      <circle cx="162" cy="112" r="4.5" fill="var(--accent)" />
      <text x="138" y="158" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        “Within-the-bar bias”: solid fill tricks
      </text>
      <text x="138" y="173" textAnchor="middle" fontSize="8.6" fill="var(--danger)">
        readers into assuming values ≤ mean!
      </text>

      {/* 2. Quantile Dotplot */}
      <rect x="282" y="10" width="256" height="200" rx="9" fill="var(--bg-subtle)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="410" y="30" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        2. Quantile Dotplot (20 Dots = 5% ea)
      </text>
      <line x1="304" y1="150" x2="516" y2="150" stroke="var(--border-strong)" />
      <line x1="454" y1="45" x2="454" y2="150" stroke="var(--danger)" strokeWidth="1.6" strokeDasharray="4 3" />
      <text x="454" y="42" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--danger)">SLA 65ms</text>
      {[
        [324, 140], [344, 140], [364, 140], [364, 125], [384, 140], [384, 125], [384, 110],
        [404, 140], [404, 125], [404, 110], [404, 95], [424, 140], [424, 125], [424, 110],
        [444, 140], [444, 125], [464, 140], [464, 125], [484, 140], [500, 140],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="5.4" fill={x > 454 ? 'var(--danger)' : 'var(--ok)'} />
      ))}
      <text x="410" y="173" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        4 of 20 dots &gt; 65ms → 20% breach risk!
      </text>

      {/* 3. Fan Chart */}
      <rect x="554" y="10" width="256" height="200" rx="9" fill="var(--bg-subtle)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="682" y="30" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">
        3. Fan Chart (50% / 80% / 95%)
      </text>
      <line x1="572" y1="158" x2="790" y2="158" stroke="var(--border-strong)" />
      {/* 95% */}
      <polygon points="650,115 784,52 784,154" fill="var(--purple)" fillOpacity="0.14" />
      {/* 80% */}
      <polygon points="650,115 784,72 784,136" fill="var(--purple)" fillOpacity="0.28" />
      {/* 50% */}
      <polygon points="650,115 784,88 784,120" fill="var(--purple)" fillOpacity="0.48" />
      {/* Historical + median */}
      <polyline points="576,126 610,119 650,115 784,104" fill="none" stroke="var(--purple)" strokeWidth="2.4" />
      <text x="682" y="178" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Widening cone conveys growing horizon variance
      </text>
    </svg>
  );
}

export const uncertaintyIdiomsTopic: Topic = {
  id: 'uncertainty-idioms',
  number: '3.3',
  title: 'Visualizing Uncertainty: Error Bars, Quantile Dotplots, HOPs & Fan Charts',
  summary:
    'Replace misleading static error bars with frequency-framed Quantile Dotplots, Hypothetical Outcome Plots (HOPs), and nested-interval Fan Charts.',
  status: 'ready',
  sections: [
    {
      id: 'quantile-dotplots-hops-fans',
      number: '3.3.1',
      title: 'Error Bars vs. Quantile Dotplots, HOPs & Fan Charts',
      depth: 'mechanism',
      summary:
        'Understand why readers misread static 95% confidence bars, how counting discrete dots improves probability intuition, and when animated HOPs or fan charts excel.',
      terms: ['within-the-bar bias', 'deterministic construal error', 'quantile dotplot', 'HOPs', 'fan chart'],
      slides: [
        {
          id: 'uncertainty-vocab-primer',
          title: 'Why Static Error Bars Trick Even Trained Engineers',
          subtitle: 'Human brains turn continuous confidence intervals into binary "inside vs. outside" cliffs.',
          tag: 'Uncertainty Cognition',
          fragments: 1,
          takeaway: 'Static bar+whisker charts induce within-the-bar bias and deterministic construal error; discrete frequency representations (Quantile Dotplots & HOPs) make tail risks intuitive.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div
                className="panel-box"
                style={{
                  borderLeft: '3px solid var(--danger)',
                  padding: '0.55rem 0.78rem',
                  fontSize: '0.82rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--danger)' }}>The Canary Deploy Regret:</strong> A deploy dashboard shows
                predicted latency as a bar ending at <code>52 ms</code> with a <code>±23 ms</code> 95% CI whisker.
                Because the solid bar stops well short of the <code>65 ms</code> SLA line, stakeholders approve the
                rollout thinking “only the whisker tip touches 65 ms.” In reality, there is a <strong>14% chance</strong>{' '}
                (1 in 7 deploys!) of breaching SLA!
              </div>
              <div className="lab-grid-2">
                <Fragment index={0} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Error-Bar Cognitive Traps
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li><strong>Within-the-Bar Bias (Newman &amp; Scholl):</strong> Solid bar area draws visual weight inside <code>[0, mean]</code>, making values inside the bar seem far more probable than symmetric values just above the mean!</li>
                      <li><strong>Deterministic Construal Error:</strong> Readers treat CI boundaries as hard cliffs (“100% inside, 0% outside”) or confuse SE vs. SD vs. 95% CI.</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Modern Frequency &amp; Interval Idioms
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li><strong>Quantile Dotplot (Kay et al., CHI 2016):</strong> Draws 20 (or 50/100) equal-probability dots at quantile midpoints <code>(i−0.5)/k</code> — turning probability calculus into simple dot counting!</li>
                      <li><strong>Hypothetical Outcome Plots (HOPs, Hullman 2015):</strong> Animates or steps individual random draws from the distribution, letting viewers experience variance and joint correlations over time.</li>
                      <li><strong>Fan Chart:</strong> Nested translucent bands (50%, 80%, 95%) around a median forecast line for time-series horizons.</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          terms: ['within-the-bar bias', 'quantile dotplot', 'HOPs', 'fan chart'],
          notes: (
            <>
              <p>
                Decades of cognitive psychology (Gigerenzer &amp; Hoffrage) show that humans reason far more accurately with{' '}
                <strong>natural frequencies</strong> (“3 out of 20 draws exceed 65 ms”) than with abstract decimal
                probabilities (“p = 0.149 under a Normal distribution”) or whisker endpoints.
              </p>
              <p>
                Always label error intervals explicitly (<code>±1 SD</code> vs. <code>±1 SE</code> vs.{' '}
                <code>95% CI</code>) — and wherever decisions hinge on threshold risk, upgrade from bars + whiskers to{' '}
                <strong>gradient/violin intervals</strong>, <strong>Quantile Dotplots</strong>, or <strong>HOPs</strong>!
              </p>
            </>
          ),
        },
        {
          id: 'uncertainty-diagram-comparison',
          title: 'Visualizing Bar+Whisker Bias vs. Quantile Dotplots & Fan Charts',
          subtitle: 'Compare static error bars against frequency dotplots and nested forecast fans.',
          tag: 'Visual Design',
          takeaway: 'Replacing a solid bar with 20 quantile dots lets readers visually count tail risk P(X > threshold) in under 2 seconds.',
          visual: <UncertaintyIdiomsSvg />,
          terms: ['frequency framing', 'nested prediction intervals'],
          notes: (
            <>
              <p>
                Look at the middle panel: because 20 dots represent <code>5%</code> probability each, seeing{' '}
                <strong>4 red dots</strong> to the right of the <code>65 ms</code> SLA threshold immediately communicates{' '}
                <code>4 × 5% = 20%</code> risk. Meanwhile, the right-hand <strong>Fan Chart</strong> fades outward across
                50% (darkest core), 80%, and 95% bands so there is no single hard cliff!
              </p>
            </>
          ),
        },
        {
          id: 'lab-3-hist-hops',
          title: 'Interactive Lab: Bin Width, KDE Bandwidth & Live HOPs',
          subtitle: 'Explore Tab 1 (Freedman–Diaconis vs. Sturges) and Tab 2 (Error Bar vs. Quantile Dotplot vs. HOPs).',
          tag: 'Hands-On Lab',
          visual: <HistogramBandwidthHopsLab />,
          terms: ['Freedman-Diaconis', 'Quantile Dotplot', 'HOPs'],
          notes: (
            <>
              <p>
                Switch to the <strong>Uncertainty &amp; HOPs</strong> tab in Lab 3 and compare all three views of the exact
                same forecast <code>N(52, 12²)</code> against the <code>65 ms</code> SLA line. Press{' '}
                <strong>Play HOPs</strong> (or <strong>Next Outcome</strong> if reduced-motion is enabled) to watch how
                frequent draws land past <code>65 ms</code> — an intuition a static bar chart completely suppresses.
              </p>
            </>
          ),
        },
        {
          id: 'uncertainty-check',
          title: 'Uncertainty Visualization Check',
          subtitle: 'Diagnose error-bar misconceptions and choose frequency-framed idioms.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="A release dashboard displays predicted p95 latency as a solid bar up to 48 ms with a 95% prediction whisker extending from 24 ms to 72 ms (SLA budget = 60 ms)."
              prompt="Why did empirical CHI/IEEE VIS studies find Quantile Dotplots and HOPs outperform this bar+whisker chart for go/no-go threshold decisions?"
              options={[
                { id: 'a', label: 'Error bars cannot be drawn accurately in SVG without WebGL shaders', detail: 'Tests rendering vs cognition' },
                { id: 'b', label: 'Quantile dotplots force every distribution to become Gaussian', detail: 'Tests non-parametric vs Gaussian' },
                { id: 'c', label: 'Solid bars cause within-the-bar bias and binary inside/outside construal errors, whereas discrete quantile dots and HOPs turn tail probability into intuitive frequency counting', detail: 'Tests cognitive uncertainty framing' },
                { id: 'd', label: 'HOPs eliminate all random sampling noise by plotting only the median', detail: 'Tests HOPs definition' },
              ]}
              correctId="c"
              explanation="Bar+whisker plots trigger within-the-bar bias (treating values inside the solid bar as categorically safer) and deterministic cliff readings. Quantile Dotplots (each dot = 5% or 1% frequency) and HOPs (discrete simulated draws) preserve the actual probability density across the SLA threshold."
            />
          ),
          notes: (
            <>
              <p>
                Remember one extra superpower of <strong>HOPs</strong>: when two variables are correlated (like CPU and
                memory trajectories over 24 hours), static fan charts lose joint temporal shape (individual paths can
                cross wildly inside a smooth envelope!). Animated HOPs draw entire coherent trajectories one realization at
                a time!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
