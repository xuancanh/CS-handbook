import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';

function MarkovIndicatorSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Geometric proof of Markov's Inequality showing the indicator step function a times 1_{X >= a} lying strictly beneath X for all non-negative outcomes X >= 0"
    >
      {/* Left Card: Indicator Sandwich */}
      <rect x="14" y="10" width="404" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.6" fontWeight="700" fill="var(--accent)">
        A. Proof by Indicator Step Function (Requires X ≥ 0)
      </text>
      <text x="30" y="49" fontSize="9.8" fill="var(--text-muted)">
        Because X ≥ 0, the step a · 1&#123;X ≥ a&#125; never exceeds X anywhere
      </text>

      {/* Axes */}
      <line x1="48" y1="168" x2="394" y2="168" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="48" y1="68" x2="48" y2="168" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="392" y="182" textAnchor="end" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        outcome X ≥ 0
      </text>

      {/* Line y = X */}
      <line x1="48" y1="168" x2="354" y2="74" stroke="var(--text)" strokeWidth="2.2" />
      <text x="336" y="70" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        y = X
      </text>

      {/* Threshold a */}
      <line x1="210" y1="74" x2="210" y2="168" stroke="var(--warn)" strokeDasharray="4 3" strokeWidth="1.4" />
      <text x="210" y="182" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        a
      </text>

      {/* Step function a * 1_{X >= a} */}
      <path
        d="M 48 166 L 210 166 L 210 118 L 354 118"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.6"
      />
      <rect x="210" y="118" width="144" height="48" fill="var(--accent-soft)" fillOpacity="0.45" />
      <text x="282" y="146" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        a · 1&#123;X ≥ a&#125;
      </text>

      <rect x="52" y="80" width="152" height="36" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="128" y="96" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--ok)">
        a · 1&#123;X ≥ a&#125; ≤ X
      </text>
      <text x="128" y="110" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        E[·] → a·P(X≥a) ≤ E[X]
      </text>

      {/* Right Card: Seesaw / Mass Budget Intuition */}
      <rect x="434" y="10" width="372" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="450" y="32" fontSize="11.6" fontWeight="700" fill="var(--warn)">
        B. Why Markov Only Gives Slow 1/k Decay
      </text>
      <text x="450" y="49" fontSize="9.8" fill="var(--text-muted)">
        Mean μ = 10 allows adversarial two-point distributions
      </text>

      {/* Extreme two-point bar diagram */}
      <rect x="454" y="68" width="332" height="84" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <rect x="470" y="80" width="140" height="28" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="540" y="98" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        P(X = 0) = 0.80
      </text>

      <rect x="626" y="80" width="144" height="28" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="698" y="98" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        P(X = 50) = 0.20
      </text>

      <text x="620" y="128" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        E[X] = 0.80(0) + 0.20(50) = 10 = μ
      </text>
      <text x="620" y="143" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Markov P(X ≥ 50) ≤ 10/50 = 0.20 IS ACTUALLY TIGHT here!
      </text>

      <rect x="454" y="162" width="332" height="32" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="620" y="182" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--warn)">
        Without variance or independence, 1/k cannot be improved
      </text>
    </svg>
  );
}

function MgfTiltSvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Moment Generating Function exponential tilting multiplies X by exp(tX) with tunable parameter t > 0 so extreme right-tail outliers dominate the expectation"
    >
      {/* Left: Exponential Magnification */}
      <rect x="14" y="10" width="396" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="11.6" fontWeight="700" fill="var(--accent)">
        A. Exponential Tilting: Mapping X ↦ e^(tX) (t &gt; 0)
      </text>
      <text x="30" y="49" fontSize="9.6" fill="var(--text-muted)">
        Higher t amplifies tail violations exponentially while keeping X ≥ 0
      </text>

      <line x1="46" y1="162" x2="386" y2="162" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="46" y1="68" x2="46" y2="162" stroke="var(--border-strong)" strokeWidth="1.4" />

      {/* Linear X curve (Markov) */}
      <path d="M 46 156 L 372 126" fill="none" stroke="var(--text-muted)" strokeWidth="1.8" strokeDasharray="4 3" />
      <text x="336" y="120" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        X (Markov)
      </text>

      {/* Quadratic X^2 curve (Chebyshev) */}
      <path d="M 46 160 Q 210 154 372 98" fill="none" stroke="var(--warn)" strokeWidth="2" />
      <text x="322" y="96" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        (X-μ)² (Chebyshev)
      </text>

      {/* Exponential exp(tX) curve (Chernoff) */}
      <path d="M 46 160 C 160 158, 260 144, 344 68" fill="none" stroke="var(--accent)" strokeWidth="2.8" />
      <text x="272" y="80" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        e^(tX) (Chernoff)
      </text>

      {/* Threshold a */}
      <line x1="256" y1="68" x2="256" y2="162" stroke="var(--teal)" strokeDasharray="3 3" strokeWidth="1.4" />
      <text x="256" y="176" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        a
      </text>
      <text x="216" y="196" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        e^(ta) grows far faster than a or a²
      </text>

      {/* Right: Independent Sum Factorization */}
      <rect x="426" y="10" width="380" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="442" y="32" fontSize="11.6" fontWeight="700" fill="var(--teal)">
        B. Why e^(tS_n) Beats Higher Moments: Factorization!
      </text>
      <text x="442" y="49" fontSize="9.6" fill="var(--text-muted)">
        Convolving n distributions turns into simple scalar multiplication
      </text>

      <rect x="444" y="66" width="344" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="616" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        S_n = X₁ + X₂ + … + X_n  (independent)
      </text>
      <text x="616" y="100" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        E[S_n^k] has n^k cross terms — messy for k ≥ 4!
      </text>

      <rect x="444" y="122" width="344" height="42" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="616" y="140" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        M_S(t) = E[∏ e^(tX_i)] = ∏ E[e^(tX_i)]
      </text>
      <text x="616" y="155" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Independence factors E[∏] into product of 1D MGFs!
      </text>

      <text x="616" y="189" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--accent)">
        Then optimize t &gt; 0 to minimize e^(-ta) · ∏ M_i(t)
      </text>
    </svg>
  );
}

