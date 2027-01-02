import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  MathFormula,
} from '@/primitives';
import { AiEvalKappaCiLab } from './labs/AiEvalKappaCiLab';

function UncertaintyAndMemoSvg() {
  return (
    <svg
      viewBox="0 0 820 215"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of misleading point estimates vs quantile dotplots and the 6-part Staff Decision Memo anatomy"
    >
      {/* Left: Uncertainty Visual Encodings */}
      <rect x="14" y="10" width="388" height="195" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="31" fontSize="11" fontWeight="700" fill="var(--accent)">
        A. Communicating Uncertainty Honestly (Quantile Dotplots)
      </text>
      <text x="30" y="45" fontSize="8.8" fill="var(--text-muted)">
        Discrete probability dots prevent &quot;within-the-bar&quot; binary cliff bias
      </text>

      {/* Bad bar chart */}
      <rect x="30" y="58" width="166" height="68" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="113" y="75" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--danger)">
        Misleading Point Bar + Whisker
      </text>
      <rect x="86" y="84" width="54" height="34" fill="var(--danger)" fillOpacity="0.35" stroke="var(--danger)" />
      <line x1="113" y1="78" x2="113" y2="96" stroke="var(--text)" strokeWidth="1.8" />
      <text x="113" y="112" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">+2.1% (±2.4%)</text>

      {/* Good Quantile Dotplot */}
      <rect x="208" y="58" width="180" height="68" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="298" y="75" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        20-Dot Quantile Dotplot (5% each)
      </text>
      <line x1="256" y1="82" x2="256" y2="122" stroke="var(--warn)" strokeWidth="1.4" strokeDasharray="3 2" />
      <text x="256" y="120" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--warn)">0%</text>
      {/* Dots distributed across 0 crossing */}
      {[
        [232, 108], [244, 108], [244, 99], [256, 108], [256, 99], [268, 108], [268, 99], [268, 90],
        [280, 108], [280, 99], [280, 90], [292, 108], [292, 99], [292, 90], [304, 108], [304, 99],
        [316, 108], [316, 99], [328, 108], [340, 108],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="3.4" fill={cx <= 256 ? 'var(--danger)' : 'var(--ok)'} />
      ))}

      <rect x="30" y="136" width="358" height="56" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="209" y="154" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--text)">
        Executive Takeaway: &quot;80% chance of gain, 20% risk of harm&quot;
      </text>
      <text x="209" y="170" textAnchor="middle" fontSize="8.1" fill="var(--text-secondary)">
        Clearly separates CI (mean uncertainty) from Prediction Interval (next unit)!
      </text>
      <text x="209" y="183" textAnchor="middle" fontSize="8.1" fill="var(--text-secondary)">
        Matches real-world risk tolerance &amp; reversibility.
      </text>

      {/* Right: 6-Part Staff Decision Memo */}
      <rect x="418" y="10" width="388" height="195" rx="10" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="434" y="31" fontSize="11" fontWeight="700" fill="var(--teal)">
        B. Anatomy of a Staff / Principal Decision Memo
      </text>
      {[
        { y: 46, num: '1', title: 'Decision & Pre-Committed Rule', desc: 'Exact launch/kill choice + OEC & guardrail thresholds' },
        { y: 72, num: '2', title: 'Methodology & Causal Assumptions', desc: 'Design (RCT/DID/eval), SRM audit, identification threats' },
        { y: 98, num: '3', title: 'Results With Uncertainty & Sensitivity', desc: 'Point + 95% CI, practical MDE, subgroup & prior sensitivity' },
        { y: 124, num: '4', title: 'Expected-Value & Reversibility Trade-Off', desc: 'Two-way door vs. one-way door + downside tail loss' },
        { y: 150, num: '5', title: 'Clear Recommendation + Dissenting Risks', desc: 'Direct call ("Hold 7d" / "Ship 10%") + falsification criteria' },
        { y: 176, num: '6', title: 'Monitoring & Provenance Link', desc: 'Post-launch guardrails + Quarto snapshot/commit SHA' },
      ].map((r) => (
        <g key={r.num}>
          <rect x="432" y={r.y} width="360" height="22" rx="4" fill="var(--teal-soft)" stroke="var(--teal-border)" />
          <text x="442" y={r.y + 14.5} fontSize="8.5" fontWeight="700" fill="var(--teal)">
            {r.num}. {r.title}:
          </text>
          <text x="614" y={r.y + 14.5} fontSize="8" fill="var(--text-secondary)">
            {r.desc.slice(0, 38)}
          </text>
        </g>
      ))}
    </svg>
  );
}

