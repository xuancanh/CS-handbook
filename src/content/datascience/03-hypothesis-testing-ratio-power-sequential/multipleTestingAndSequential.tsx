import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';
import { SequentialMsprtPowerLab } from './labs/SequentialMsprtPowerLab';

function SequentialBoundariesSvg() {
  return (
    <svg
      viewBox="0 0 820 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of fixed-horizon z=1.96 peeking failure, O'Brien-Fleming group sequential boundary, and always-valid mSPRT boundary"
    >
      {/* Left: Z-score boundary comparison */}
      <rect x="14" y="10" width="466" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="247" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        A. Critical |Z|-Boundary Across Experiment Progress (t = n / N_max)
      </text>

      {/* Axes */}
      <line x1="56" y1="168" x2="452" y2="168" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="56" y1="48" x2="56" y2="168" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="254" y="190" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Information Fraction t (25% -&gt; 50% -&gt; 75% -&gt; 100%)
      </text>

      {/* Naive fixed 1.96 (Red) */}
      <line x1="56" y1="136" x2="452" y2="136" stroke="var(--danger)" strokeWidth="2" strokeDasharray="5 3" />
      <text x="448" y="131" textAnchor="end" fontSize="8.8" fontWeight="700" fill="var(--danger)">
        Naive Peeking (z=1.96 -&gt; ~25% FPR!)
      </text>

      {/* O'Brien-Fleming (Teal) */}
      <path d="M 85 56 Q 170 98 265 118 T 452 132" fill="none" stroke="var(--teal)" strokeWidth="2.3" />
      <text x="150" y="72" fontSize="8.8" fontWeight="700" fill="var(--teal)">
        O&apos;Brien–Fleming (K=4 fixed looks)
      </text>

      {/* Always-Valid mSPRT (Purple) */}
      <path d="M 65 64 Q 160 88 265 104 T 452 117" fill="none" stroke="var(--purple)" strokeWidth="2.3" />
      <text x="330" y="96" fontSize="8.8" fontWeight="700" fill="var(--purple)">
        mSPRT (anytime-valid, continuous!)
      </text>

      {/* Right: Summary rules */}
      <rect x="494" y="10" width="312" height="198" rx="10" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="650" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        B. Choosing the Sequential Protocol
      </text>
      <text x="512" y="60" fontSize="9.5" fontWeight="700" fill="var(--danger)">
        1. Fixed-Horizon (p &lt; 0.05)
      </text>
      <text x="512" y="76" fontSize="8.8" fill="var(--text-secondary)">
        Look ONCE at pre-set N. Peeking ruins α.
      </text>
      <text x="512" y="104" fontSize="9.5" fontWeight="700" fill="var(--teal)">
        2. Group Sequential (OBF / Pocock)
      </text>
      <text x="512" y="120" fontSize="8.8" fill="var(--text-secondary)">
        K scheduled looks via α-spending; strict N_max.
      </text>
      <text x="512" y="148" fontSize="9.5" fontWeight="700" fill="var(--purple)">
        3. Always-Valid mSPRT / E-Values
      </text>
      <text x="512" y="164" fontSize="8.8" fill="var(--text-secondary)">
        Peek every minute, stop whenever Λ_n &ge; 1/α,
      </text>
      <text x="512" y="179" fontSize="8.8" fill="var(--text-secondary)">
        or extend N infinitely with P_H0(∃n: reject) &le; α!
      </text>
    </svg>
  );
}

