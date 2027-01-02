import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  MathFormula,
} from '@/primitives';
import { SimpsonBootstrapLab } from './labs/SimpsonBootstrapLab';

function BerksonColliderSvg() {
  return (
    <svg
      viewBox="0 0 820 215"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Berkson's Paradox collider DAG showing how conditioning on hospital admission or app retention induces spurious negative correlation"
    >
      <defs>
        <marker id="brkArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 8 5 L 0 9 z" fill="var(--text-secondary)" />
        </marker>
      </defs>

      {/* Left: Causal Graph */}
      <rect x="14" y="10" width="386" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="207" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Berkson’s Paradox: Conditioning on a Collider
      </text>

      <rect x="36" y="54" width="128" height="36" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="100" y="76" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        Feature A: Price Value
      </text>

      <rect x="250" y="54" width="128" height="36" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="314" y="76" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">
        Feature B: UI Polish
      </text>

      <rect x="122" y="138" width="170" height="40" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.8" />
      <text x="207" y="156" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
        C = Retained User (Boxed!)
      </text>
      <text x="207" y="170" textAnchor="middle" fontSize="8.6" fill="var(--text-muted)">
        Collider: kept if A OR B is good
      </text>

      <line x1="115" y1="90" x2="175" y2="136" stroke="var(--text-secondary)" strokeWidth="1.7" markerEnd="url(#brkArrow)" />
      <line x1="299" y1="90" x2="239" y2="136" stroke="var(--text-secondary)" strokeWidth="1.7" markerEnd="url(#brkArrow)" />
      <line x1="164" y1="72" x2="250" y2="72" stroke="var(--danger)" strokeWidth="1.4" strokeDasharray="4 3" />
      <text x="207" y="65" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--danger)">
        Spurious negative corr!
      </text>

      {/* Right: Intuition */}
      <rect x="420" y="10" width="386" height="194" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="613" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Why &ldquo;Good Price&rdquo; &amp; &ldquo;Good UI&rdquo; Look Negatively Correlated
      </text>
      <text x="438" y="62" fontSize="9.8" fill="var(--text-secondary)">
        1. In the full population, Price Value and UI Polish are independent (r = 0).
      </text>
      <text x="438" y="86" fontSize="9.8" fill="var(--text-secondary)">
        2. Users stay (C = 1) if EITHER price is great OR UI is great.
      </text>
      <text x="438" y="110" fontSize="9.8" fill="var(--text-secondary)">
        3. Users bad on BOTH churn (C = 0) and vanish from your retained table.
      </text>
      <text x="438" y="138" fontSize="9.8" fontWeight="600" fill="var(--danger)">
        4. Among retained users: if Price Value is bad, UI Polish MUST be good!
      </text>
      <text x="438" y="164" fontSize="9.5" fill="var(--text-muted)">
        Result: A naive correlation inside retained users falsely claims
      </text>
      <text x="438" y="180" fontSize="9.5" fill="var(--text-muted)">
        improving UI hurts price perception (or vice versa).
      </text>
    </svg>
  );
}