export const uncertaintyCommsMemosAndLabTopic: Topic = {
  id: 'ds-08-uncertainty-memos-lab',
  number: '8.2',
  title: 'Communicating Uncertainty, Staff Decision Memos & AI Eval Lab',
  summary:
    'Honest uncertainty visualization (Quantile Dotplots, HOPs, CI vs. Prediction vs. Credible Intervals), Staff/Principal Decision Memos and Blameless Analytics Postmortems, avoiding HARKing & file-drawer bias, and the interactive AiEvalKappaCiLab.',
  status: 'ready',
  sections: [
    {
      id: 'ds-08-uncertainty-memos',
      number: '8.2.1',
      title: 'Communicating Uncertainty, Staff Decision Memos & Postmortems',
      depth: 'internals',
      summary:
        'Why executives misinterpret p-values and error bars, how Quantile Dotplots and structured Decision Memos drive better product bets, and how to write Blameless Analytics Postmortems when metrics break.',
      prerequisites: ['Section 8.1.1 (Reproducibility)', 'Section 8.1.2 (AI Eval Statistics)'],
      terms: [
        'Confidence vs. Prediction vs. Credible Intervals',
        'Quantile Dotplot & HOPs',
        'Staff Decision Memo',
        'Blameless Analytics Postmortem',
        'HARKing & File-Drawer Bias',
      ],
      slides: [
        {
          id: 'ds-08-comms-primer',
          title: 'Why Smart Leaders Misread Error Bars: Uncertainty Primer',
          subtitle:
            'Distinguishing parameter uncertainty from individual prediction variance and replacing false binary p < 0.05 cliffs',
          tag: 'Internals · Primer',
          fragments: 2,
          takeaway:
            'A 95% Confidence Interval bounds the unknown population mean, a Prediction Interval bounds a single future outcome, and Quantile Dotplots translate intervals into intuitive odds.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                <div className="panel-box-title">Motivating Problem: &quot;Is the Lift +2.1% or Zero?&quot;</div>
                <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                  Your memo says "Revenue lift = +2.1% (<MathFormula tex="p = 0.08" />, 95% CI <MathFormula tex="[-0.3\%, +4.5\%]" />)".
                  A VP asks: "So did it fail, or is it +2.1%?" A rigid <MathFormula tex="p < 0.05" /> binary rule throws away
                  huge expected value if shipping is cheap and reversible—while hiding downside risk if shipping breaks billing!
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Three Intervals You Must Never Confuse</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Confidence Interval (Frequentist):</strong> Under repeated sampling, 95% of intervals contain
                        the true fixed parameter <MathFormula tex="\theta" />. Shrinks to 0 as <MathFormula tex="n \to \infty" />.
                      </li>
                      <li>
                        <strong>Credible Interval (Bayesian):</strong> Given observed data &amp; prior, there is a 95%
                        posterior probability <MathFormula tex="\theta" /> lies inside <MathFormula tex="[L, U]" />.
                      </li>
                      <li>
                        <strong>Prediction Interval (Future Unit):</strong> Bounds where a <em>single future user/day</em>{' '}
                        <MathFormula tex="Y_{n+1}" /> lands—stays wide (<MathFormula tex="\pm 1.96\sigma" />) even as{' '}
                        <MathFormula tex="n \to \infty" />!
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      2. Honest Visual &amp; Memo Primitives
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <li>
                        <strong>Quantile Dotplots (Kay et al. 2016):</strong> Renders 20 discrete dots representing 5% chunks of
                        the predictive/posterior distribution—executives read frequencies ("16 of 20 dots &gt; 0") accurately!
                      </li>
                      <li>
                        <strong>Staff Decision Memo:</strong> Replaces "here are 12 charts" with an explicit decision question,
                        pre-committed OEC/guardrails, sensitivity bounds, and expected-value recommendation.
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how powerful <strong>statistical vs. practical significance</strong> framing is inside a memo: a{' '}
                <MathFormula tex="+0.04\%" /> lift with <MathFormula tex="p = 10^{-6}" /> on 10M users is statistically
                significant yet practically irrelevant if engineering maintenance costs $200k/year; conversely, a{' '}
                <MathFormula tex="+2.1\%" /> lift (<MathFormula tex="p = 0.08" />) on a zero-cost reversible copy change has
                strongly positive expected value!
              </p>
            </>
          ),
          terms: [
            'Confidence vs. Prediction vs. Credible Intervals',
            'Quantile Dotplot & HOPs',
            'Staff Decision Memo',
          ],
        },
        {
          id: 'ds-08-memo-svg',
          title: 'Visualizing Uncertainty Encodings & the 6-Part Staff Decision Memo',
          subtitle:
            'Replacing misleading bar-and-whisker charts with Quantile Dotplots and structuring executive-ready memos',
          tag: 'Internals · Visual',
          takeaway:
            'Good decision memos surface assumptions, downside tail risk, reversibility, and falsification criteria right alongside the headline recommendation.',
          visual: <UncertaintyAndMemoSvg />,
          notes: (
            <>
              <p>
                Walk through Panel A and Panel B:
              </p>
              <ul>
                <li>
                  <strong>Panel A (Quantile Dotplot):</strong> Studies in HCI (Fernandes, Kay et al.) show readers mentally
                  treat solid bars as "the true number is inside the shaded bar" (within-the-bar bias). Showing 20 discrete
                  dots makes the 20% probability of negative lift immediately visible!
                </li>
                <li>
                  <strong>Panel B (6-Part Memo):</strong> Notice Section 1 starts with the <em>Decision &amp; Pre-Committed Rule</em>{' '}
                  (BLUF — Bottom Line Up Front), not 3 pages of SQL background! And Section 6 links the exact Quarto
                  provenance manifest so any teammate can verify every number.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'ds-08-memo-postmortem-case',
          title: 'Worked Case Study: Decision Memo Critique & Blameless Postmortem',
          subtitle:
            'Comparing a misleading ship recommendation against a Staff Decision Memo and writing a root-cause analytics postmortem',
          tag: 'Internals · Case Study',
          fragments: 2,
          takeaway:
            'A Blameless Analytics Postmortem fixes systemic gaps (missing SRM gates, unpinned snapshots, missing data contracts)—never blaming an analyst for human error.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">A. Flawed Email vs. Staff Decision Memo</div>
                    <p style={{ margin: '0 0 0.35rem', fontSize: '0.78rem', color: 'var(--danger)' }}>
                      <strong>Flawed Slack Msg:</strong> &quot;Model v2 got +2.1% revenue (p=0.04) across 15 segments, and
                      users aged 25–34 jumped +6.4%! Ship today!&quot; (Hides: 14 other metrics were flat, SRM p=0.004,
                      and +6.4% came from post-hoc subgroup fishing!).
                    </p>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--ok)', lineHeight: 1.5 }}>
                      <strong>Staff Memo Upgrade:</strong><br />
                      • <em>Decision:</em> <strong>HOLD 7 DAYS</strong> (do not ship globally).<br />
                      • <em>OEC &amp; Guardrails:</em> Revenue +2.1% [−0.2%, +4.4%], Latency +95ms (breaches +50ms guardrail),
                      SRM <MathFormula tex="p = 0.004" /> on Android v12.<br />
                      • <em>Next Action:</em> Fix Android logging bug, re-run 7-day clean test.
                    </p>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      B. 5-Section Blameless Analytics Postmortem
                    </div>
                    <ol style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.52 }}>
                      <li>
                        <strong>Impact &amp; Timeline:</strong> Q2 Marketing Attribution report overstated Paid Search ROAS by
                        2.3× for 11 days, shifting $180k ad spend.
                      </li>
                      <li>
                        <strong>Root Cause:</strong> Upstream iOS privacy tag dropped <code>utm_source</code>, inflating
                        unattributed Organic baseline and biasing DID control trend.
                      </li>
                      <li>
                        <strong>Detection Gap:</strong> No automated null-rate alert on <code>utm_source</code> before weekly
                        Quarto render.
                      </li>
                      <li>
                        <strong>Systemic Fixes (Owned &amp; Dated):</strong> (a) Add data contract failing build if{' '}
                        <code>utm_source</code> NULL &gt; 3%; (b) pin snapshot digest in report header.
                      </li>
                      <li>
                        <strong>Lessons:</strong> Make silent telemetry breaks loud at ingestion, not in board decks.
                      </li>
                    </ol>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how a <strong>Blameless Postmortem</strong> mirrors SRE incident reviews: it assumes the engineer/analyst
                acted reasonably with the tools available, and focuses 100% on <em>what systemic guardrail was missing</em>{' '}
                (missing contract, missing SRM gate, missing multiple-testing adjustment) so the entire organization becomes
                safer.
              </p>
            </>
          ),
          terms: ['Blameless Analytics Postmortem'],
        },
        {
          id: 'ds-08-staff-traps-check',
          title: 'Scientific Integrity Traps (HARKing, File-Drawer) & Retrieval Check',
          subtitle:
            'Protecting organizational truth against post-hoc hypothesis fishing and selective reporting',
          tag: 'Internals · Integrity Check',
          takeaway:
            'Pre-register primary OEC and hypotheses before inspecting results; publish null/negative outcomes in an experiment registry to defeat file-drawer bias.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <Callout kind="pitfall" title="HARKing &amp; File-Drawer Bias Destroy Compounding Learning">
                <strong>HARKing</strong> (Hypothesizing After the Results are Known) turns an exploratory subgroup noise spike
                into a confident post-hoc story ("we always predicted Android night-owls would love this!").{' '}
                <strong>File-Drawer Bias</strong> hides null experiments in private docs, guaranteeing another team repeats the
                exact same failed idea 6 months later. Log every experiment—win, neutral, or loss—in a searchable registry.
              </Callout>

              <CheckQuestion
                prompt="You analyze a randomized pricing experiment and observe overall OEC Lift = −0.2% (p = 0.72), Guardrail Latency = +12ms (OK). While slicing 20 user segments post-hoc, 'Users in Canada on iPad Safari' shows +9.4% lift (unadjusted p = 0.018). A PM wants to ship the change exclusively to Canada iPad Safari users immediately and report a win. What is the honest Staff Data Scientist response?"
                scenario="1 of 20 post-hoc slices hits unadjusted p = 0.018 while overall ATE = −0.2%."
                options={[
                  { id: 'a', label: 'Ship to Canada iPad Safari immediately; p = 0.018 proves causal efficacy in that slice.' },
                  { id: 'b', label: 'Apply CUPED only to Canada iPad Safari until p drops below 0.001.' },
                  { id: 'c', label: 'Report only the Canada iPad Safari result in the memo so executives have a clear story.' },
                  {
                    id: 'd',
                    label: 'Flag this as post-hoc multiple-testing noise (expected ~1 false positive out of 20 slices at α = 0.05; BH/Bonferroni adjusted p > 0.30). Log the null overall result and, if strategic, run a pre-registered follow-up test.',
                  },
                ]}
                correctId="d"
                explanation="Testing 20 independent subgroups under a true global null yields 1 − 0.95²⁰ = 64% probability of at least one slice hitting unadjusted p < 0.05! Presenting an unadjusted post-hoc slice as a confirmed win is HARKing. Correct for multiplicity (or run BLP heterogeneity test), log the null global result honestly, and validate any surprising hypothesis in a fresh pre-registered test."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how cleanly the Staff response balances <strong>rigor</strong> and <strong>business velocity</strong>:
                you don’t just say "no"—you explain the 64% false-discovery math clearly, record the null result honestly, and
                propose a cheap pre-registered confirmation test if the Canada hypothesis has independent product intuition.
              </p>
            </>
          ),
          terms: ['HARKing & File-Drawer Bias'],
        },
      ],
    },
    {
      id: 'ds-08-ai-eval-lab-section',
      number: '8.2.2',
      title: 'Interactive AI Eval Statistics & Uncertainty Lab',
      depth: 'sota',
      summary:
        'Hands-on exploration of Cohen’s κ class-imbalance paradox, Rogan–Gladen LLM-judge calibration with human-audit variance propagation, and Chen et al.’s unbiased pass@k with prompt-clustered confidence bounds.',
      prerequisites: ['Section 8.1.2 (AI Eval Statistics)', 'Section 8.2.1 (Uncertainty Communication)'],
      terms: ['Cohen’s κ', 'Rogan–Gladen Calibration', 'Unbiased pass@k', 'Design Effect (DEFF)'],
      slides: [
        {
          id: 'ds-08-interactive-lab-slide',
          title: 'Interactive AI Eval Lab & Book 37 Mastery Check',
          subtitle:
            'Probe Cohen’s κ imbalance, LLM-judge calibration intervals, and pass@k / clustered SEs live',
          tag: 'Lab · Interactive',
          takeaway:
            'Rigorous Data Science pairs causal/experimental design with reproducible pipelines, calibrated AI eval error bars, and intellectually honest decision memos.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <AiEvalKappaCiLab />

              <CheckQuestion
                prompt="You evaluate a code-generation agent by sampling n = 10 completions per task across 200 coding tasks. On Task #17, c = 2 out of 10 completions pass unit tests. What is Chen et al.'s unbiased pass@1 and unbiased pass@5 for Task #17?"
                scenario="n = 10 completions, c = 2 passing. Formula: pass@k = 1 − C(n−c, k) / C(n, k)."
                options={[
                  { id: 'a', label: 'pass@1 = 0.10, pass@5 = 0.50' },
                  {
                    id: 'b',
                    label: 'pass@1 = 0.20 (1 − 8/10), pass@5 = 0.778 (1 − C(8,5)/C(10,5) = 1 − 56/252)',
                  },
                  { id: 'c', label: 'pass@1 = 0.20, pass@5 = 0.672 (using naive 1 − 0.8⁵)' },
                  { id: 'd', label: 'pass@1 = 0.25, pass@5 = 1.00' },
                ]}
                correctId="b"
                explanation="Unbiased pass@1 = 1 − C(8,1)/C(10,1) = 1 − 8/10 = 0.20. For pass@5: C(8,5) = 56 and C(10,5) = 252, so 1 − 56/252 = 196/252 ≈ 0.778! Notice that naive 1 − (1 − 0.2)⁵ = 0.672 underestimates true pass@5 by over 10 percentage points because it allows resampling the same failing solutions."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Verify that exact calculation inside Tab 3 (<strong>pass@k &amp; Cluster CIs</strong>) of{' '}
                <strong>AiEvalKappaCiLab</strong> by setting <MathFormula tex="n=10, c=2, k=5" />: watch Unbiased{' '}
                <code>pass@5 = 77.78%</code> vs. Naive <code>67.23%</code>! Then explore Tab 1 (Cohen’s <MathFormula tex="\kappa" />{' '}
                collapsing under 90% base rate) and Tab 2 (LLM-Judge calibration error bars exploding when{' '}
                <MathFormula tex="m" /> is small).
              </p>
            </>
          ),
          references: [
            {
              label: 'Evaluating Large Language Models Trained on Code (Codex / pass@k)',
              authors: 'M. Chen et al.',
              venue: 'arXiv:2107.03374',
              year: 2021,
              note: 'Derives the unbiased combinatorial estimator 1 − C(n−c, k)/C(n, k) for pass@k.',
            },
            {
              label: 'When (ish) is My Bus? User-Centered Visualizations of Uncertainty (Quantile Dotplots)',
              authors: 'M. Kay, T. Kola, J. R. Hullman & S. A. Munson',
              venue: 'ACM CHI',
              year: 2016,
              note: 'Demonstrates Quantile Dotplots outperform intervals and density plots for decision accuracy.',
            },
          ],
        },
      ],
    },
  ],
};
