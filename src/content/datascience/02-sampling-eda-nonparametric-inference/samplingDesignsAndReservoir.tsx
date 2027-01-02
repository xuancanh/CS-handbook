import type { Topic } from '@/types/content';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';

function SamplingDesignsSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Simple Random, Stratified, Cluster, and Stream Reservoir sampling designs"
    >
      {/* 1. SRS */}
      <rect x="12" y="10" width="190" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="107" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        1. Simple Random (SRS)
      </text>
      <text x="107" y="48" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Equal prob n/N; may miss small strata
      </text>
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
        const cx = 52 + (i % 3) * 55;
        const cy = 76 + Math.floor(i / 3) * 34;
        const picked = i === 1 || i === 4 || i === 7;
        return (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r="10"
            fill={picked ? 'var(--accent)' : 'var(--bg-subtle)'}
            stroke={picked ? 'var(--accent)' : 'var(--border-strong)'}
          />
        );
      })}
      <text x="107" y="190" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        High variance across strata
      </text>

      {/* 2. Stratified */}
      <rect x="214" y="10" width="190" height="198" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="309" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        2. Stratified Sampling
      </text>
      <text x="309" y="48" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Sample INSIDE every group
      </text>
      <rect x="230" y="62" width="158" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="309" y="79" textAnchor="middle" fontSize="9" fontWeight="600" fill="var(--text)">
        Stratum A (90% users): pick 2
      </text>
      <circle cx="280" cy="96" r="6" fill="var(--ok)" />
      <circle cx="338" cy="96" r="6" fill="var(--ok)" />
      <rect x="230" y="116" width="158" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" />
      <text x="309" y="133" textAnchor="middle" fontSize="9" fontWeight="600" fill="var(--text)">
        Stratum B (10% whales): pick 2
      </text>
      <circle cx="280" cy="150" r="6" fill="var(--ok)" />
      <circle cx="338" cy="150" r="6" fill="var(--ok)" />
      <text x="309" y="190" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        Lower variance (Neyman opt)
      </text>

      {/* 3. Cluster */}
      <rect x="416" y="10" width="190" height="198" rx="10" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="511" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)">
        3. Cluster Sampling
      </text>
      <text x="511" y="48" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Pick whole groups (cities/schools)
      </text>
      <rect x="430" y="64" width="74" height="86" rx="6" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.8" />
      <text x="467" y="81" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--warn)">
        Cluster 1 (All)
      </text>
      <circle cx="452" cy="105" r="7" fill="var(--warn)" />
      <circle cx="482" cy="105" r="7" fill="var(--warn)" />
      <circle cx="467" cy="130" r="7" fill="var(--warn)" />
      <rect x="518" y="64" width="74" height="86" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="555" y="81" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        Cluster 2 (Skip)
      </text>
      <circle cx="540" cy="105" r="7" fill="var(--border-strong)" />
      <circle cx="570" cy="105" r="7" fill="var(--border-strong)" />
      <circle cx="555" cy="130" r="7" fill="var(--border-strong)" />
      <text x="511" y="190" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--warn)">
        DEFF = 1 + (m−1)·ρ (higher SE)
      </text>

      {/* 4. Reservoir */}
      <rect x="618" y="10" width="190" height="198" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="713" y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        4. Reservoir (Streaming)
      </text>
      <text x="713" y="48" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Unknown stream N, fixed RAM k
      </text>
      <rect x="632" y="68" width="162" height="28" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="713" y="86" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        Stream: x₁, x₂, x₃, x₄, …
      </text>
      <line x1="713" y1="96" x2="713" y2="116" stroke="var(--accent)" strokeWidth="1.8" />
      <rect x="646" y="118" width="134" height="38" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="713" y="141" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">
        Buffer [size k=3]
      </text>
      <text x="713" y="190" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--accent)">
        Keep item t w.p. k / t
      </text>
    </svg>
  );
}

