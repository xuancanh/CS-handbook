import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';
import { DpLaplaceCompositionLab } from './labs/DpLaplaceCompositionLab';

function SensitivityComparisonSvg() {
  return (
    <svg
      viewBox="0 0 820 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Why calibrating noise to local sensitivity leaks data versus calibrating to worst-case global sensitivity"
    >
      {/* Left: Local Sensitivity Trap */}
      <rect x="14" y="18" width="384" height="190" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="206" y="40" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        Trap: Calibrating Noise to Local Sensitivity LS(D)
      </text>
      <text x="206" y="64" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        D₁ = [0, 0, 0, 100, 100] → median = 0
      </text>
      <text x="206" y="82" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Changing 1 item leaves median=0 → LS(D₁) = 0 (adds 0 noise!)
      </text>
      <text x="206" y="110" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        D₂ = [0, 0, 100, 100, 100] → median = 100
      </text>
      <text x="206" y="128" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Changing 1 item flips median by 100 → LS(D₂) = 100 (huge noise!)
      </text>
      <rect x="30" y="146" width="352" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="206" y="166" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--danger)">
        The NOISE MAGNITUDE itself reveals whether D is D₁ or D₂!
      </text>
      <text x="206" y="182" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Never scale noise directly by unsmoothed LS(D)
      </text>

      {/* Right: Global Sensitivity */}
      <rect x="422" y="18" width="384" height="190" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="614" y="40" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        Safe: Global Sensitivity Δf = max |f(D) - f(D&apos;)|
      </text>
      <text x="614" y="68" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        COUNT query: Δ₁ = 1 (for ALL databases)
      </text>
      <text x="614" y="90" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        CLAMPED SUM in [0, U]: Δ₁ = U
      </text>
      <text x="614" y="112" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        CLAMPED MEDIAN in [0, 100]: Δ₁ = 100
      </text>
      <rect x="438" y="146" width="352" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="614" y="166" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        Noise scale depends ONLY on public bounds &amp; ε, NOT private rows
      </text>
      <text x="614" y="182" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        (Or use Smooth Sensitivity / Propose-Test-Release for medians)
      </text>
    </svg>
  );
}