export const edaParadoxesHeavyTailsTopic: Topic = {
  id: 'eda-paradoxes-and-heavy-tails',
  number: '2.2',
  title: 'Heavy Tails, Winsorization & Aggregation Paradoxes',
  summary:
    'Taming whale-skewed business metrics with Winsorization, plus concrete numerical tables for Simpson’s Paradox, Berkson’s Paradox, and Ecological Fallacy.',
  status: 'ready',
  sections: [
    {
      id: 'heavy-tails-winsorization',
      number: '2.2.1',
      title: 'Heavy-Tailed Business Metrics & Winsorization',
      depth: 'concept',
      summary:
        'Why 1 whale customer wrecks t-tests, Winsorization vs. trimming, and a worked 10-order hand calculation.',
      terms: ['Heavy Tail', 'Winsorization', 'Trimmed Mean', 'Breakdown Point', 'Skewness'],
      slides: [
        {
          id: 'heavy-tail-primer',
          title: 'The Whale Outlier Problem in Revenue & Latency Metrics',
          subtitle: 'Winsorization vs. trimming vs. median defined cleanly',
          tag: 'Motivation & Vocab',
          fragments: 2,
          takeaway:
            'Winsorization caps extreme tails without dropping sample size n, trading tiny bias for huge variance reduction.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner lab-banner--warn">
                <span style={{ fontSize: '0.86rem' }}>
                  <strong>Motivating Case:</strong> In a B2B SaaS A/B test, 99.9% of signups spend
                  $0–$50/month, while one corporate procurement card accidentally lands in Control and
                  spends <strong>$180,000</strong>. One user inflates Control&apos;s sample variance
                  by 400&times; and makes Treatment look statistically worse by -$3.60/user!
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box">
                    <div className="panel-box-title">Winsorization (Clamping)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Replace values above the <MathFormula tex="q" />-th percentile (e.g., 99th) with
                      the threshold value <MathFormula tex="c = Q_{0.99}" /> itself:{' '}
                      <MathFormula tex="Y_i^{\text{win}} = \min(Y_i, c)" />. Keeps all{' '}
                      <MathFormula tex="n" /> observations!
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Trimming (Dropping)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Delete extreme observations above <MathFormula tex="c" /> completely.{' '}
                      <strong>Caution:</strong> if Treatment genuinely creates more power users,
                      dropping the top 1% of each arm differentially erases Treatment&apos;s best
                      customers!
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Breakdown Point</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Fraction of arbitrarily corrupted points an estimator can tolerate before
                      exploding. Sample Mean = <MathFormula tex="0\%" /> (1 point breaks it). Sample
                      Median = <MathFormula tex="50\%" />. <MathFormula tex="p" />-Winsorized Mean ={' '}
                      <MathFormula tex="1 - p" /> (e.g., 1% for 99th-pct cap).
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="Use a Pooled Pre-Fixed Cap Across Both Arms">
                  Never compute separate 99th-percentile caps per A/B arm—calculate one global cap{' '}
                  <MathFormula tex="c" /> from the <strong>pooled</strong> distribution (or historical
                  pre-experiment baseline) before comparing Treatment vs. Control.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Business metrics—revenue per user, API latency, session count, cart size—are almost
                always right-skewed and heavy-tailed (Pareto or Log-Normal rather than Gaussian). While
                the Central Limit Theorem guarantees the sample mean eventually becomes normal as{' '}
                <MathFormula tex="n \to \infty" />, finite samples with skewness &gt; 5 converge
                painfully slowly.
              </p>
              <p>
                Note the sharp practical advantage of <strong>Winsorization</strong> over{' '}
                <strong>Trimming</strong>: Winsorization preserves the randomized denominator{' '}
                <MathFormula tex="n" /> and still gives whales credit up to the cap{' '}
                <MathFormula tex="c" />, whereas trimming deletes them (re-introducing denominator
                selection bias if one arm has more heavy users).
              </p>
            </>
          ),
        },
        {
          id: 'winsorization-worked-table',
          title: 'Worked Example: 10 Orders Before & After 90%-Winsorization',
          subtitle: 'Hand calculation of raw mean, trimmed mean, median, and Winsorized mean',
          tag: 'Worked Math',
          fragments: 2,
          takeaway:
            'Capping a single $1,015 outlier at P90 ($35) cuts sample SD by 36x while keeping all n=10 orders.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Sorted Order Values (n = 10): [12, 15, 18, 20, 22, 24, 26, 28, 35, 1015]</div>
                <div className="kv-list">
                  <div className="kv-row">
                    <span>1. Raw Mean: (200 + 1,015) / 10</span>
                    <span className="mono" style={{ color: 'var(--danger)', fontWeight: 700 }}>$121.50 (SD = $314.0)</span>
                  </div>
                  <div className="kv-row">
                    <span>2. Sample Median (avg of 5th=22 &amp; 6th=24):</span>
                    <span className="mono">$23.00</span>
                  </div>
                  <Fragment index={1}>
                    <div className="kv-row">
                      <span>3. Top-10% Trimmed Mean (drop 1015, avg remaining 9):</span>
                      <span className="mono">200 / 9 = $22.22 (SD = $7.2)</span>
                    </div>
                  </Fragment>
                  <Fragment index={2}>
                    <div className="kv-row">
                      <span>4. Top-10% Winsorized Mean (clamp 1015 &rarr; 35, avg all 10):</span>
                      <span className="mono" style={{ color: 'var(--ok)', fontWeight: 700 }}>
                        (200 + 35) / 10 = $23.50 (SD = $8.0!)
                      </span>
                    </div>
                  </Fragment>
                </div>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Look at those numbers: replacing <code>$1,015</code> with the next-highest value{' '}
                <code>$35</code> lowers the sample standard deviation from <code>$314.0</code> down to{' '}
                <code>$8.0</code>—a nearly <strong>40&times;</strong> drop in standard error (and{' '}
                <strong>1,500&times;</strong> drop in required sample size{' '}
                <MathFormula tex="n \propto \sigma^2" />)!
              </p>
              <p>
                What if you cannot afford bias in total revenue? Use <strong>winsorized metrics for
                sensitivity/directionality</strong> alongside raw revenue sums, or use{' '}
                <strong>log-transformed spend</strong> <MathFormula tex="\ln(1+Y)" /> (understanding that
                mean of logs tests the geometric mean, not the arithmetic total!).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'simpson-berkson-ecological',
      number: '2.2.2',
      title: 'Simpson’s Paradox, Berkson’s Paradox & Ecological Fallacy',
      depth: 'internals',
      summary:
        'Three concrete numerical tables proving how aggregation and collider conditioning reverse real relationships, plus the interactive lab.',
      terms: ["Simpson's Paradox", "Berkson's Paradox", 'Ecological Fallacy', 'Confounder', 'Collider'],
      slides: [
        {
          id: 'paradoxes-vocab-primer',
          title: 'Three Aggregation Traps That Fool Senior Analysts',
          subtitle: 'Knowing which paradox is hitting you determines whether you should stratify or NOT',
          tag: 'Motivation & Vocab',
          fragments: 2,
          takeaway:
            'Simpson’s Paradox requires conditioning on a confounder; Berkson’s Paradox is caused BY conditioning on a collider!',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-3">
                <div className="panel-box">
                  <div className="panel-box-title">1. Simpson’s Paradox</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    A trend or lift appears in <strong>every subgroup</strong> (e.g., Desktop and
                    Mobile), yet <strong>reverses direction</strong> when subgroups are pooled together
                    due to unequal subgroup weights (confounding).
                  </p>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title">2. Berkson’s Paradox</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Two independent (or positively related) traits become{' '}
                    <strong>negatively correlated</strong> because you filtered/conditioned on a common
                    downstream outcome (a <em>collider</em>).
                  </p>
                </div>
                <div className="panel-box">
                  <div className="panel-box-title">3. Ecological Fallacy</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Inferring an <strong>individual-level</strong> correlation from{' '}
                    <strong>group-level</strong> averages (e.g., regions with higher average income
                    having higher churn, even when wealthy individuals churn less!).
                  </p>
                </div>
              </div>

              <Fragment index={1}>
                <Callout kind="invariant" title="Should You Always Disaggregate? NO!">
                  In <strong>Simpson&apos;s Paradox</strong>, whether you trust the subgroup table or
                  the pooled table depends on the causal graph! If <em>Segment</em> causes both
                  treatment assignment and outcome (confounder), stratify! If treatment causes the
                  subgroup (mediator, e.g., variant slows checkout causing users to shift into
                  &ldquo;support-ticket&rdquo; stratum), stratifying introduces bias!
                </Callout>
              </Fragment>

              <Fragment index={2}>
                <div className="lab-banner lab-banner--ok">
                  <span style={{ fontSize: '0.83rem' }}>
                    Next 3 slides: concrete small-number tables worked by hand for all three paradoxes,
                    followed by an interactive simulator.
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Many data scientists learn a dangerous rule of thumb: <em>&ldquo;Whenever Simpson&apos;s
                Paradox happens, trust the disaggregated numbers.&rdquo;</em> That is false half the
                time! Disaggregating by a <strong>pre-treatment confounder</strong> (like platform or
                hospital severity) is right; disaggregating by a <strong>post-treatment mediator</strong>{' '}
                or a <strong>collider</strong> (Berkson&apos;s Paradox) creates spurious bias.
              </p>
            </>
          ),
        },
        {
          id: 'simpson-worked-table',
          title: 'Worked Table 1: Simpson’s Paradox in Onboarding Completion',
          subtitle: 'Variant B beats Variant A in BOTH Easy and Hard tiers, yet loses overall',
          tag: 'Worked Table',
          fragments: 2,
          takeaway:
            'Because Variant B received 80% Hard users while Variant A received 80% Easy users, pooled completion flips from winning to losing.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Observational Rollout Data (1,000 Users per Variant)</div>
                <table className="state-trace-table">
                  <thead>
                    <tr>
                      <th>User Tier</th>
                      <th>Variant A (Legacy)</th>
                      <th>Variant B (New Flow)</th>
                      <th>Within-Tier Winner</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={{ fontWeight: 600 }}>Easy (Returning)</td>
                      <td className="mono">480 / 800 = 60.0%</td>
                      <td className="mono" style={{ color: 'var(--ok)', fontWeight: 700 }}>140 / 200 = 70.0%</td>
                      <td className="mono" style={{ color: 'var(--ok)' }}>B (+10 pp)</td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 600 }}>Hard (Cold New)</td>
                      <td className="mono">40 / 200 = 20.0%</td>
                      <td className="mono" style={{ color: 'var(--ok)', fontWeight: 700 }}>240 / 800 = 30.0%</td>
                      <td className="mono" style={{ color: 'var(--ok)' }}>B (+10 pp)</td>
                    </tr>
                    <Fragment index={1}>
                      <tr className="state-trace-row fault">
                        <td style={{ fontWeight: 700 }}>POOLED TOTAL</td>
                        <td className="mono" style={{ fontWeight: 700 }}>520 / 1,000 = 52.0%</td>
                        <td className="mono" style={{ color: 'var(--danger)', fontWeight: 700 }}>380 / 1,000 = 38.0%</td>
                        <td className="mono" style={{ color: 'var(--danger)' }}>A?! (-14 pp)</td>
                      </tr>
                    </Fragment>
                  </tbody>
                </table>
              </div>

              <Fragment index={2}>
                <div className="lab-banner lab-banner--ok">
                  <span style={{ fontSize: '0.84rem' }}>
                    <strong>Reweighting Fix:</strong> Assuming a 50/50 global population mix of Easy
                    and Hard users, Variant B&apos;s standardized completion is{' '}
                    <MathFormula tex="0.5(70\%) + 0.5(30\%) = 50.0\%" /> vs. Variant A&apos;s{' '}
                    <MathFormula tex="0.5(60\%) + 0.5(20\%) = 40.0\%" />—restoring the true{' '}
                    <strong>+10 pp</strong> win!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the arithmetic works: Variant B is literally +10 percentage points
                better inside <em>both</em> Easy (70% vs 60%) and Hard (30% vs 20%) cohorts. Yet
                because the rollout skewed 80% of Variant B into the Hard tier (where baseline is low),
                the pooled average reverses to 38% vs 52%.
              </p>
              <p>
                Whenever you see an aggregate reversal in an A/B test, suspect a{' '}
                <strong>Sample Ratio Mismatch (SRM)</strong> or broken traffic routing across segments
                immediately!
              </p>
            </>
          ),
        },
        {
          id: 'berkson-worked-slide',
          title: 'Worked Table 2: Berkson’s Paradox (Collider Bias)',
          subtitle: 'Why Price Value and UI Polish appear negatively correlated inside retained users',
          tag: 'Visual & Table',
          fragments: 2,
          takeaway:
            'Conditioning on a common effect (C = Retained OR Admitted OR Interviewed) induces negative correlation between independent causes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <BerksonColliderSvg />

              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Concrete 400-Product Population (Independent Price &amp; UI)</div>
                  <table className="state-trace-table">
                    <thead>
                      <tr>
                        <th>Segment (100 products each cell)</th>
                        <th>UI = Good (200)</th>
                        <th>UI = Bad (200)</th>
                        <th>Within-Row Rate</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600 }}>Price = Good (200)</td>
                        <td className="mono" style={{ color: 'var(--ok)' }}>100 (Retained)</td>
                        <td className="mono" style={{ color: 'var(--ok)' }}>100 (Retained)</td>
                        <td className="mono">50% Good UI</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600 }}>Price = Bad (200)</td>
                        <td className="mono" style={{ color: 'var(--ok)' }}>100 (Retained)</td>
                        <td className="mono" style={{ color: 'var(--text-faint)' }}>100 (CHURNED - Dropped!)</td>
                        <td className="mono" style={{ color: 'var(--danger)' }}>100% Good UI among retained!</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="lab-banner lab-banner--warn">
                  <span style={{ fontSize: '0.83rem' }}>
                    <strong>Hand Check:</strong> Overall, Good UI is 200/400 = 50% regardless of Price.
                    Among the 300 <em>Retained</em> products, Good Price has 100/200 = <strong>50%</strong>{' '}
                    Good UI, while Bad Price has 100/100 = <strong>100%</strong> Good UI—creating a
                    completely fake negative correlation!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Berkson&apos;s Paradox shows up everywhere in tech: hiring data (&ldquo;among hired
                engineers, GPA and coding test look negatively correlated because you rejected people low
                on both&rdquo;), recommendation feedback (&ldquo;among clicked ads, relevance and bid
                look negatively correlated&rdquo;), and churn analysis.
              </p>
              <p>
                The cure is exact: <strong>never analyze correlations inside a post-selection
                pool</strong> without modeling the full pre-selection population (or inverse-weighting
                for selection).
              </p>
            </>
          ),
        },
        {
          id: 'ecological-fallacy-table',
          title: 'Worked Table 3: Ecological Fallacy Across Two Districts',
          subtitle: 'Group-level correlation says +1.0 while individual-level correlation is negative',
          tag: 'Worked Table',
          fragments: 2,
          takeaway:
            'Aggregate regressions across zip codes, stores, or countries can have the OPPOSITE sign of individual user behavior.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Does Higher Individual Income Increase Subscription Churn?</div>
                <table className="state-trace-table">
                  <thead>
                    <tr>
                      <th>District</th>
                      <th>Low-Income Users (Churn)</th>
                      <th>High-Income Users (Churn)</th>
                      <th>District Avg Income</th>
                      <th>District Avg Churn</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={{ fontWeight: 600 }}>District North (Rural)</td>
                      <td className="mono">80 users ($30k, 10% churn)</td>
                      <td className="mono">20 users ($90k, 5% churn)</td>
                      <td className="mono">$42k</td>
                      <td className="mono" style={{ color: 'var(--ok)' }}>9.0%</td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 600 }}>District South (Metro)</td>
                      <td className="mono">20 users ($30k, 30% churn)</td>
                      <td className="mono">80 users ($90k, 20% churn)</td>
                      <td className="mono">$78k</td>
                      <td className="mono" style={{ color: 'var(--danger)' }}>22.0%</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Group-Level Regression vs. Individual Reality</div>
                  <div className="kv-list">
                    <div className="kv-row">
                      <span>Within District North: High-income vs. Low-income churn:</span>
                      <span className="mono" style={{ color: 'var(--ok)' }}>5% vs 10% (Wealthier users churn LESS)</span>
                    </div>
                    <div className="kv-row">
                      <span>Within District South: High-income vs. Low-income churn:</span>
                      <span className="mono" style={{ color: 'var(--ok)' }}>20% vs 30% (Wealthier users churn LESS)</span>
                    </div>
                    <div className="kv-row">
                      <span>Aggregate District Comparison ($78k vs $42k):</span>
                      <span className="mono" style={{ color: 'var(--danger)' }}>22.0% vs 9.0% (Higher-income city churns MORE!)</span>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="lab-banner lab-banner--warn">
                  <span style={{ fontSize: '0.84rem' }}>
                    <strong>Why It Flipped:</strong> District South has fierce local competition (high
                    baseline churn for everyone) AND more high-income residents. Concluding from city
                    aggregates that &ldquo;rich users churn more&rdquo; commits the{' '}
                    <strong>Ecological Fallacy</strong>.
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Whenever privacy or data granularity forces you to join census-tract or country-level
                tables (e.g., zip-code median income vs. zip-code churn), remember Robinson (1950):
                aggregate ecological correlations do not identify individual-level slopes unless strong
                homogeneity assumptions hold.
              </p>
            </>
          ),
        },
        {
          id: 'simpson-lab-check',
          title: 'Interactive Lab & Synthesis Check',
          subtitle: 'Trigger Simpson’s Paradox, clamp heavy tails, and test resampling',
          tag: 'Hands-On Lab',
          takeaway:
            'Adjust traffic skews in the lab to watch aggregate signs flip while within-stratum lifts stay unchanged.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SimpsonBootstrapLab />
              <CheckQuestion
                prompt="You notice that among users who filed at least one customer-support ticket, app crash frequency and feature-adoption score have correlation r = -0.35, even though both independently cause users to open tickets (Wait/Crash OR New-Feature Confusion -> Support Ticket). What explains r = -0.35?"
                options={[
                  { id: 'a', label: 'Simpson’s Paradox caused by time-zone differences' },
                  { id: 'b', label: 'Ecological Fallacy from aggregating tickets per user' },
                  { id: 'c', label: 'Heavy-tail outlier skew in ticket counts' },
                  {
                    id: 'd',
                    label: 'Berkson’s Paradox: filtering on the support-ticket collider induces negative correlation between independent causes',
                  },
                ]}
                correctId="d"
                explanation="Filing a support ticket is a collider caused by either app crashes OR confusion from adopting new features. Conditioning only on ticket-filers creates an artificial negative correlation: if a ticket-filer had zero crashes, they probably had confusion from adopting new features (and vice versa)."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Try all three tabs in the lab above: in Tab 1, sweep Treatment Mobile share from 20% up to
                85% to pinpoint the exact crossover threshold where Simpson&apos;s Paradox flips the sign;
                in Tab 2, drag the whale order to $2,500 and toggle P90 Winsorization; in Tab 3, preview
                bootstrap confidence intervals and permutation p-values before reading Topic 2.3.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