export const markovChebyshevAndMgfTopic: Topic = {
  id: 'probstat-03-markov-chebyshev-mgf',
  number: '4.1',
  title: 'From Markov & Chebyshev to Moment Generating Functions',
  summary:
    'Derive tail guarantees step by step as we supply richer distributional knowledge: Markov’s Inequality (mean only), Chebyshev’s Inequality & the Weak Law of Large Numbers (mean + variance), and Moment Generating Functions (MGFs) for exponential Chernoff tilting.',
  status: 'ready',
  sections: [
    {
      id: 'markov-chebyshev-wlln',
      number: '4.1.1',
      title: "Markov's & Chebyshev's Inequalities: Polynomial Tail Bounds",
      depth: 'concept',
      summary:
        'Bound tail probabilities without knowing the full distribution shape—first using only non-negativity and the mean (Markov), then adding variance (Chebyshev) to prove the Weak Law of Large Numbers.',
      prerequisites: [
        'Chapter 2 (probstat-01-bayes): Expectation & Linearity',
        'Chapter 3 (probstat-02-distributions): Variance & Heavy-Tail Distributions',
      ],
      terms: [
        "Markov's Inequality",
        "Chebyshev's Inequality",
        'Weak Law of Large Numbers (WLLN)',
      ],
      slides: [
        {
          id: 'markov-inequality-tail',
          title: "Markov's Inequality: Bounding Tails Using Only the Mean",
          subtitle: 'The universal root inequality for non-negative random variables X ≥ 0',
          tag: 'Concept · First Moment',
          fragments: 2,
          takeaway:
            'For any non-negative random variable X ≥ 0 and threshold a > 0, P(X ≥ a) ≤ E[X] / a—requiring zero knowledge of variance or tail shape.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MarkovIndicatorSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Non-Negativity Is Mandatory</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If <MathFormula tex="X" /> can be negative, cancellation can keep{' '}
                      <MathFormula tex="\mathbb{E}[X] = 0" /> even when{' '}
                      <MathFormula tex="\mathbb{P}(X \ge 100) = 0.5" />. Restricting to{' '}
                      <MathFormula tex="X \ge 0" /> ensures{' '}
                      <MathFormula tex="a \cdot \mathbf{1}_{\{X \ge a\}} \le X" /> everywhere, giving{' '}
                      <MathFormula tex="\mathbb{P}(X \ge a) \le \mathbb{E}[X]/a" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Why 1/a Decay Is Too Loose for SLAs
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Suppose an RPC service has mean latency <MathFormula tex="\mu = 10\,\text{ms}" />. For a{' '}
                      <strong>Service Level Agreement (SLA)</strong> threshold of <MathFormula tex="a = 100\,\text{ms}" />,
                      Markov only certifies <MathFormula tex="\mathbb{P}(X \ge 100) \le 10/100 = 10\%" />—far too weak
                      for a 99.9% tail target!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Markov’s Inequality</strong> is the ancestor of almost every concentration bound in computer
                science. Because its hypotheses are minimal—only <MathFormula tex="X \ge 0" /> and finite{' '}
                <MathFormula tex="\mathbb{E}[X]" />—it holds for heavy-tailed distributions, dependent sums, and
                arbitrary randomized algorithms alike.
              </p>
              <MathFormula
                tex="\mathbb{P}(X \ge a) \le \frac{\mathbb{E}[X]}{a} \qquad \text{for all } X \ge 0,\; a > 0"
                display
              />
              <Callout kind="invariant" title="Equivalently: The 99th-Percentile Ceiling">
                By Markov, at most <MathFormula tex="1/k" /> of a non-negative population can exceed{' '}
                <MathFormula tex="k\mu" />. Even if you know nothing else about request sizes, at most 1% of requests
                can exceed <MathFormula tex="100\times" /> the mean—and conversely, a single-moment summary can never
                rule out that 1% mass sitting at <MathFormula tex="100\mu" />.
              </Callout>
            </>
          ),
          terms: ["Markov's Inequality"],
          references: [
            {
              label: 'Probability and Computing (2nd ed.)',
              authors: 'M. Mitzenmacher & E. Upfal',
              venue: 'Cambridge University Press, Ch. 3',
              year: 2017,
              note: "Markov's and Chebyshev's inequalities with randomized algorithm applications.",
            },
          ],
        },
        {
          id: 'chebyshev-inequality-wlln',
          title: "Chebyshev's Inequality & the Weak Law of Large Numbers (WLLN)",
          subtitle: 'Applying Markov to (X − μ)² unlocks quadratic 1/k² decay and sample-mean convergence',
          tag: 'Concept · Second Moment',
          fragments: 2,
          takeaway:
            'Applying Markov to the non-negative random variable (X − μ)² yields P(|X − μ| ≥ kσ) ≤ 1/k², proving the Weak Law of Large Numbers (WLLN) under mere pairwise independence.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Deriving Chebyshev's Inequality & the Weak Law of Large Numbers (WLLN)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Square the deviation to enforce non-negativity',
                    tex: '\\{|X - \\mu| \\ge t\\} \\;=\\; \\{(X - \\mu)^2 \\ge t^2\\}, \\qquad Y := (X - \\mu)^2 \\ge 0',
                    note: 'Squaring converts a two-sided signed deviation into a non-negative random variable Y.',
                  },
                  {
                    label: "Apply Markov's Inequality to Y at threshold t²",
                    tex: '\\mathbb{P}(|X - \\mu| \\ge t) \\;=\\; \\mathbb{P}\\!\\left((X - \\mu)^2 \\ge t^2\\right) \\;\\le\\; \\frac{\\mathbb{E}[(X - \\mu)^2]}{t^2} \\;=\\; \\frac{\\sigma^2}{t^2}',
                    note: 'Setting t = kσ gives the standard k-sigma form: P(|X − μ| ≥ kσ) ≤ 1 / k².',
                  },
                  {
                    label: 'Substitute the sample mean of pairwise uncorrelated variables',
                    tex: '\\bar{X}_n = \\frac{1}{n}\\sum_{i=1}^n X_i,\\quad \\operatorname{Var}(\\bar{X}_n) = \\frac{\\sigma^2}{n} \\;\\implies\\; \\mathbb{P}\\!\\left(|\\bar{X}_n - \\mu| \\ge \\varepsilon\\right) \\le \\frac{\\sigma^2}{n\\varepsilon^2} \\xrightarrow{n\\to\\infty} 0',
                    note: 'This proves the Weak Law of Large Numbers (WLLN): empirical averages converge in probability to μ!',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Quadratic 1/k² vs. Linear 1/k</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      At <MathFormula tex="5\sigma" /> from the mean, Chebyshev bounds probability by{' '}
                      <MathFormula tex="1/5^2 = 4\%" /> (regardless of shape). Better than Markov, yet a Gaussian
                      <MathFormula tex="5\sigma" /> tail is actually <MathFormula tex="5.7 \times 10^{-7}" />—nearly{' '}
                      <MathFormula tex="70{,}000\times" /> smaller!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Bonus: Only Pairwise Independence Needed!
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Because <MathFormula tex="\operatorname{Var}(\sum X_i) = \sum \operatorname{Var}(X_i)" /> only
                      needs <MathFormula tex="\operatorname{Cov}(X_i, X_j) = 0" />, Chebyshev works for{' '}
                      <strong>2-universal hash functions</strong> where full mutual independence fails!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the meta-pattern: <strong>every polynomial moment bound is just Markov applied to a monotone
                non-negative transform</strong>. Applying Markov to <MathFormula tex="|X - \mu|^p" /> yields the{' '}
                <MathFormula tex="p" />-th central moment bound <MathFormula tex="\mathbb{E}[|X-\mu|^p] / t^p" />.
              </p>
              <Callout kind="production" title="Why Systems Engineers Still Use Chebyshev">
                Streaming sketches and hash-based load balancers often rely on <strong>2-universal or 4-universal hash
                families</strong> (which take <MathFormula tex="O(1)" /> coefficients instead of true random functions).
                Because 2-universal hashing only guarantees pairwise independence, exponential Chernoff bounds do not
                apply directly—Chebyshev is the exact tool that still holds!
              </Callout>
            </>
          ),
          terms: ["Chebyshev's Inequality", 'Weak Law of Large Numbers (WLLN)'],
          references: [
            {
              label: 'Concentration Inequalities: A Nonasymptotic Theory of Independence',
              authors: 'S. Boucheron, G. Lugosi & P. Massart',
              venue: 'Oxford University Press, Ch. 2',
              year: 2013,
              note: 'Moment method, Markov/Chebyshev hierarchy, and Cramér–Chernoff foundations.',
            },
          ],
        },
        {
          id: 'check-markov-chebyshev',
          title: 'Diagnostic Check: Markov vs. Chebyshev in Latency SLAs',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.1.1',
          fragments: 0,
          takeaway:
            'Chebyshev requires finite variance σ² < ∞ (failing on Pareto α ≤ 2) and bounds P(|X − μ| ≥ t) ≤ σ² / t² using distance t = |a − μ| from the mean, beating Markov whenever t is multiple σs out.',
          visual: (
            <CheckQuestion
              scenario="A microservice records non-negative request latency X with mean μ = 20 ms and standard deviation σ = 10 ms (variance σ² = 100 ms²). No Gaussian or independence assumption is given. You want an upper bound on P(X ≥ 60 ms)."
              prompt="What do Markov's Inequality and Chebyshev's Inequality certify for P(X ≥ 60 ms)—and when does Chebyshev fail completely?"
              options={[
                {
                  id: 'a',
                  label: 'Markov ≤ 1/3, Chebyshev ≤ 1/36; Chebyshev fails if X has infinite mean',
                  detail: 'Dividing variance 100 by 60² yields 1/36.',
                },
                {
                  id: 'b',
                  label: 'Markov ≤ 1/3, Chebyshev ≤ 1/16; Chebyshev fails on heavy tails with σ² = ∞',
                  detail: 'Deviation from μ = 20 ms is t = 40 ms, so σ² / t² = 100 / 1600 = 1/16.',
                },
                {
                  id: 'c',
                  label: 'Markov ≤ 1/2, Chebyshev ≤ 1/4; Chebyshev only holds for symmetric distributions',
                  detail: 'Two-sided bounds require symmetry around the mean μ.',
                },
                {
                  id: 'd',
                  label: 'Markov ≤ 1/3, Chebyshev ≤ exp(-8); Chebyshev yields exponential decay',
                  detail: 'Squaring (X − μ) converts polynomial decay into exp(-t² / σ²).',
                },
              ]}
              correctId="b"
              explanation="Markov gives P(X ≥ 60) ≤ μ / 60 = 20 / 60 = 1/3 (33.3%). For Chebyshev, measure deviation from the mean: t = 60 − 20 = 40 ms = 4σ, so P(X ≥ 60) ≤ P(|X − 20| ≥ 40) ≤ σ² / t² = 100 / 1600 = 1/16 (6.25%). Option A mistakenly divides by a² = 60² instead of (a − μ)² = 40², and Chebyshev requires finite variance σ² < ∞ (so it breaks on Pareto heavy tails with α ≤ 2 even when the mean μ is finite!)."
            />
          ),
          notes: (
            <>
              <p>
                Watch the common off-center error in Option A: Chebyshev ALWAYS measures distance{' '}
                <MathFormula tex="t = |a - \mu|" /> from the <em>mean</em>, never from <MathFormula tex="0" />. Recall
                from Chapter 3 (Heavy Tails) that a Pareto power-law distribution{' '}
                <MathFormula tex="P(X &gt; x) = (x_{\min}/x)^\alpha" /> with <MathFormula tex="\alpha \in (1, 2]" />{' '}
                has a finite mean <MathFormula tex="\mu &lt; \infty" /> (so Markov still applies) yet infinite variance{' '}
                <MathFormula tex="\sigma^2 = \infty" /> (making Chebyshev completely vacuous!).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'mgf-and-chernoff-method',
      number: '4.1.2',
      title: 'Moment Generating Functions (MGFs) & the Chernoff Tilting Method',
      depth: 'mechanism',
      summary:
        'Lift Markov from linear X and quadratic (X − μ)² to the exponential Moment Generating Function (MGF) M_X(t) = E[e^(tX)], turning sums of independent variables into products and polynomial tails into exponential decay.',
      prerequisites: ['Section 4.1.1 (Markov & Chebyshev Inequalities)'],
      terms: [
        'Moment Generating Function (MGF)',
        'Cumulant Generating Function (CGF)',
        'Chernoff Method',
        'Sub-Gaussian Random Variable',
      ],
      slides: [
        {
          id: 'mgf-definition-and-properties',
          title: 'Moment Generating Functions (MGFs): Turning Sums into Products',
          subtitle: 'Encoding every moment simultaneously via E[e^(tX)] when tails decay exponentially',
          tag: 'Mechanism · Transform',
          fragments: 2,
          takeaway:
            'The Moment Generating Function M_X(t) = E[e^(tX)] packages all moments into one scalar function and—crucially—factors products over independent sums: M_{X+Y}(t) = M_X(t)·M_Y(t).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MgfTiltSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why "Moment Generating"?</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Expanding <MathFormula tex="e^{tX} = \sum_{k=0}^\infty \frac{t^k X^k}{k!}" /> shows{' '}
                      <MathFormula tex="M_X(t) = \sum_{k=0}^\infty \frac{t^k}{k!}\mathbb{E}[X^k]" /> whenever finite
                      near <MathFormula tex="t=0" />. Differentiating <MathFormula tex="k" /> times at{' '}
                      <MathFormula tex="t=0" /> yields the <MathFormula tex="k" />-th moment{' '}
                      <MathFormula tex="M_X^{(k)}(0) = \mathbb{E}[X^k]" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Cumulant Generating Function (CGF)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Taking the logarithm <MathFormula tex="\psi_X(t) = \ln M_X(t)" /> turns products into sums:{' '}
                      <MathFormula tex="\psi_{\sum X_i}(t) = \sum_i \psi_{X_i}(t)" />! For{' '}
                      <MathFormula tex="X_i \sim \text{Bernoulli}(p)" />,{' '}
                      <MathFormula tex="M_{X_i}(t) = 1 - p + pe^t" /> and{' '}
                      <MathFormula tex="\psi_{S_n}(t) = n\ln(1 - p + pe^t)" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Why did Chebyshev stop at <MathFormula tex="O(1/(n\varepsilon^2))" />? Because computing{' '}
                <MathFormula tex="\mathbb{E}[(\sum (X_i-\mu))^k]" /> for high <MathFormula tex="k" /> creates messy
                combinatorial cross-terms, whereas <MathFormula tex="e^{t\sum X_i} = \prod e^{tX_i}" /> splits cleanly
                under independence:
              </p>
              <MathFormula
                tex="M_{\sum_{i=1}^n X_i}(t) \;=\; \mathbb{E}\!\left[\prod_{i=1}^n e^{t X_i}\right] \;=\; \prod_{i=1}^n \mathbb{E}\!\left[e^{t X_i}\right] \;=\; \prod_{i=1}^n M_{X_i}(t)"
                display
              />
              <Callout kind="pitfall" title="When the MGF Does NOT Exist (+∞)">
                An MGF exists in a neighborhood of <MathFormula tex="0" /> only if the distribution’s tails decay at
                least exponentially fast. Heavy-tailed distributions (Pareto, Log-Normal, Cauchy, Student-<MathFormula tex="t" />)
                have <MathFormula tex="\mathbb{E}[e^{tX}] = +\infty" /> for every <MathFormula tex="t &gt; 0" />—which
                is why Chernoff bounds cannot rescue heavy-tailed workloads!
              </Callout>
            </>
          ),
          terms: ['Moment Generating Function (MGF)', 'Cumulant Generating Function (CGF)'],
          references: [
            {
              label: 'High-Dimensional Probability',
              authors: 'R. Vershynin',
              venue: 'Cambridge University Press, Ch. 2',
              year: 2018,
              note: 'MGFs, sub-Gaussian random variables, and Hoeffding/Chernoff proofs.',
            },
          ],
        },
        {
          id: 'chernoff-method-generic-recipe',
          title: 'The Chernoff Method: Applying Markov to e^(tX) & Sub-Gaussian Tails',
          subtitle: 'Optimizing the free tilting parameter t > 0 converts polynomial bounds into exponential decay',
          tag: 'Mechanism · Chernoff & Sub-Gaussian',
          fragments: 2,
          takeaway:
            'Chernoff’s generic recipe applies Markov to e^(tX) ≥ 0 and minimizes e^(-ta)·M_X(t) over t > 0; whenever ψ_X(t) ≤ σ²t²/2, the tail decays as exp(-a² / (2σ²)).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Generic Chernoff Method & Sub-Gaussian Gaussian-Like Tail"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Exponentiate both sides (monotone for t > 0, strictly positive!)',
                    tex: '\\mathbb{P}(X \\ge a) \\;=\\; \\mathbb{P}\\!\\left(e^{tX} \\ge e^{ta}\\right) \\;\\le\\; e^{-ta}\\,\\mathbb{E}[e^{tX}] \\;=\\; e^{-ta}\\,M_X(t)',
                    note: 'Because e^(tX) > 0 everywhere, Markov applies for EVERY t > 0!',
                  },
                  {
                    label: 'Take the infimum over all t > 0 (Legendre–Fenchel / Cramér transform)',
                    tex: '\\mathbb{P}(X \\ge a) \\;\\le\\; \\inf_{t > 0} \\exp\\!\\big(-ta + \\psi_X(t)\\big), \\qquad \\psi_X(t) = \\ln M_X(t)',
                    note: 'Differentiate -ta + ψ_X(t) and set ψ′_X(t*) = a to pick the sharpest tilting parameter t*.',
                  },
                  {
                    label: 'Plug in a Sub-Gaussian CGF bound ψ_X(t) ≤ σ²t²/2',
                    tex: '\\inf_{t > 0} \\exp\\!\\left(-ta + \\frac{\\sigma^2 t^2}{2}\\right) \\;=\\; \\exp\\!\\left(-\\frac{a^2}{2\\sigma^2}\\right) \\quad \\text{at } t^* = \\frac{a}{\\sigma^2}',
                    note: 'Exact Gaussian-like exp(-a² / (2σ²)) tail decay—for ANY sub-Gaussian variable (including bounded sums)!',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Lower Tail Symmetry via −X</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      To bound the lower tail <MathFormula tex="\mathbb{P}(X \le -a)" />, flip the sign{' '}
                      <MathFormula tex="Y = -X" /> (equivalently pick <MathFormula tex="t &lt; 0" />):{' '}
                      <MathFormula tex="\mathbb{P}(X \le a) \le \inf_{t &lt; 0} e^{-ta} M_X(t)" />. Combining upper
                      and lower tails via the Union Bound gives the two-sided factor of <MathFormula tex="2" />.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)', textTransform: 'none' }}>
                      2. Polynomial vs. Exponential at 4σ (n = 100)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Compare <MathFormula tex="\mathbb{P}(|S_n - \mu| \ge 4\sigma)" />: Chebyshev gives{' '}
                      <MathFormula tex="1/16 = 6.25\%" />, whereas a sub-Gaussian Chernoff bound gives{' '}
                      <MathFormula tex="2e^{-4^2/2} = 2e^{-8} \approx 0.067\%" />—nearly <MathFormula tex="100\times" />{' '}
                      sharper!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Historically, Herman Chernoff (1952) introduced this exponential Markov optimization to study hypothesis
                testing efficiency—and in doing so gave algorithms and statistics their workhorse tool. Note that the
                exponent <MathFormula tex="I(a) = \sup_{t} (ta - \psi_X(t))" /> is the{' '}
                <strong>Cramér rate function</strong> (Legendre–Fenchel dual of the Cumulant Generating Function), which
                is asymptotically tight by Cramér’s Large Deviations Theorem!
              </p>
            </>
          ),
          terms: ['Chernoff Method', 'Sub-Gaussian Random Variable'],
          references: [
            {
              label: 'A Measure of Asymptotic Efficiency for Tests of a Hypothesis Based on the Sum of Observations',
              authors: 'H. Chernoff',
              venue: 'Annals of Mathematical Statistics, 23(4): 493–507',
              year: 1952,
              note: 'Original derivation of exponential MGF-infimum tail bounds.',
            },
          ],
        },
        {
          id: 'check-mgf-subgaussian',
          title: 'Diagnostic Check: MGF Factorization & Heavy-Tail Failure',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.1.2',
          fragments: 0,
          takeaway:
            'Chernoff bounds turn independent sums into products of 1D MGFs, yielding exponential decay—but fail whenever tails are heavy enough that M_X(t) = +∞ for all t > 0.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MetricChart
                title="4σ Tail Bound Across Inequalities (Log₁₀ Failure Probability)"
                defaultScale="log"
                items={[
                  {
                    label: "Markov (at μ+4σ, μ=σ)",
                    sublabel: '1 / 5',
                    value: 0.2,
                    displayValue: '20.0%',
                    tone: 'warn',
                  },
                  {
                    label: "Chebyshev (at ±4σ)",
                    sublabel: '1 / 16',
                    value: 0.0625,
                    displayValue: '6.25%',
                    tone: 'danger',
                  },
                  {
                    label: 'Sub-Gaussian Chernoff',
                    sublabel: '2 · exp(-8)',
                    value: 0.0006709,
                    displayValue: '0.067%',
                    tone: 'accent',
                  },
                  {
                    label: 'Exact Normal 4σ Tail',
                    sublabel: 'erfc(4 / √2)',
                    value: 0.0000633,
                    displayValue: '0.0063%',
                    tone: 'ok',
                  },
                ]}
              />
              <CheckQuestion
                scenario="An engineer wants to certify that the average packet latency across n = 1,000 i.i.d. requests stays within ε of the mean with exponential Chernoff confidence exp(-c·n·ε²). A teammate warns that request sizes follow a Pareto power-law with α = 2.5 (finite mean and finite variance, heavy tail)."
                prompt="Why does the standard Chernoff MGF bound fail on this Pareto workload, and what still holds?"
                options={[
                  {
                    id: 'a',
                    label: 'M_X(t) = 0 for all t > 0; only the Central Limit Theorem (CLT) holds',
                    detail: 'Heavy tails collapse the Moment Generating Function to zero.',
                  },
                  {
                    id: 'b',
                    label: 'Independence breaks under Pareto; Markov cannot be applied to e^(tX)',
                    detail: 'Heavy-tailed samples cannot be multiplied inside an expectation.',
                  },
                  {
                    id: 'c',
                    label: 'Chebyshev fails because α = 2.5 gives infinite variance; Markov still gives exp(-n)',
                    detail: 'Pareto distributions only have finite variance when α > 3.',
                  },
                  {
                    id: 'd',
                    label: 'M_X(t) = +∞ for all t > 0 (Chernoff fails); Chebyshev still yields O(1/(nε²))',
                    detail: 'e^(tX) grows faster than x^(-α-1) decays, whereas finite σ² (α > 2) keeps Chebyshev valid.',
                  },
                ]}
                correctId="d"
                explanation="For any Pareto distribution with tail x^(-α-1), the exponential factor e^(tX) overwhelms polynomial decay as x → ∞, so M_X(t) = E[e^(tX)] = +∞ for every t > 0—rendering Chernoff vacuous! Because α = 2.5 > 2, the variance σ² is finite, so Chebyshev's Inequality still gives a valid (though polynomial) O(1/(nε²)) bound."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                This distinction shows up constantly in distributed systems: bounded or exponentially light queues admit
                Chernoff tails, whereas heavy-tailed file-size or RPC bursts (<MathFormula tex="\alpha \in (2, 3)" />)
                blow up <MathFormula tex="M_X(t)" />—forcing engineers to switch to Chebyshev, truncated estimators, or{' '}
                <strong>Median-of-Means</strong> (covered in Section 4.2.3).
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