export const mechanismsSensitivityCompositionTopic: Topic = {
  id: 'mechanisms-sensitivity-composition',
  number: '3.2',
  title: 'DP Mechanisms, Sensitivity & Privacy Composition',
  summary:
    'Calibrate Laplace, Gaussian, and Exponential mechanisms using global sensitivity, apply post-processing invariance, and manage budgets via composition and US Census 2020 zCDP.',
  status: 'ready',
  sections: [
    {
      id: 'sensitivity-laplace-gaussian-exp',
      number: '3.2.1',
      title: 'Sensitivity & Laplace, Gaussian, and Exponential Mechanisms',
      depth: 'mechanism',
      summary:
        'Global vs. local sensitivity, exact noise-scale formulas for numeric and discrete outputs, post-processing invariance, and OpenDP clamping.',
      terms: ['Global Sensitivity', 'Local Sensitivity', 'Laplace Mechanism', 'Gaussian Mechanism', 'Exponential Mechanism', 'Post-Processing'],
      slides: [
        {
          id: 'mechanisms-primer',
          title: 'How Much Noise Does a Query Need? Mechanism Primer',
          subtitle: 'Sensitivity and the three canonical building blocks of Differential Privacy',
          tag: 'Mechanism Primer',
          fragments: 2,
          takeaway:
            'Calibrate noise to worst-case Global Sensitivity (never data-dependent Local Sensitivity), and choose Laplace, Gaussian, or Exponential by output type.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner lab-banner--ok">
                <span style={{ fontSize: '0.86rem' }}>
                  <strong>Core Principle:</strong> Adding one person to a database changes a{' '}
                  <code>COUNT</code> by at most <strong>1</strong>, whereas adding one billionaire to an{' '}
                  unclamped <code>SUM(income)</code> could change the sum by <strong>$10B</strong>. Before
                  adding DP noise, we must bound how much 1 person can move the answer!
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Global vs. Local Sensitivity</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <strong>Global Sensitivity (Δf):</strong> Worst-case change{' '}
                      <span className="mono">max |f(D) − f(D&apos;)|</span> over <em>all possible</em>{' '}
                      neighboring datasets. <strong>Local Sensitivity (LS):</strong> Change around the{' '}
                      <em>actual</em> dataset <span className="mono">D</span> (unsafe to use directly!).
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Post-Processing Invariance</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Any deterministic or randomized function <span className="mono">g(M(D))</span> applied
                      to a DP output—rounding negative noisy counts to 0, sorting, plotting, or enforcing
                      tree consistency—<strong>cannot weaken</strong> the <span className="mono">(ε, δ)</span>{' '}
                      guarantee (zero extra budget!).
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="lab-grid-3">
                  <div className="panel-box">
                    <div className="panel-box-title">Laplace Mechanism</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Adds <span className="mono">Lap(0, Δ₁f / ε)</span> to numeric outputs. Achieves{' '}
                      <strong>pure ε-DP</strong> (<span className="mono">δ = 0</span>) using{' '}
                      <span className="mono">L₁</span> sensitivity.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Gaussian Mechanism</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Adds <span className="mono">N(0, σ²)</span> using <span className="mono">L₂</span>{' '}
                      sensitivity. Satisfies <strong>(ε, δ)-DP</strong> &amp; <strong>zCDP</strong>; far
                      better for high-dim vectors (e.g., ML gradients).
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Exponential Mechanism</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      For non-numeric choices (best category, auction price, median): samples candidate{' '}
                      <span className="mono">r</span> with probability{' '}
                      <span className="mono">∝ exp(ε · u(D,r) / (2Δu))</span>.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <strong>contribution clamping</strong> (clipping every value into{' '}
                <span className="mono">[L, U]</span>) is mandatory before computing any sum or mean:
                without public bounds <span className="mono">[L, U]</span>, an unbounded{' '}
                <code>SUM(salary)</code> has infinite Global Sensitivity (<span className="mono">Δ₁ = ∞</span>),
                so no finite noise could ever provide DP!
              </p>
              <p>
                Also remember <strong>Post-Processing Invariance</strong>: if a noisy DP count of rare
                events comes back as <code>-2.4</code>, clamping it to <code>0</code> for display costs
                zero privacy budget—provided you do not look back at the raw unperturbed data!
              </p>
            </>
          ),
        },
        {
          id: 'sensitivity-trap-svg',
          title: 'Why Local Sensitivity Leaks & Global Sensitivity Saves You',
          subtitle: 'Comparing data-dependent noise scaling vs. worst-case public bounds',
          tag: 'Visual Invariant',
          takeaway:
            'Noise scale must be determined by public schema bounds and epsilon—never by the private dataset itself.',
          visual: <SensitivityComparisonSvg />,
          notes: (
            <p>
              Look at the median example on the left: for <span className="mono">D₁ = [0,0,0,100,100]</span>,
              changing one person cannot move the median away from 0, so Local Sensitivity is 0. If you
              added <span className="mono">Lap(0, 0)</span> = zero noise, you would output exact{' '}
              <code>0</code> for <span className="mono">D₁</span> and noisy numbers around{' '}
              <code>100</code> for neighbor <span className="mono">D₂</span>—instantly telling an attacker
              whether the 3rd person held <code>0</code> or <code>100</code>! Always calibrate noise using{' '}
              <strong>Global Sensitivity</strong> (or smooth upper bounds like Nissim–Raskhodnikova–Smith
              Smooth Sensitivity).
            </p>
          ),
        },
        {
          id: 'mechanisms-worked-math',
          title: 'Worked Math: Laplace, Gaussian & Exponential Calculations',
          subtitle: 'Exact hand-computed noise scales and selection probabilities with every term defined',
          tag: 'Worked Math',
          takeaway:
            'Laplace scales linearly in Δ₁/ε; Gaussian scales with √(2 ln(1.25/δ))·Δ₂/ε; Exponential reweights discrete scores.',
          visual: (
            <div className="lab-grid-3">
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">1. Laplace (Count Query)</div>
                <MathFormula tex="b = \frac{\Delta_1 f}{\varepsilon}" display />
                <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  • <span className="mono">Δ₁f = 1</span> (1 person changes count by 1)
                  <br />• <span className="mono">ε = 0.5</span>
                  <br />• Scale: <span className="mono">b = 1 / 0.5 = 2.0</span>
                  <br />• StdDev: <span className="mono">σ = √2 · b ≈ 2.83</span>
                  <br />• 95% error bound: <span className="mono">b·ln(20) ≈ ±6.0</span>
                </p>
              </div>

              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">2. Gaussian (L2 Vector)</div>
                <MathFormula tex="\sigma = \frac{\Delta_2 f \sqrt{2\ln(1.25/\delta)}}{\varepsilon}" display />
                <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  • <span className="mono">Δ₂f = 1</span> (unit L2 norm clip)
                  <br />• <span className="mono">ε = 1.0, δ = 10⁻⁵</span>
                  <br />• <span className="mono">√(2·ln(125,000)) ≈ 4.85</span>
                  <br />• Result: <strong className="mono">σ ≈ 4.85</strong>
                  <br />• Better than Laplace for <span className="mono">d</span>-dim vectors because L2
                  grows as <span className="mono">√d</span>, not <span className="mono">d</span>!
                </p>
              </div>

              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">3. Exponential (Top City)</div>
                <MathFormula tex="\Pr[r] \propto \exp\!\left(\frac{\varepsilon \cdot u(D,r)}{2\,\Delta u}\right)" display />
                <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  • Utility <span className="mono">u(D,r)</span> = votes for city{' '}
                  <span className="mono">r</span> (<span className="mono">Δu = 1</span>),{' '}
                  <span className="mono">ε = 1.0</span>
                  <br />• Votes: NYC=10, LA=6
                  <br />• Weights: <span className="mono">e^5 ≈ 148.4</span> vs <span className="mono">e^3 ≈ 20.1</span>
                  <br />• <span className="mono">P(NYC) = 148.4 / 168.5 ≈ 88.1%</span>
                </p>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why Gaussian beats Laplace on multi-dimensional histograms or gradients: if you
                release a <span className="mono">d = 100</span>-element vector where one user affects every
                coordinate by at most 1, its <span className="mono">L₁</span> sensitivity is{' '}
                <span className="mono">100</span> while its <span className="mono">L₂</span> sensitivity is
                only <span className="mono">√100 = 10</span>—giving 10× smaller per-coordinate scaling!
              </p>
              <p>
                And notice the factor of <span className="mono">2</span> in the Exponential Mechanism
                denominator (<span className="mono">2Δu</span>): that factor covers both the numerator shift
                and the normalizing partition-function denominator across <span className="mono">D</span>{' '}
                and <span className="mono">D&apos;</span>.
              </p>
            </>
          ),
        },
        {
          id: 'mechanisms-postproc-check',
          title: 'Retrieval Check: Post-Processing & Sensitivity Clamping',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check Question',
          visual: (
            <CheckQuestion
              prompt="You publish a noisy histogram of daily clinic visits using pure epsilon=0.5 Laplace noise (b=2). One rare zip code returns a noisy count of -3.2. Your downstream dashboard clamps negative noisy counts to 0 and computes percentages summing to 100%. What happens to the epsilon=0.5 privacy guarantee?"
              scenario="Raw DP histogram output: [-3.2, 18.4, 44.1] (published with epsilon=0.5) → Post-processed to [0, 18.4, 44.1]"
              options={[
                {
                  id: 'a',
                  label: 'It breaks DP completely because clamping creates a discontinuity at 0',
                  detail: 'Post-processing invariance applies to any measurable function, continuous or not.',
                },
                {
                  id: 'b',
                  label: 'It stays strictly epsilon = 0.5 by Post-Processing Invariance, consuming zero extra privacy budget',
                  detail: 'Any transformation using only the DP output (never touching raw private rows) preserves exact (epsilon, delta)-DP.',
                },
                {
                  id: 'c',
                  label: 'Privacy budget doubles to epsilon = 1.0 because two operations occurred',
                  detail: 'Composition only charges when re-querying the private database, not when transforming noisy outputs.',
                },
                {
                  id: 'd',
                  label: 'It degrades to approximate (0.5, 0.05)-DP',
                  detail: 'Clamping pure-DP output remains pure DP.',
                },
              ]}
              correctId="b"
              explanation="By the Post-Processing Theorem, if M is (epsilon, delta)-DP and g is any deterministic or randomized function taking ONLY M(D) as input (without consulting the raw database D), then g(M(D)) is still strictly (epsilon, delta)-DP."
            />
          ),
          notes: (
            <p>
              Caveat to watch in production: post-processing holds ONLY when{' '}
              <code>g</code> does not peek back at raw private data! If you re-normalize percentages using
              the <em>true</em> exact total <span className="mono">N</span> instead of the noisy total, you
              leak <span className="mono">N</span>.
            </p>
          ),
        },
        {
          id: 'opendp-clamping-walkthrough',
          title: 'Code Walkthrough: Safe Bounded Sum & Post-Processing (OpenDP Style)',
          subtitle: 'Why clamping bounds must be public constants, never private min/max',
          tag: 'Code Walkthrough',
          takeaway:
            'Always specify clamping bounds [low, high] from domain knowledge—computing min/max from private data leaks outliers.',
          visual: (
            <CodeWalkthrough
              title="Bounded Sum + Laplace + Post-Processing (Python)"
              filename="dp_bounded_sum.py"
              language="python"
              code={`import math, secrets

def dp_bounded_sum(values, low=0.0, high=500.0, epsilon=0.5):
    # 1. Clamp every user contribution to PUBLIC bounds [low, high]
    clamped = [min(max(v, low), high) for v in values]

    # 2. Global L1 sensitivity depends ONLY on public bounds
    sensitivity = high - low

    # 3. Calibrate Laplace scale b = Delta_1 / epsilon
    scale = sensitivity / epsilon
    u = (secrets.randbelow(10**9) + 1) / (10**9 + 1) - 0.5
    noise = -scale * math.copysign(1.0, u) * math.log(1.0 - 2.0 * abs(u))

    # 4. Post-processing clamp costs 0 extra privacy budget
    return max(0.0, sum(clamped) + noise)`}
              steps={[
                {
                  title: 'Enforce Public Domain Clamping Bounds',
                  lines: [4, 5],
                  tag: 'Sensitivity Bound',
                  explanation:
                    'Never use min(values) or max(values) as bounds—a single billionaire in values would shift the bounds! Public domain caps [0, 500] bound each user.',
                },
                {
                  title: 'Compute Global L1 Sensitivity',
                  lines: [7, 8],
                  tag: 'Delta_1',
                  explanation:
                    'When values are in [0, 500], adding or removing 1 row changes the sum by at most 500 (or (high - low)/2 for centered bounded DP).',
                },
                {
                  title: 'Draw Cryptographic Noise & Post-Process',
                  lines: [10, 11, 12, 13, 15, 16],
                  tag: 'Laplace + Clamp',
                  explanation:
                    'Uses CSPRNG (secrets) rather than predictable MT19937, then clamps negative noisy sums to 0.0 via post-processing invariance (note: Chapter 4 covers IEEE-754 floating-point fixes!).',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Look ahead to Chapter 4: even with <code>secrets</code>, naive IEEE-754 floating-point
              sampling can leak via least-significant bits (Mironov 2012)—which production libraries like{' '}
              <code>OpenDP</code> eliminate using exact integer/discrete Laplace &amp; Gaussian samplers.
            </p>
          ),
        },
      ],
    },
    {
      id: 'composition-opendp-census',
      number: '3.2.2',
      title: 'Composition, Moments Accountant (OpenDP) & US Census 2020',
      depth: 'internals',
      summary:
        'Sequential, Parallel, Advanced, and Moments/zCDP composition math plus how the US Census 2020 allocated its privacy budget hierarchically.',
      terms: ['Sequential Composition', 'Parallel Composition', 'Advanced Composition', 'Moments Accountant', 'US Census 2020 DAS'],
      slides: [
        {
          id: 'composition-primer',
          title: 'Why 1,000 Queries Drain a Naive Budget: Composition Primer',
          subtitle: 'Tracking cumulative privacy loss across repeated queries and disjoint partitions',
          tag: 'Internals Primer',
          fragments: 2,
          takeaway:
            'Queries on overlapping rows accumulate privacy loss; queries on disjoint user partitions share the maximum budget instead of summing.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner lab-banner--warn">
                <span style={{ fontSize: '0.86rem' }}>
                  <strong>The Repeated-Query Problem:</strong> Asking the exact same{' '}
                  <span className="mono">ε = 0.5</span> query 100 times on the same dataset lets an
                  analyst average out the noise (<span className="mono">σ / √100</span>), shrinking
                  protection! A privacy accountant tracks cumulative loss across every query.
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Sequential vs. Parallel Composition</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <strong>Sequential:</strong> Running <span className="mono">k</span> queries on
                      overlapping rows sums losses (<span className="mono">ε_total ≤ Σ εᵢ</span> under
                      Basic Composition).
                      <br />
                      <strong>Parallel:</strong> Splitting users into <em>disjoint</em> partitions (e.g.,
                      <code>GROUP BY state</code> where each person lives in 1 state) charges only{' '}
                      <strong className="mono">maxᵢ εᵢ</strong>!
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Advanced &amp; Moments Accountant (OpenDP)</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Because independent noise terms cancel randomly half the time,{' '}
                      <strong>Advanced Composition</strong> (Dwork–Rothblum–Vadhan 2010) and{' '}
                      <strong>Moments Accountant / RDP / zCDP</strong> (Abadi et al. 2016; OpenDP{' '}
                      <code>Odometer</code>) scale total <span className="mono">ε</span> as{' '}
                      <span className="mono">O(√k · ε₀)</span> instead of <span className="mono">k · ε₀</span>!
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Production Landmark: US Census 2020 TopDown Algorithm</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    The 2020 US Decennial Census switched from swapping to <strong>zCDP</strong> across a
                    6-level geographic hierarchy (Nation → State → County → Tract → Block Group → Block),
                    spending a fixed public total budget (<span className="mono">ρ = 2.63</span> across
                    P.L. 94-171 redistricting tables, corresponding to{' '}
                    <span className="mono">ε ≈ 17.14</span> at <span className="mono">δ = 10⁻¹⁰</span> for
                    person tables + <span className="mono">ε ≈ 2.47</span> for housing units) and forcing
                    hierarchical counts to sum consistently via post-processing optimization!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Parallel Composition</strong> is one of the highest-leverage tricks in privacy
                engineering: computing a 50-state histogram of counts costs only <span className="mono">ε</span>{' '}
                total (not <span className="mono">50ε</span>!) whenever each person belongs to at most one
                state. However, if one user can appear in 5 states (multi-row events), parallel composition
                breaks unless you clamp each user to <span className="mono">L₀</span> partitions!
              </p>
              <p>
                In <strong>OpenDP</strong>, privacy accountants are first-class combinators called{' '}
                <code>Measurement</code>s and <code>Odometer</code>s: they compose sequential, parallel, and
                zCDP/RDP steps statically or adaptively and refuse execution once the allocated{' '}
                <span className="mono">(ε, δ)</span> odometer hits zero.
              </p>
            </>
          ),
        },
        {
          id: 'composition-scaling-chart',
          title: 'Comparing Composition Bounds at k = 100 Queries (ε₀ = 0.1)',
          subtitle: 'Basic vs. Advanced vs. zCDP / Moments Accountant at delta = 10^-5',
          tag: 'Scaling Chart',
          takeaway:
            'At k=100 queries, zCDP / Moments Accountant yields ~3x tighter epsilon than Basic Composition.',
          visual: (
            <MetricChart
              title="Total Composed ε after k = 100 Queries (Per-Query ε₀ = 0.10, δ = 10⁻⁵)"
              defaultScale="linear"
              items={[
                {
                  label: 'Basic Sequential Composition (k · ε₀)',
                  sublabel: 'Pure DP (δ = 0): 100 × 0.10 = 10.00',
                  value: 10.0,
                  displayValue: 'ε = 10.00',
                  tone: 'danger',
                },
                {
                  label: 'Advanced Composition (DRV 2010)',
                  sublabel: '√(2k ln(1/δ))·ε₀ + k·ε₀·(e^ε₀ - 1)',
                  value: 5.85,
                  displayValue: 'ε = 5.85',
                  tone: 'warn',
                },
                {
                  label: 'zCDP / Moments Accountant (ρ = k·ε₀²/2 = 0.50)',
                  sublabel: 'ρ + 2√(ρ ln(1/δ)) for pure-DP sub-Gaussian bound',
                  value: 5.30,
                  displayValue: 'ε = 5.30',
                  tone: 'ok',
                },
                {
                  label: 'Parallel Composition (100 Disjoint Buckets)',
                  sublabel: 'Each user appears in at most 1 bucket → max(εᵢ)',
                  value: 0.10,
                  displayValue: 'ε = 0.10 (100× better!)',
                  tone: 'accent',
                },
              ]}
              footnote="Note: If each query uses Gaussian noise calibrated for ε₀=0.1 at δ=10⁻⁵ directly, ρ₀ is much smaller (~0.00043) and zCDP total ε drops to ~0.71!"
            />
          ),
          notes: (
            <p>
              Compare the bottom two bars carefully: whenever you can partition users cleanly into disjoint
              slices (Parallel Composition), privacy cost stays constant at <span className="mono">0.10</span>.
              When queries overlap on the same users (Sequential Composition), switching from Basic to
              Moments/zCDP accounting recovers massive headroom.
            </p>
          ),
        },
        {
          id: 'composition-derivation',
          title: 'Formal Composition Laws & US Census 2020 Budget Tree',
          subtitle: 'Step-by-step formulas with every symbol defined inline',
          tag: 'Formal Theory',
          takeaway:
            'Advanced and zCDP compositions trade a tiny delta tail for O(sqrt(k)) privacy growth instead of O(k).',
          visual: (
            <Derivation
              title="Basic, Advanced, and zCDP Composition Bounds"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Basic Sequential Composition (Pure DP)',
                  tex: '\\varepsilon_{\\text{basic}} = \\sum_{i=1}^{k} \\varepsilon_i, \\quad \\delta_{\\text{basic}} = \\sum_{i=1}^{k} \\delta_i',
                  note: 'k is the number of adaptive queries on overlapping users; eps_i and delta_i are each query budgets. Always valid, zero assumptions beyond DP.',
                },
                {
                  label: 'Parallel Composition (Disjoint User Partitions)',
                  tex: '\\varepsilon_{\\text{parallel}} = \\max_{i \\in [m]} \\varepsilon_i',
                  note: 'Valid iff datasets D_1..D_m partition the user population disjointly (each individual contributes to at most 1 partition).',
                },
                {
                  label: 'Advanced Composition (Dwork–Rothblum–Vadhan)',
                  tex: '\\varepsilon_{\\text{adv}} = \\sqrt{2k\\ln(1/\\delta\')}\\,\\varepsilon_0 + k\\,\\varepsilon_0(e^{\\varepsilon_0}-1), \\quad \\delta_{\\text{total}} = k\\delta_0 + \\delta\'',
                  note: 'Each step uses (eps_0, delta_0)-DP; delta\' > 0 is an extra composition tail tolerance that yields sqrt(k) scaling when eps_0 is small.',
                },
                {
                  label: 'zCDP Additivity (US Census 2020 & OpenDP)',
                  tex: '\\rho_{\\text{total}} = \\sum_{i=1}^{k} \\rho_i \\implies \\varepsilon(\\delta) = \\rho_{\\text{total}} + 2\\sqrt{\\rho_{\\text{total}}\\ln(1/\\delta)}',
                  note: 'In US Census 2020 DAS, total rho = 2.63 (person redistricting) was split across 6 geographic levels; TopDown post-processing then enforced non-negativity and parent=sum(children) invariants.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice why the US Census 2020 allocated more of its <span className="mono">ρ = 2.63</span>{' '}
                budget to State and County levels than to individual tiny Census Blocks: at the State
                level, populations are large so noisy counts have tiny relative error, whereas tiny
                20-person blocks need parent constraints in the <code>TopDown</code> optimization pass to
                stay accurate.
              </p>
              <Callout kind="production" title="Privacy Budgeting Is a Policy Choice, Not Just Math">
                Even with exact zCDP accounting, choosing <span className="mono">ε = 0.5</span> vs.{' '}
                <span className="mono">ε = 17</span> is an institutional value judgment balancing
                statistical accuracy for redistricting/funding against worst-case individual disclosure
                risk.
              </Callout>
            </>
          ),
        },
        {
          id: 'dp-lab-slide',
          title: 'Interactive Lab: Laplace/Gaussian Noise & Composition Accountant',
          subtitle: 'Tune epsilon, query count k, sensitivity, and delta to watch curves and budgets react',
          tag: 'Interactive Lab',
          takeaway:
            'Observe how Basic, Advanced, and zCDP accountants diverge as k grows—and draw live Monte Carlo samples.',
          visual: <DpLaplaceCompositionLab />,
          notes: (
            <p>
              Try setting <strong>Mechanism = Gaussian</strong>, <strong>ε₀ = 0.25</strong>, and{' '}
              <strong>Sequential Queries k = 80</strong>. Notice how Basic Composition screams past the
              budget cap (<span className="mono">20.00</span>), while <strong>zCDP / Moments Accountant</strong>{' '}
              keeps total <span className="mono">ε</span> tightly controlled! Click{' '}
              <strong>Run 500 Trials</strong> to verify how empirical MAE responds to{' '}
              <span className="mono">ε₀</span> and <span className="mono">Δf</span>.
            </p>
          ),
        },
        {
          id: 'dp-composition-check',
          title: 'Retrieval Check: Parallel vs. Sequential Composition',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check Question',
          visual: (
            <CheckQuestion
              prompt="An OpenDP pipeline splits 1,000,000 users by their single home country (50 disjoint countries), computes an epsilon=0.4 Laplace count per country, and then sums the 50 noisy counts in post-processing to report a global total. What is the exact cumulative privacy loss epsilon_total?"
              scenario="Partition: 50 disjoint countries (1 country/user) | Per-country query: epsilon = 0.4 Laplace | Post-processing: sum noisy counts"
              options={[
                {
                  id: 'a',
                  label: 'epsilon_total = 20.0 (50 * 0.4)',
                  detail: 'Summing across disjoint partitions forgets Parallel Composition.',
                },
                {
                  id: 'b',
                  label: 'epsilon_total = 20.4 (50 * 0.4 + 0.4 for global sum)',
                  detail: 'Both overcounts disjoint partitions and wrongly charges post-processing.',
                },
                {
                  id: 'c',
                  label: 'epsilon_total = 0.8 (0.4 for countries + 0.4 for post-processing sum)',
                  detail: 'Post-processing noisy outputs costs 0 extra epsilon.',
                },
                {
                  id: 'd',
                  label: 'epsilon_total = 0.4 (Parallel Composition across disjoint partitions + free Post-Processing)',
                  detail: 'Each user affects at most 1 country bucket (max = 0.4), and summing noisy counts is free post-processing.',
                },
              ]}
              correctId="d"
              explanation="Because each user belongs to at most 1 country, Parallel Composition guarantees the entire 50-country histogram costs max(0.4) = 0.4. Then summing the already-noisy country counts without touching raw data is Post-Processing, which costs 0 extra epsilon—total privacy loss remains 0.4!"
            />
          ),
          notes: (
            <p>
              Warning: if one user could hold <em>multiple</em> nationalities in the table (e.g., up to 3
              countries per user), Parallel Composition would NO LONGER yield 0.4—it would multiply by 3
              (<span className="mono">3 × 0.4 = 1.2</span>) via bounded contribution sensitivity!
            </p>
          ),
        },
      ],
    },
  ],
};