export const multipleTestingSequentialTopic: Topic = {
  id: 'multiple-testing-and-sequential',
  number: '3.2',
  title: 'Multiple Testing (Bonferroni vs. BH) & Sequential mSPRT',
  summary:
    'Controlling Family-Wise Error Rate vs. False Discovery Rate across metrics, why peeking breaks p-values, Group Sequential boundaries, and always-valid mSPRT.',
  status: 'ready',
  sections: [
    {
      id: 'fwer-bonferroni-fdr-bh',
      number: '3.2.1',
      title: 'Multiple Testing: FWER (Bonferroni) vs. FDR (Benjamini–Hochberg)',
      depth: 'concept',
      summary:
        'Why testing 20 metrics makes false alarms almost guaranteed, and a concrete 5-hypothesis hand table comparing Bonferroni vs. BH.',
      terms: ['FWER', 'FDR', 'Bonferroni Correction', 'Benjamini–Hochberg (BH)', 'q-value'],
      slides: [
        {
          id: 'multiple-testing-primer',
          title: 'The 20-Metric Dashboard Trap: Why False Discoveries Multiply',
          subtitle: 'FWER vs. FDR and Bonferroni vs. Benjamini–Hochberg defined cleanly',
          tag: 'Motivation & Vocab',
          fragments: 2,
          takeaway:
            'Bonferroni guards against ANY false positive (FWER); Benjamini–Hochberg guards the EXPECTED PROPORTION of false positives (FDR), preserving far more power.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner lab-banner--warn">
                <span style={{ fontSize: '0.86rem' }}>
                  <strong>Motivating Math:</strong> You ship an A/A test (zero real effect) and check{' '}
                  <MathFormula tex="m = 20" /> independent metrics at <MathFormula tex="\alpha = 0.05" />.
                  Probability of at least one false alarm is{' '}
                  <MathFormula tex="1 - (1 - 0.05)^{20} = 1 - 0.358 = \mathbf{64.2\%}" />!
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">FWER &amp; Bonferroni</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Family-Wise Error Rate (FWER):</strong>{' '}
                      <MathFormula tex="P(\text{at least 1 false positive among } m \text{ tests})" />.
                      <br />
                      <strong>Bonferroni:</strong> Reject only if{' '}
                      <MathFormula tex="p_i \le \alpha / m" />. Ultra-safe (no independence needed),
                      but destroys statistical power when <MathFormula tex="m" /> is 20 or 1,000.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">FDR &amp; Benjamini–Hochberg (BH)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>False Discovery Rate (FDR):</strong>{' '}
                      <MathFormula tex="\mathbb{E}[V / \max(R, 1)]" /> — expected share of false
                      positives (<MathFormula tex="V" />) among all rejected discoveries (
                      <MathFormula tex="R" />).
                      <br />
                      <strong>BH Procedure:</strong> Sort <MathFormula tex="p_{(1)} \le \dots \le p_{(m)}" />,
                      find largest <MathFormula tex="k" /> with{' '}
                      <MathFormula tex="p_{(k)} \le \frac{k}{m}\alpha" />, and reject{' '}
                      <MathFormula tex="1\dots k" />!
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="When to Use FWER vs. FDR">
                  Use <strong>FWER (Bonferroni / Holm)</strong> for high-stakes confirmatory claims or
                  regulatory approval where even <em>one</em> false launch is unacceptable. Use{' '}
                  <strong>FDR (BH)</strong> for exploratory screening across 20–500 segments, features,
                  or secondary metrics where tolerating 5–10% false leads among discoveries unlocks
                  dramatically higher recall.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Think of the contrast between FWER and FDR in plain product terms: if you screen 100
                potential ranking features and find 20 promising ones, tolerating 1 false lead out of
                20 (5% FDR) is totally worthwhile if you keep 19 true winners. Bonferroni would test every
                feature at <MathFormula tex="0.05 / 100 = 0.0005" /> and throw away 15 of the 19 winners!
              </p>
              <p>
                Also note <strong>Holm–Bonferroni</strong>: a uniformly strictly more powerful step-down
                upgrade to plain Bonferroni (<MathFormula tex="p_{(k)} \le \alpha / (m - k + 1)" />) that
                still controls FWER under arbitrary dependence.
              </p>
            </>
          ),
        },
        {
          id: 'bh-worked-table',
          title: 'Worked Example: 5 Metrics Under Bonferroni vs. Benjamini–Hochberg',
          subtitle: 'Step-by-step ranking and rejection at α = 0.10',
          tag: 'Worked Table',
          fragments: 2,
          takeaway:
            'Always walk BACKWARD from k=m down to k=1 in BH—reject everything up to the LARGEST k passing p_(k) <= (k/m)·α.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Sorted p-values Across m = 5 Metrics (Target Level = 0.10)</div>
                <table className="state-trace-table">
                  <thead>
                    <tr>
                      <th>Rank k</th>
                      <th>Metric</th>
                      <th>Observed p_(k)</th>
                      <th>Bonferroni (0.10/5 = 0.020)</th>
                      <th>BH Cutoff (k/5)·0.10</th>
                      <th>BH Decision</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="mono">1</td>
                      <td>Checkout Conv</td>
                      <td className="mono">0.008</td>
                      <td className="mono" style={{ color: 'var(--ok)' }}>REJECT (0.008 &le; 0.020)</td>
                      <td className="mono">0.020</td>
                      <td className="mono" style={{ color: 'var(--ok)' }}>REJECT (k &le; 3)</td>
                    </tr>
                    <tr>
                      <td className="mono">2</td>
                      <td>Cart Add Rate</td>
                      <td className="mono">0.025</td>
                      <td className="mono" style={{ color: 'var(--text-muted)' }}>Keep (0.025 &gt; 0.020)</td>
                      <td className="mono">0.040</td>
                      <td className="mono" style={{ color: 'var(--ok)' }}>REJECT (k &le; 3)</td>
                    </tr>
                    <tr className="state-trace-row changed">
                      <td className="mono">3</td>
                      <td>Repeat 7d</td>
                      <td className="mono">0.055</td>
                      <td className="mono" style={{ color: 'var(--text-muted)' }}>Keep</td>
                      <td className="mono">0.060</td>
                      <td className="mono" style={{ color: 'var(--ok)', fontWeight: 700 }}>REJECT (0.055 &le; 0.060!)</td>
                    </tr>
                    <tr>
                      <td className="mono">4</td>
                      <td>Page Depth</td>
                      <td className="mono">0.120</td>
                      <td className="mono" style={{ color: 'var(--text-muted)' }}>Keep</td>
                      <td className="mono">0.080</td>
                      <td className="mono" style={{ color: 'var(--text-muted)' }}>Keep</td>
                    </tr>
                    <tr>
                      <td className="mono">5</td>
                      <td>Support Tickets</td>
                      <td className="mono">0.410</td>
                      <td className="mono" style={{ color: 'var(--text-muted)' }}>Keep</td>
                      <td className="mono">0.100</td>
                      <td className="mono" style={{ color: 'var(--text-muted)' }}>Keep</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">The Step-Up Subtlety (What If Rank 2 Had p = 0.045?)</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Even if rank 2 (<MathFormula tex="0.045 > 0.040" />) failed its own line, because
                    rank 3 (<MathFormula tex="0.055 \le 0.060" />) passes, BH rejects{' '}
                    <strong>ALL ranks 1, 2, and 3</strong>! That is why BH is called a{' '}
                    <strong>step-up</strong> procedure (scan from largest <MathFormula tex="k" /> down).
                  </p>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="lab-banner lab-banner--ok">
                  <span style={{ fontSize: '0.83rem' }}>
                    <strong>Result:</strong> Bonferroni rejects only 1 metric (<code>Checkout Conv</code>).
                    Benjamini–Hochberg rejects 3 metrics (<code>Checkout Conv</code>,{' '}
                    <code>Cart Add</code>, <code>Repeat 7d</code>) while guaranteeing expected FDR{' '}
                    <MathFormula tex="\le 10\%" />.
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice also how <strong>q-values</strong> (Storey 2002) work: the BH-adjusted p-value (or
                q-value) for metric <MathFormula tex="k" /> is the smallest FDR threshold{' '}
                <MathFormula tex="\alpha" /> at which metric <MathFormula tex="k" /> would be rejected:{' '}
                <MathFormula tex="q_{(k)} = \min_{j \ge k} \min\!\left(1, \frac{m}{j} p_{(j)}\right)" />.
                Remember the caveat: standard BH assumes independence or positive regression dependence
                (PRDS); for arbitrary negative correlations, use Benjamini–Yekutieli (divide by{' '}
                <MathFormula tex="\sum_{j=1}^m 1/j \approx \ln m" />).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'peeking-group-seq-msprt',
      number: '3.2.2',
      title: 'Peeking, Group Sequential Boundaries & Always-Valid mSPRT',
      depth: 'sota',
      summary:
        'Why peeking inflates Type I error, O’Brien–Fleming alpha-spending vs. Johari et al. mSPRT mixture likelihood ratios, e-values, and the interactive lab.',
      terms: ['Peeking Problem', 'Group Sequential Testing', "O'Brien-Fleming", 'mSPRT', 'Always-Valid P-value', 'E-value'],
      slides: [
        {
          id: 'peeking-and-sequential-primer',
          title: 'The Peeking Problem & Anytime-Valid Inference',
          subtitle: 'Why checking your A/B dashboard daily breaks fixed-horizon p-values',
          tag: 'Motivation & Vocab',
          fragments: 2,
          takeaway:
            'Under H0, a cumulative sample mean is a random walk that repeatedly drifts across ±1.96·SE if you check it every day.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner lab-banner--danger">
                <span style={{ fontSize: '0.86rem' }}>
                  <strong>Peeking Inflation:</strong> Checking a fixed-horizon <MathFormula tex="p < 0.05" />{' '}
                  test daily for 14 days and stopping early if significant pushes actual false-positive
                  rate from <strong>5%</strong> to <strong>~20–25%</strong>—even though every single
                  daily check looks valid in isolation!
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Group Sequential (GSD / Alpha-Spending)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Used in clinical trials &amp; high-power tech platforms: fix a maximum sample size{' '}
                      <MathFormula tex="N_{\max}" /> and <MathFormula tex="K" /> checkpoints (e.g., 4
                      weekly looks). <strong>O&apos;Brien–Fleming</strong> spends almost zero{' '}
                      <MathFormula tex="\alpha" /> early (<MathFormula tex="|Z| > 4.0" /> at 25% data)
                      so the final boundary stays near <MathFormula tex="2.02" />.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Always-Valid mSPRT (Johari et al., 2017/2022)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>Mixture Sequential Probability Ratio Test:</strong> Integrates the
                      likelihood ratio over a zero-mean Gaussian mixing prior{' '}
                      <MathFormula tex="\theta \sim \mathcal{N}(0, \tau^2)" />. Because{' '}
                      <MathFormula tex="\Lambda_n" /> is a nonnegative <strong>martingale</strong>{' '}
                      with <MathFormula tex="\mathbb{E}_{H_0}[\Lambda_n]=1" />, Ville&apos;s inequality
                      guarantees <MathFormula tex="P_{H_0}(\exists n \ge 1 : \Lambda_n \ge 1/\alpha) \le \alpha" />!
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Always-Valid P-value Definition</div>
                  <MathFormula
                    tex={String.raw`p^{\text{seq}}_n = \min_{k \le n} \frac{1}{\Lambda_k} \quad \text{satisfies } P_{H_0}\!\left(\exists n \ge 1 : p^{\text{seq}}_n \le \alpha\right) \le \alpha \;\; \forall \text{ stopping rules!}`}
                    display
                  />
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the operational superpower of <strong>mSPRT / Always-Valid Inference</strong>: in
                Group Sequential Testing (O&apos;Brien–Fleming or Lan–DeMets alpha spending), you still
                have to commit to a rigid <MathFormula tex="N_{\max}" /> upfront—you cannot extend an
                inconclusive test another week without breaking the math.
              </p>
              <p>
                With <strong>mSPRT</strong> (used by Optimizely, Statsig, and modern experimentation
                platforms), you can peek continuously, stop early for big wins or guardrail disasters, OR
                keep collecting traffic indefinitely—with strict <MathFormula tex="\le 5\%" /> false
                positive control across all stopping times. The cost is a slightly wider boundary (~15–25%
                more samples needed for small effects near the fixed horizon).
              </p>
            </>
          ),
        },
        {
          id: 'sequential-boundaries-svg',
          title: 'Visualizing Fixed vs. Group Sequential vs. mSPRT Boundaries',
          subtitle: 'How critical thresholds tighten early so cumulative Type I error stays <= 5%',
          tag: 'Visual Model',
          takeaway:
            'Always-valid methods trade stricter early thresholds for complete freedom over when you stop or extend.',
          visual: <SequentialBoundariesSvg />,
          notes: (
            <>
              <p>
                Compare the three trajectories on the left graph: the dashed red line (<code>z=1.96</code>)
                stays flat across all looks, letting random early excursions trigger false ships.
                O&apos;Brien–Fleming starts very strict (around <code>z=4.0</code> at 25% data) and
                relaxes almost to <code>2.0</code> at the end, while mSPRT enforces an anytime-valid
                envelope that never exhausts its alpha budget even past <MathFormula tex="t=100\%" />.
              </p>
            </>
          ),
        },
        {
          id: 'msprt-worked-formula',
          title: 'Worked mSPRT Calculation & 2024–2026 E-Value Martingales',
          subtitle: 'Evaluating Λ_n step-by-step and modern anytime-valid confidence sequences',
          tag: 'Derivation & SOTA',
          fragments: 2,
          takeaway:
            'Plug sample variance V_n = σ²/n and mixing scale τ² directly into Λ_n; reject whenever Λ_n >= 1/α = 20.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="Normal mSPRT Mixture Likelihood Ratio & Numerical Check"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Closed-form normal mSPRT test statistic Λ_n',
                    tex: String.raw`\Lambda_n = \sqrt{\frac{V_n}{V_n + \tau^2}} \exp\!\left(\frac{\hat{\Delta}_n^2 \, \tau^2}{2 V_n (V_n + \tau^2)}\right), \quad V_n = \frac{\sigma_{\text{diff}}^2}{n}`,
                    note: 'Here Δ̂_n is the observed mean difference after n pairs, V_n is its squared SE, and τ² is the prior mixing variance on plausible effect sizes.',
                  },
                  {
                    label: 'Worked Check at n = 1,000 (σ² = 1, V_n = 0.001, τ² = 0.04, Δ̂_n = +0.12)',
                    tex: String.raw`\Lambda_{1000} = \sqrt{\frac{0.001}{0.041}} \exp\!\left(\frac{0.0144 \times 0.04}{2(0.001)(0.041)}\right) = 0.156 \cdot e^{7.024} = 0.156 \times 1{,}123 = \mathbf{175.3} \ge 20`,
                    note: 'Always-valid p-value = 1 / 175.3 = 0.0057 <= 0.05 -> Safe to stop and ship immediately!',
                  },
                ]}
              />

              <Fragment index={1}>
                <Callout kind="research" title="2024–2026 SOTA: E-Values, Betting Martingales &amp; Asymmetric Confidence Sequences">
                  Waudby-Smith &amp; Ramdas (2024) and Grünwald et al. popularized{' '}
                  <strong>distribution-free betting martingales</strong> and{' '}
                  <strong>Asymptotic Confidence Sequences (AsympCS)</strong> that achieve mSPRT-style
                  anytime validity on bounded or heavy-tailed non-Gaussian metrics without assuming known
                  variance <MathFormula tex="\sigma^2" /> upfront—and allow multiplying e-values across
                  experiments cleanly!
                </Callout>
              </Fragment>

              <Fragment index={2}>
                <div className="lab-banner lab-banner--ok">
                  <span style={{ fontSize: '0.83rem' }}>
                    Notice the shrinkage penalty <MathFormula tex="\sqrt{V_n / (V_n + \tau^2)}" />:
                    if you pick <MathFormula tex="\tau^2" /> far larger than realistic lifts,{' '}
                    <MathFormula tex="\Lambda_n" /> takes longer to climb. Tune <MathFormula tex="\tau" />{' '}
                    around historical effect sizes!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how fast the calculation is: <MathFormula tex="\Lambda_n" /> only needs the
                running difference <MathFormula tex="\hat{\Delta}_n" /> and its squared standard error{' '}
                <MathFormula tex="V_n" />—meaning it combines seamlessly with Delta Method ratio SEs and
                CUPED variance reduction!
              </p>
            </>
          ),
        },
        {
          id: 'sequential-lab-check',
          title: 'Interactive Lab & Synthesis Check',
          subtitle: 'Watch naive peeking trigger false alarms under H0 while mSPRT holds',
          tag: 'Hands-On Lab',
          takeaway:
            'Click "New Stream" in the Peeking vs. mSPRT tab under H0 True to observe naive daily peeking misfire.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SequentialMsprtPowerLab />
              <CheckQuestion
                prompt="A PM checks a 30-day experiment every morning using a standard two-sample z-test (reject if p < 0.05) and plans to ship the moment p dips below 0.05. Meanwhile, the platform also logs an mSPRT always-valid p-value. On Day 6, standard p = 0.032 while always-valid mSPRT p = 0.14. What should you do?"
                options={[
                  {
                    id: 'a',
                    label: 'Ship immediately because standard p = 0.032 is below 0.05',
                  },
                  {
                    id: 'b',
                    label: 'Apply Bonferroni across 20 metrics to lower the standard p-value',
                  },
                  {
                    id: 'c',
                    label: 'Wait—do NOT stop early on the unadjusted daily p = 0.032; wait until either the always-valid mSPRT p <= 0.05 or the pre-registered fixed horizon arrives',
                  },
                  {
                    id: 'd',
                    label: 'Switch from a two-sided test to a one-sided test on Day 6 so mSPRT drops below 0.05',
                  },
                ]}
                correctId="c"
                explanation="Unadjusted daily peeking inflates Type I error dramatically (~20-30%). On Day 6, standard p = 0.032 has not cleared the anytime-valid mSPRT boundary (mSPRT p = 0.14 > 0.05). Wait until the always-valid boundary is crossed or the pre-committed fixed sample size is reached—and never switch from two-sided to one-sided after peeking!"
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Spend a minute on all three tabs of the interactive lab above: toggle between{' '}
                <code>H0 True</code> and <code>H1 True</code> on the Peeking vs. mSPRT tab and click{' '}
                <code>New Stream</code> a few times to see firsthand how often naive daily{' '}
                <MathFormula tex="p < 0.05" /> fires falsely under zero true lift compared to mSPRT.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