export const samplingDesignsTopic: Topic = {
  id: 'sampling-designs-and-reservoir',
  number: '2.1',
  title: 'Sampling Designs & Streaming Reservoir Sampling',
  summary:
    'Simple random, stratified (Neyman allocation), cluster sampling (design effect DEFF), and Vitter’s Algorithm R worked step by step.',
  status: 'ready',
  sections: [
    {
      id: 'srs-stratified-cluster',
      number: '2.1.1',
      title: 'Simple, Stratified & Cluster Sampling',
      depth: 'concept',
      summary:
        'Why naive random sampling fails rare segments, how stratification slashes variance, and why cluster sampling inflates standard errors.',
      terms: ['SRS', 'Stratified Sampling', 'Neyman Allocation', 'Cluster Sampling', 'Design Effect (DEFF)'],
      slides: [
        {
          id: 'sampling-vocab-primer',
          title: 'Why How You Sample Matters More Than Sample Size',
          subtitle: 'Core probability sampling designs defined cleanly',
          tag: 'Motivation & Vocab',
          fragments: 2,
          takeaway:
            'Stratification ensures homogeneous groups are balanced (shrinks variance); clustering samples intact groups (inflates variance).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner lab-banner--warn">
                <span style={{ fontSize: '0.86rem' }}>
                  <strong>Motivating Question:</strong> You want to estimate annual spend across{' '}
                  <MathFormula tex="N = 1{,}000{,}000" /> users by manually auditing{' '}
                  <MathFormula tex="n = 1{,}000" /> accounts. Enterprise accounts are only 2% of users
                  but drive 45% of revenue. A pure random draw might grab 12 or 31 Enterprise users
                  by luck—swinging your estimate wildly!
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box">
                    <div className="panel-box-title">Simple Random Sample (SRS)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Every subset of size <MathFormula tex="n" /> has equal chance. Unbiased, simple,
                      but leaves subgroup proportions to random luck—noisy when one stratum is small
                      and high-variance.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Stratified Sampling</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Partition population into disjoint <strong>strata</strong> (e.g., Enterprise vs.
                      Consumer), then take an independent SRS <em>inside every stratum</em> and weight
                      by true population shares <MathFormula tex="W_h = N_h / N" />.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Cluster Sampling</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Randomly pick whole <strong>clusters</strong> (e.g., 20 cities or 50 classrooms)
                      and observe everyone inside. Cheaper operationally, but members of a cluster
                      correlate—reducing effective sample size.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Reservoir Sampling (When N Is Unknown)</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    What if rows arrive in an unbounded Kafka stream and you only have RAM for{' '}
                    <MathFormula tex="k" /> items? <strong>Reservoir sampling</strong> maintains an
                    exact uniform SRS of size <MathFormula tex="k" /> in{' '}
                    <MathFormula tex="\mathcal{O}(k)" /> memory in a single pass without knowing{' '}
                    <MathFormula tex="N" /> upfront.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Beginners frequently confuse <strong>stratified</strong> and <strong>cluster</strong>{' '}
                sampling because both split the population into groups. The difference is exact:
                stratification samples <em>within every</em> group (eliminating between-group sampling
                variance), while cluster sampling picks <em>only a few</em> groups and takes everyone
                inside them (keeping between-group variance).
              </p>
              <p>
                In product analytics, we use stratified sampling constantly for human evaluation (e.g.,
                sampling 500 LLM queries stratified across coding, math, and chat intents) and cluster
                sampling whenever interventions happen at the city, school, or social-network level.
              </p>
            </>
          ),
        },
        {
          id: 'sampling-four-panel-svg',
          title: 'Visualizing the Four Sampling Mechanisms',
          subtitle: 'Where each method draws from and what happens to variance',
          tag: 'Visual Model',
          takeaway:
            'Stratification removes between-stratum variance; clustering multiplies variance by the design effect DEFF.',
          visual: <SamplingDesignsSvg />,
          notes: (
            <>
              <p>
                Look across the four panels:
              </p>
              <ul>
                <li>
                  <strong>SRS:</strong> Unconstrained uniform draws across the population grid.
                </li>
                <li>
                  <strong>Stratified:</strong> Notice that Stratum B (whales, 10% of users) gets 2 of
                  4 audit slots (50% of the sample!), and we reweight by <MathFormula tex="0.9" /> and{' '}
                  <MathFormula tex="0.1" /> when computing the global mean. Oversampling noisy strata
                  and reweighting is <em>completely unbiased</em> and dramatically shrinks standard
                  errors!
                </li>
                <li>
                  <strong>Cluster:</strong> If intraclass correlation <MathFormula tex="\rho > 0" />{' '}
                  (people in the same city act similarly), a cluster of size{' '}
                  <MathFormula tex="m" /> acts like fewer than <MathFormula tex="m" /> independent
                  users.
                </li>
                <li>
                  <strong>Reservoir:</strong> Maintains exact uniformity over a stream of arbitrary
                  length <MathFormula tex="t" />.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'stratified-neyman-worked',
          title: 'Worked Example: Neyman Allocation & Variance Reduction',
          subtitle: 'Computing optimal sample split across Consumer vs. Enterprise tiers by hand',
          tag: 'Worked Math',
          fragments: 2,
          takeaway:
            'Neyman allocation assigns sample budget proportional to stratum size times stratum standard deviation: n_h ∝ N_h · σ_h.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Population &amp; Audit Budget (N = 10,000, Total Sample n = 400)</div>
                <table className="state-trace-table">
                  <thead>
                    <tr>
                      <th>Stratum h</th>
                      <th>Pop Share W_h</th>
                      <th>Stratum SD σ_h</th>
                      <th>W_h · σ_h</th>
                      <th>Proportional n_h</th>
                      <th>Neyman Optimal n_h</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={{ fontWeight: 600 }}>Consumer (9,000)</td>
                      <td className="mono">0.90</td>
                      <td className="mono">$10</td>
                      <td className="mono">9.0</td>
                      <td className="mono">360</td>
                      <td className="mono" style={{ color: 'var(--accent)', fontWeight: 700 }}>240 (60%)</td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 600 }}>Enterprise (1,000)</td>
                      <td className="mono">0.10</td>
                      <td className="mono">$60</td>
                      <td className="mono">6.0</td>
                      <td className="mono">40</td>
                      <td className="mono" style={{ color: 'var(--ok)', fontWeight: 700 }}>160 (40%)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Step-by-Step Variance Comparison</div>
                  <div className="kv-list">
                    <div className="kv-row">
                      <span>Neyman weights: <MathFormula tex="n_E = 400 \cdot \frac{6.0}{9.0 + 6.0} = 400 \cdot 0.40" />:</span>
                      <span className="mono">160 Enterprise, 240 Consumer</span>
                    </div>
                    <div className="kv-row">
                      <span>Proportional Stratified Variance <MathFormula tex="\sum W_h^2 \sigma_h^2 / n_h" />:</span>
                      <span className="mono">0.81(100)/360 + 0.01(3600)/40 = 0.225 + 0.900 = 1.125 (SE = $1.06)</span>
                    </div>
                    <div className="kv-row">
                      <span>Neyman Optimal Variance:</span>
                      <span className="mono" style={{ color: 'var(--ok)', fontWeight: 700 }}>
                        0.81(100)/240 + 0.01(3600)/160 = 0.3375 + 0.225 = 0.5625 (SE = $0.75!)
                      </span>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="lab-banner lab-banner--ok">
                  <span style={{ fontSize: '0.84rem' }}>
                    <strong>Result:</strong> Simply shifting 120 audit slots from low-variance Consumer
                    accounts to high-variance Enterprise accounts cut sampling variance in{' '}
                    <strong>HALF</strong> (1.125 &rarr; 0.5625) with zero extra budget!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why Neyman allocation works so intuitively: Enterprise users only make up 10% of
                accounts, yet under proportional sampling they contributed <code>0.900 / 1.125 = 80%</code>{' '}
                of total estimation variance because their standard deviation (<MathFormula tex="\$60" />)
                is 6&times; larger!
              </p>
              <p>
                Whenever you estimate a mean across skewed tiers (or run human labeling across rare
                high-impact categories), allocate samples proportional to{' '}
                <MathFormula tex="W_h \sigma_h" /> (and when strata have different audit costs{' '}
                <MathFormula tex="c_h" />, divide by <MathFormula tex="\sqrt{c_h}" />).
              </p>
            </>
          ),
        },
        {
          id: 'cluster-deff-ht-check',
          title: 'Design Effect (DEFF), Horvitz–Thompson & Check',
          subtitle: 'Formal unequal-probability weighting and cluster sample inflation',
          tag: 'Theory & Check',
          takeaway:
            'Under cluster sampling, effective sample size shrinks to N_total / (1 + (m-1)ρ).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Horvitz–Thompson Estimator &amp; Cluster Design Effect</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                  <div style={{ minWidth: 0 }}>
                    <MathFormula
                      tex={String.raw`\hat{\mu}_{\text{HT}} = \frac{1}{N}\sum_{i \in S} \frac{y_i}{\pi_i}`}
                      display
                    />
                    <p style={{ margin: '0.25rem 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Any probability sample where unit <MathFormula tex="i" /> has known inclusion
                      probability <MathFormula tex="\pi_i > 0" /> is unbiased when weighted by{' '}
                      <MathFormula tex="1/\pi_i" />.
                    </p>
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <MathFormula
                      tex={String.raw`\text{DEFF} = 1 + (m - 1)\rho, \quad n_{\text{eff}} = \frac{n}{\text{DEFF}}`}
                      display
                    />
                    <p style={{ margin: '0.25rem 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      With cluster size <MathFormula tex="m=25" /> and intraclass correlation{' '}
                      <MathFormula tex="\rho=0.10" />, <MathFormula tex="\text{DEFF}=3.4" />—your
                      sample only holds <MathFormula tex="1/3.4 \approx 29\%" /> of nominal power!
                    </p>
                  </div>
                </div>
              </div>

              <CheckQuestion
                prompt="You survey 1,000 students by randomly picking 20 schools and interviewing 50 students per school (intraclass correlation ρ = 0.08). Roughly what is your effective independent sample size n_eff?"
                options={[
                  { id: 'a', label: 'n_eff ≈ 1,000 (unchanged because every school was chosen randomly)' },
                  { id: 'b', label: 'n_eff ≈ 203 (because DEFF = 1 + 49 × 0.08 = 4.92, so 1000 / 4.92 ≈ 203)' },
                  { id: 'c', label: 'n_eff ≈ 500 (halved because 20 < 50)' },
                  { id: 'd', label: 'n_eff ≈ 4,920 (stratification increases effective sample size)' },
                ]}
                correctId="b"
                explanation="Cluster size m = 50 and ρ = 0.08 give DEFF = 1 + (50 - 1) * 0.08 = 1 + 3.92 = 4.92. Thus 1,000 clustered students carry only the statistical precision of 1,000 / 4.92 ≈ 203 independent students! Treating them as 1,000 independent observations underestimates standard errors by sqrt(4.92) ≈ 2.22x."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how costly ignoring clustering is: a naive t-test assumes{' '}
                <MathFormula tex="n = 1{,}000" /> when <MathFormula tex="n_{\text{eff}} = 203" />,
                causing confidence intervals to be over twice as narrow as reality and inflating false
                positives above 30%!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'algorithm-r-reservoir',
      number: '2.2',
      title: 'Algorithm R: Single-Pass Reservoir Sampling',
      depth: 'internals',
      summary:
        'Step-by-step state trace of Vitter’s Algorithm R for uniform stream sampling, inductive proof, and weighted reservoir sampling.',
      terms: ['Algorithm R', 'Reservoir Sampling', 'Uniform Stream Invariant', 'Algorithm A-Res'],
      slides: [
        {
          id: 'reservoir-step-trace',
          title: 'Algorithm R Step-by-Step for Reservoir Size k = 3',
          subtitle: 'Watch the buffer evolve across stream items t = 1 to 6',
          tag: 'State Trace',
          takeaway:
            'After seeing t items, every item seen so far sits in the reservoir with exact probability k / t.',
          visual: (
            <StateTrace
              title="Vitter’s Algorithm R (k = 3, Stream = [A, B, C, D, E, F])"
              columns={['Variable / State', 'Current Value', 'Transition']}
              steps={[
                {
                  label: 'Fill t = 1..3',
                  status: 'normal',
                  summary: 'First k=3 items fill the reservoir unconditionally with probability 1.',
                  state: {
                    'Stream Index t': '3 (Item C)',
                    'Reservoir R[0..2]': '[A, B, C]',
                    'Draw j ~ Uniform{1..t}': 'n/a (fill phase)',
                    'Inclusion Prob k/t': '3/3 = 1.000',
                  },
                },
                {
                  label: 'Item t = 4 (D)',
                  status: 'ok',
                  summary: 'Draw j in {1..4}. Suppose j = 2 (<= 3): D replaces R[1] (B)!',
                  state: {
                    'Stream Index t': '4 (Item D)',
                    'Reservoir R[0..2]': '[A, D, C]',
                    'Draw j ~ Uniform{1..t}': 'j = 2 (<= 3 -> SWAP R[1])',
                    'Inclusion Prob k/t': '3/4 = 0.750 each',
                  },
                },
                {
                  label: 'Item t = 5 (E)',
                  status: 'normal',
                  summary: 'Draw j in {1..5}. Suppose j = 5 (> 3): discard E, reservoir unchanged.',
                  state: {
                    'Stream Index t': '5 (Item E)',
                    'Reservoir R[0..2]': '[A, D, C]',
                    'Draw j ~ Uniform{1..t}': 'j = 5 (> 3 -> SKIP)',
                    'Inclusion Prob k/t': '3/5 = 0.600 each',
                  },
                },
                {
                  label: 'Item t = 6 (F)',
                  status: 'ok',
                  summary: 'Draw j in {1..6}. Suppose j = 1 (<= 3): F replaces R[0] (A)!',
                  state: {
                    'Stream Index t': '6 (Item F)',
                    'Reservoir R[0..2]': '[F, D, C]',
                    'Draw j ~ Uniform{1..t}': 'j = 1 (<= 3 -> SWAP R[0])',
                    'Inclusion Prob k/t': '3/6 = 0.500 each',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through the 4 steps carefully. At <MathFormula tex="t=3" />, items A, B, C fill the
                buffer. When item <MathFormula tex="t=4" /> (D) arrives, we draw a uniform integer{' '}
                <MathFormula tex="j \in \{1, 2, 3, 4\}" />. If <MathFormula tex="j \le 3" /> (which happens
                with probability <MathFormula tex="3/4" />), D overwrites slot <code>R[j-1]</code>; if{' '}
                <MathFormula tex="j = 4" />, D is discarded.
              </p>
              <p>
                What is the probability A survived step 4? It was in the buffer (prob 1), and wasn&apos;t
                picked to be overwritten (prob <MathFormula tex="1 - 1/4 = 3/4" />)! Next step, we prove
                this invariant holds for every <MathFormula tex="t" />.
              </p>
            </>
          ),
        },
        {
          id: 'reservoir-inductive-proof',
          title: 'Inductive Proof of Exact Uniformity (Prob = k / t)',
          subtitle: 'Why older items are never under- or over-represented in Algorithm R',
          tag: 'Derivation',
          takeaway:
            'The probability an earlier item survives step t is (k/(t-1)) · (1 - 1/t) = k/t, canceling t-1 cleanly.',
          visual: (
            <Derivation
              title="Proof by Induction on Stream Step t >= k"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Base Case (t = k)',
                  tex: String.raw`P(\text{item } i \in R_k) = 1 = \frac{k}{k} \quad \forall i \in \{1, \dots, k\}`,
                  note: 'All first k items enter the reservoir deterministically.',
                },
                {
                  label: 'Inductive Hypothesis (Step t - 1)',
                  tex: String.raw`P(\text{item } i \in R_{t-1}) = \frac{k}{t-1} \quad \forall i \in \{1, \dots, t-1\}`,
                  note: 'Assume every item seen before t currently resides in R with probability k/(t-1).',
                },
                {
                  label: 'New Item t Enters Reservoir',
                  tex: String.raw`P(\text{item } t \in R_t) = P(j \le k) = \frac{k}{t}`,
                  note: 'Since j ~ Uniform{1, ..., t}, j lands in {1, ..., k} with probability k/t.',
                },
                {
                  label: 'Earlier Item i < t Survives Step t',
                  tex: String.raw`P(i \in R_t) = P(i \in R_{t-1}) \cdot \left(1 - \frac{1}{t}\right) = \frac{k}{t-1} \cdot \frac{t-1}{t} = \frac{k}{t}`,
                  note: 'An item in R_{t-1} is evicted only if j picks its exact slot (prob 1/t). The (t-1) terms telescope!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Step 4 is one of the cleanest telescoping cancellations in algorithms: item{' '}
                <MathFormula tex="i" /> is evicted at step <MathFormula tex="t" /> if and only if{' '}
                <MathFormula tex="j" /> hits its specific slot out of <MathFormula tex="t" /> choices
                (probability <MathFormula tex="1/t" />). Multiplying survival probability{' '}
                <MathFormula tex="(t-1)/t" /> by the inductive probability <MathFormula tex="k/(t-1)" />{' '}
                yields <MathFormula tex="k/t" /> identically for every past item!
              </p>
            </>
          ),
        },
        {
          id: 'weighted-reservoir-check',
          title: 'Weighted Reservoir Sampling (A-Res) & Check',
          subtitle: 'Sampling proportional to user spend or traffic weight in one pass',
          tag: 'Code & Check',
          takeaway:
            'Algorithm A-Res gives item i key u_i^(1/w_i) and keeps the top-k keys in a min-heap.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CodeWalkthrough
                title="Algorithm R & Weighted Reservoir (Efraimidis–Spirakis A-Res)"
                filename="reservoir_sampling.py"
                language="python"
                code={`import heapq, random

def sample_uniform_reservoir(stream, k, rng):
    res = []
    for t, item in enumerate(stream, start=1):
        if t <= k:
            res.append(item)
        else:
            j = rng.randint(1, t)
            if j <= k:
                res[j - 1] = item
    return res

def sample_weighted_reservoir(weighted_stream, k, rng):
    # Keep top-k items by key = U^(1/w), where U ~ Uniform(0, 1)
    heap = []
    for item, w in weighted_stream:
        key = rng.random() ** (1.0 / w)
        if len(heap) < k:
            heapq.heappush(heap, (key, item))
        elif key > heap[0][0]:
            heapq.heapreplace(heap, (key, item))
    return [item for _, item in heap]`}
                steps={[
                  {
                    title: 'Uniform Algorithm R',
                    lines: [3, 12],
                    tag: 'O(N) time, O(k) RAM',
                    explanation:
                      'Uses 1-indexed step t so randint(1, t) <= k selects with exact probability k/t.',
                  },
                  {
                    title: 'Weighted A-Res via Min-Heap',
                    lines: [14, 23],
                    tag: 'PPS Streaming',
                    explanation:
                      'Because P(U_1^(1/w_1) > U_2^(1/w_2)) = w_1 / (w_1 + w_2), keeping the k largest keys yields a valid probability-proportional-to-size (PPS) sample without replacement in O(N log k).',
                  },
                ]}
              />

              <CheckQuestion
                prompt="You run Algorithm R with k = 4 on a stream of 100 events. At t = 101, event X_101 arrives. What must be true for event X_101 to replace slot R[2]?"
                options={[
                  { id: 'a', label: 'A uniform integer j in {1, ..., 101} equals 3 (probability 1/101)' },
                  { id: 'b', label: 'A uniform integer j in {1, ..., 4} equals 3 (probability 1/4)' },
                  { id: 'c', label: 'Event X_101 has weight greater than R[2]' },
                  { id: 'd', label: 'Event X_101 always enters slot R[2] with probability 4/101' },
                ]}
                correctId="a"
                explanation="At t = 101, Algorithm R draws j uniformly from {1, ..., 101}. Each of the 4 reservoir slots (1-indexed 1, 2, 3, 4 -> 0-indexed R[0..3]) is chosen with probability 1/101, so X_101 enters R somewhere with total probability 4/101 and specifically replaces R[2] (the 3rd slot) when j = 3 (probability 1/101)."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                For huge streams (<MathFormula tex="N = 10^9" />), Vitter&apos;s{' '}
                <strong>Algorithm L</strong> optimizes Algorithm R further by drawing a geometric gap{' '}
                <code>skip</code> directly, jumping over skipped stream items in{' '}
                <MathFormula tex="\mathcal{O}(k (1 + \log(N/k)))" /> RNG calls instead of{' '}
                <MathFormula tex="\mathcal{O}(N)" />!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
