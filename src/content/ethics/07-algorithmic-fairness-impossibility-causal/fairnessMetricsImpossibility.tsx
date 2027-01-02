import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

function ProxyFailureSvg() {
  return (
    <svg
      viewBox="0 0 820 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Diagram showing why Fairness Through Unawareness fails when proxy features like ZIP code and browser user-agent leak protected attributes"
    >
      <defs>
        <marker id="fairArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="fairArrOk" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="14" y="14" width="380" height="176" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="204" y="36" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        Broken: &quot;Fairness Through Unawareness&quot;
      </text>
      <rect x="30" y="54" width="128" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeDasharray="4 3" />
      <text x="94" y="74" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--text-muted)">Protected A</text>
      <text x="94" y="89" textAnchor="middle" fontSize="8.3" fill="var(--danger)">(Dropped from X)</text>

      <rect x="200" y="54" width="176" height="44" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="288" y="74" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--warn)">Proxy Features Z</text>
      <text x="288" y="89" textAnchor="middle" fontSize="8.3" fill="var(--text-secondary)">ZIP, high school, device OS</text>

      <line x1="160" y1="76" x2="196" y2="76" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#fairArr)" />

      <rect x="30" y="118" width="346" height="58" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="203" y="140" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--danger)">
        Model reconstructs A from correlated proxies Z!
      </text>
      <text x="203" y="159" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Worse: without storing A for auditing, disparity goes undetected!
      </text>

      <rect x="414" y="14" width="392" height="176" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="610" y="36" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        Treatment vs. Impact (Legal &amp; ML Distinction)
      </text>
      <rect x="430" y="52" width="360" height="56" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="610" y="72" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">
        Disparate Treatment (Intentional / Explicit Use of A)
      </text>
      <text x="610" y="90" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Decision explicitly depends on A (or malicious proxy chosen to target A)
      </text>

      <rect x="430" y="118" width="360" height="58" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="610" y="138" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--purple)">
        Disparate Impact (Facially Neutral, Unequal Outcome)
      </text>
      <text x="610" y="156" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Rule ignores A, yet selection rate for B is &lt; 80% of A (EEOC 4/5ths rule)
      </text>
    </svg>
  );
}

function FairnessTaxonomySvg() {
  return (
    <svg
      viewBox="0 0 820 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Three core statistical group fairness definitions: Independence (Demographic Parity), Separation (Equalized Odds), and Sufficiency (Calibration)"
    >
      <rect x="14" y="14" width="252" height="176" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="140" y="36" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        1. Demographic Parity
      </text>
      <text x="140" y="53" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Independence: Y_hat _|_ A
      </text>
      <rect x="28" y="68" width="224" height="52" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="140" y="90" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">
        P(Y_hat=1 | A=a) = P(Y_hat=1 | A=b)
      </text>
      <text x="140" y="108" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Equal positive selection rate
      </text>
      <text x="140" y="144" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Ignores true label Y! Can force hiring
      </text>
      <text x="140" y="160" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        unqualified or rejecting qualified.
      </text>

      <rect x="284" y="14" width="252" height="176" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="410" y="36" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        2. Equalized Odds
      </text>
      <text x="410" y="53" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Separation: Y_hat _|_ A | Y
      </text>
      <rect x="298" y="68" width="224" height="52" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="410" y="90" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--purple)">
        TPR_a = TPR_b  AND  FPR_a = FPR_b
      </text>
      <text x="410" y="108" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Equal Opportunity = TPR_a = TPR_b only
      </text>
      <text x="410" y="144" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Equal error rates conditioned on truth Y.
      </text>
      <text x="410" y="160" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        ProPublica COMPAS audit lens.
      </text>

      <rect x="554" y="14" width="252" height="176" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="680" y="36" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        3. Calibration / Pred. Parity
      </text>
      <text x="680" y="53" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Sufficiency: Y _|_ A | Score S
      </text>
      <rect x="568" y="68" width="224" height="52" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="680" y="90" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        P(Y=1 | S=s, A=a) = s (or PPV_a = PPV_b)
      </text>
      <text x="680" y="108" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Score 0.7 means 70% risk in ALL groups
      </text>
      <text x="680" y="144" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Northpointe COMPAS defense lens.
      </text>
      <text x="680" y="160" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Clashes with #2 when p_a != p_b!
      </text>
    </svg>
  );
}

function ImpossibilityTriangleSvg() {
  return (
    <svg
      viewBox="0 0 820 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Chouldechova and KMR Impossibility Theorem showing that unequal base rates prevent simultaneously satisfying Calibration and Equalized Odds"
    >
      <rect x="14" y="12" width="792" height="180" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="410" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        The Fairness Impossibility Collision (Chouldechova 2017 &amp; Kleinberg–Mullainathan–Raghavan 2016)
      </text>

      <rect x="34" y="54" width="220" height="64" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="144" y="76" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">Unequal Base Rates</text>
      <text x="144" y="95" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">p_A = P(Y=1|A) != p_B = P(Y=1|B)</text>
      <text x="144" y="110" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">(Reality in almost all social data)</text>

      <rect x="300" y="54" width="220" height="64" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="410" y="76" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">Calibration / Pred. Parity</text>
      <text x="410" y="95" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">PPV_A = PPV_B (Score means same)</text>
      <text x="410" y="110" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">&amp; P(Y=1 | S=s, A) = s</text>

      <rect x="566" y="54" width="220" height="64" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="676" y="76" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">Equalized Odds</text>
      <text x="676" y="95" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">FPR_A = FPR_B AND FNR_A = FNR_B</text>
      <text x="676" y="110" textAnchor="middle" fontSize="8.3" fill="var(--text-muted)">(KMR: Pos &amp; Neg Balance)</text>

      <rect x="34" y="132" width="752" height="46" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="410" y="152" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        Pick at most TWO (unless the predictor is 100% perfect: FPR = FNR = 0)!
      </text>
      <text x="410" y="168" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Algebraic Identity: FPR = [p / (1 - p)] * [(1 - PPV) / PPV] * (1 - FNR). If p_A != p_B &amp; PPV matches, FPR or FNR MUST differ!
      </text>
    </svg>
  );
}

export const fairnessMetricsImpossibilityTopic: Topic = {
  id: 'fairness-metrics-impossibility',
  number: '7.1',
  title: 'Fairness Metrics & Impossibility Theorems',
  summary:
    'Disparate impact vs. treatment and proxy features, Demographic Parity, Equalized Odds, and Calibration, plus the Chouldechova and Kleinberg–Mullainathan–Raghavan Impossibility Theorems with a worked 2x2 confusion matrix proof.',
  status: 'ready',
  sections: [
    {
      id: 'disparate-impact-proxies',
      number: '7.1.1',
      title: 'Disparate Treatment, Disparate Impact & Proxy Attributes',
      depth: 'concept',
      summary:
        'Why deleting protected attributes fails via proxy features, the legal and statistical distinction between disparate treatment and disparate impact, and the EEOC 80% rule.',
      terms: ['Disparate Treatment', 'Disparate Impact', 'Four-Fifths (80%) Rule', 'Proxy Attribute', 'Fairness Through Unawareness'],
      slides: [
        {
          id: 'ethics-7-1-1-primer',
          title: 'Why Deleting "Race" & "Gender" Fails: Plain-English Vocabulary',
          subtitle: 'Fairness through unawareness breaks immediately whenever features correlate with demographics',
          tag: 'Motivation & Vocab',
          fragments: 2,
          takeaway:
            'Dropping protected attributes neither eliminates proxy discrimination nor permits auditing—you must measure disparities explicitly.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner lab-banner--warn" style={{ fontSize: '0.86rem' }}>
                <span>
                  <strong>Motivating Failure:</strong> A resume-screening model never sees an applicant&apos;s <code>gender</code> column. Yet it penalizes resumes containing <em>&quot;women&apos;s chess club&quot;</em> or graduates of women&apos;s colleges—simply because historical hiring data favored men and text tokens act as proxies.
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Disparate Treatment</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Explicitly treating individuals differently <em>because of</em> a protected attribute <MathFormula tex="A" /> (such as race, sex, age, religion, or disability)—or intentionally picking a proxy to target <MathFormula tex="A" />.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Disparate Impact</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      A facially neutral rule (like a credit cutoff or ZIP-code pricing tier) that does <em>not</em> mention <MathFormula tex="A" />, yet disproportionately harms a protected group without an adequate business-necessity justification.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Proxy Attribute &amp; Redlining</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      A seemingly neutral feature <MathFormula tex="Z" /> (e.g., ZIP code, school name, browser language, keyboard cadence) strongly correlated with protected attribute <MathFormula tex="A" />, letting an unaware model reconstruct <MathFormula tex="A" /> anyway.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">EEOC Four-Fifths (80%) Rule</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      A US regulatory screening rule: if the selection rate for a disadvantaged group is less than <strong>4/5 (80%)</strong> of the highest-selected group&apos;s rate, adverse disparate impact is presumed unless justified.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Many ML teams start with good intentions: <em>&quot;Let&apos;s remove race and gender from our feature table so our model can&apos;t be biased!&quot;</em> This approach—called <strong>Fairness Through Unawareness</strong>—fails twice over. First, high-dimensional ML models easily infer protected attributes from redundant <strong>proxy attributes</strong> (ZIP codes, names, purchasing patterns, browsing hours). Second, if your team never collects or links demographic tags for <em>offline auditing</em>, you become legally and technically blind to disparate impact!
              </p>
            </>
          ),
        },
        {
          id: 'ethics-7-1-1-diagram',
          title: 'How Proxy Leakage Connects Unawareness to Disparate Impact',
          subtitle: 'Why ignoring A during training never stops correlated features Z from reproducing historical skew',
          tag: 'Visual Diagram',
          visual: <ProxyFailureSvg />,
          notes: (
            <>
              <p>
                Trace the left panel: even though the dashed box <strong>Protected A</strong> is stripped from input features <MathFormula tex="X" />, real-world structural correlations flow through <strong>Proxy Features Z</strong> directly into predictions <MathFormula tex="\hat{Y}" />.
              </p>
              <p>
                Notice the legal tension in the right panel: US employment and lending law (Title VII, ECOA) prohibits <em>both</em> Disparate Treatment and unjustified Disparate Impact. Dropping <MathFormula tex="A" /> avoids naive disparate treatment, yet modern fairness mitigation often needs <MathFormula tex="A" /> during training/post-processing (or encrypted/consented audit enclaves) to eliminate disparate impact!
              </p>
            </>
          ),
        },
        {
          id: 'ethics-7-1-1-worked',
          title: 'Worked Example: Computing the EEOC Four-Fifths (80%) Ratio',
          subtitle: 'Testing a candidate screening pipeline for disparate impact by hand',
          tag: 'Worked Example',
          visual: (
            <div className="panel-box">
              <div className="panel-box-title">Hiring Funnel Selection Audit (1,000 Applicants)</div>
              <p style={{ margin: '0 0 0.5rem', fontSize: '0.84rem' }}>
                Suppose an automated interview screener evaluates <strong>600</strong> Group A candidates and <strong>400</strong> Group B candidates, advancing <strong>360</strong> from Group A and <strong>168</strong> from Group B.
              </p>
              <div className="kv-list" style={{ fontSize: '0.83rem', marginBottom: '0.55rem' }}>
                <div className="kv-row">
                  <span>Selection Rate (Group A)</span>
                  <strong className="mono">360 / 600 = 0.60 (60.0%)</strong>
                </div>
                <div className="kv-row">
                  <span>Selection Rate (Group B)</span>
                  <strong className="mono">168 / 400 = 0.42 (42.0%)</strong>
                </div>
                <div className="kv-row">
                  <span>Disparate Impact Ratio (DIR = SR_B / SR_A)</span>
                  <strong className="mono" style={{ color: 'var(--danger)' }}>0.42 / 0.60 = 0.70 (70.0% &lt; 80.0%!)</strong>
                </div>
              </div>
              <div className="lab-banner lab-banner--danger" style={{ fontSize: '0.82rem' }}>
                <strong>Result:</strong> DIR = 0.70 fails the 0.80 (4/5ths) threshold. Group B passes at only 70% the rate of Group A—triggering disparate impact scrutiny unless the employer proves job-relatedness and no less-discriminatory alternative exists.
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice that the 80% rule is a <em>ratio</em> (<MathFormula tex="\text{SR}_B / \text{SR}_A \ge 0.80" />), not an absolute percentage-point difference! When selection rates are small (say 4% vs. 2%), the difference is only 2 percentage points, yet the DIR ratio is <MathFormula tex="0.02 / 0.04 = 0.50" />, flagging severe disparate impact (subject to small-sample statistical significance tests like Fisher&apos;s exact test).
              </p>
            </>
          ),
        },
        {
          id: 'ethics-7-1-1-check',
          title: 'Proxy Nuances & Retrieval Check',
          subtitle: 'Distinguishing proxy discrimination from legitimate correlated predictors',
          tag: 'Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Callout kind="invariant" title="Auditing Needs Protected Labels (Under Strict Governance)">
                In fintech and healthcare, teams collect protected attributes solely inside a restricted, access-controlled <strong>Fairness Audit Vault</strong> (or use Bayesian Improved Surname Geocoding, BISG, as a statistical proxy only for aggregate audits—never individual scoring).
              </Callout>

              <CheckQuestion
                prompt="An auto-insurer deletes driver age and race from its pricing model to ensure fairness, then adds 'homeowner ZIP code' and 'years at current residence'. Claims pricing for minority neighborhoods jumps 28% relative to identically driving peers. Why did Fairness Through Unawareness fail?"
                options={[
                  { id: 'a', label: 'Removing columns caused the gradient boosting tree to lose convergence' },
                  { id: 'b', label: 'Disparate treatment requires an explicit SQL WHERE race = ... clause, so no fairness issue exists' },
                  { id: 'c', label: 'ZIP code and residential stability act as high-correlation proxies for protected attributes, producing Disparate Impact without explicit demographic inputs' },
                  { id: 'd', label: 'The EEOC 80% rule only applies when selection rates exceed 90%' },
                ]}
                correctId="c"
                explanation="Correlated proxies (especially ZIP code, known historically as redlining) encode demographic membership. Dropping race/age prevents neither proxy reconstruction nor disparate impact."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Now that we see why demographic parity / disparate impact alone doesn&apos;t tell the whole story—what if Group A and Group B genuinely differ in base rates of a target outcome <MathFormula tex="Y" />?—we turn to the three formal statistical definitions of group fairness.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'group-fairness-definitions',
      number: '7.1.2',
      title: 'Demographic Parity, Equalized Odds & Calibration',
      depth: 'mechanism',
      summary:
        'Mapping the three fundamental group fairness criteria—Independence, Separation, and Sufficiency—onto confusion matrix metrics and probabilistic equations.',
      terms: ['Demographic Parity', 'Equalized Odds', 'Equal Opportunity', 'Calibration', 'Predictive Parity'],
      slides: [
        {
          id: 'ethics-7-1-2-taxonomy',
          title: 'The Three Pillars of Statistical Group Fairness',
          subtitle: 'Independence vs. Separation vs. Sufficiency in confusion-matrix terms',
          tag: 'Visual Taxonomy',
          visual: <FairnessTaxonomySvg />,
          notes: (
            <>
              <p>
                Barocas, Hardt, and Narayanan showed that almost every observational group fairness metric reduces to one of three conditional independence statements involving protected attribute <MathFormula tex="A" />, true outcome <MathFormula tex="Y" />, and model prediction <MathFormula tex="\hat{Y}" /> (or risk score <MathFormula tex="S" />):
              </p>
              <ol>
                <li><strong>Independence (Demographic Parity):</strong> <MathFormula tex="\hat{Y} \perp A" />. Selection rate is equal across groups regardless of <MathFormula tex="Y" />.</li>
                <li><strong>Separation (Equalized Odds):</strong> <MathFormula tex="\hat{Y} \perp A \mid Y" />. Conditioned on the true outcome <MathFormula tex="Y" />, error rates match across groups (equal TPR and equal FPR). Relaxing this to only <MathFormula tex="Y=1" /> (<MathFormula tex="\text{TPR}_a = \text{TPR}_b" />) gives <strong>Equal Opportunity</strong>.</li>
                <li><strong>Sufficiency (Calibration / Predictive Parity):</strong> <MathFormula tex="Y \perp A \mid S" />. Given risk score <MathFormula tex="S=s" />, true event probability is identical across groups (for binary <MathFormula tex="\hat{Y}" />, Positive Predictive Value <MathFormula tex="\text{PPV}_a = \text{PPV}_b" /> and <MathFormula tex="\text{NPV}_a = \text{NPV}_b" />).</li>
              </ol>
            </>
          ),
        },
        {
          id: 'ethics-7-1-2-math',
          title: 'Formal Equations With Inline Variable Definitions',
          subtitle: 'Translating probabilistic independence into concrete confusion matrix rates',
          tag: 'Formal Definitions',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">1. Demographic Parity (Statistical Parity)</div>
                <MathFormula tex="P(\hat{Y} = 1 \mid A = a) = P(\hat{Y} = 1 \mid A = b)" display />
                <p style={{ margin: '0.25rem 0 0', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  Where <MathFormula tex="\hat{Y} \in \{0, 1\}" /> is the binary decision and <MathFormula tex="A \in \{a, b\}" /> is the protected group. Bounded by <strong>Demographic Parity Difference</strong> <MathFormula tex="\Delta_{\text{DP}} = |P(\hat{Y}=1|A=a) - P(\hat{Y}=1|A=b)|" />.
                </p>
              </div>
              <div className="panel-box">
                <div className="panel-box-title">2. Equalized Odds &amp; Equal Opportunity (Hardt et al., 2016)</div>
                <MathFormula tex="\text{TPR}_a = \text{TPR}_b \;\;\Big(\text{i.e., } P(\hat{Y}=1 \mid Y=1, A=a) = P(\hat{Y}=1 \mid Y=1, A=b)\Big) \quad \text{AND} \quad \text{FPR}_a = \text{FPR}_b" display />
                <p style={{ margin: '0.25rem 0 0', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  Where <MathFormula tex="Y \in \{0, 1\}" /> is true label, <MathFormula tex="\text{TPR} = \frac{\text{TP}}{\text{TP}+\text{FN}}" /> is True Positive Rate (Recall), and <MathFormula tex="\text{FPR} = \frac{\text{FP}}{\text{FP}+\text{TN}}" /> is False Positive Rate. <strong>Equal Opportunity</strong> requires only <MathFormula tex="\text{TPR}_a = \text{TPR}_b" />.
                </p>
              </div>
              <div className="panel-box">
                <div className="panel-box-title">3. Calibration &amp; Predictive Parity</div>
                <MathFormula tex="P(Y = 1 \mid S = s, A = a) = P(Y = 1 \mid S = s, A = b) = s, \qquad \text{PPV}_g = P(Y = 1 \mid \hat{Y} = 1, A = g) = \frac{\text{TP}_g}{\text{TP}_g + \text{FP}_g}" display />
                <p style={{ margin: '0.25rem 0 0', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                  Where <MathFormula tex="S \in [0, 1]" /> is the predicted probability score and <MathFormula tex="\text{PPV}" /> is Positive Predictive Value (Precision).
                </p>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Think carefully about which metric matches which real-world harm:
              </p>
              <ul>
                <li>In <strong>punitive decisions</strong> (bail detention, fraud account freeze), false positives hurt innocent people—so defenders look closely at <strong>FPR parity</strong> (one half of Equalized Odds) and <strong>Calibration</strong> (does a &quot;high risk&quot; flag mean the same thing across groups?).</li>
                <li>In <strong>assistive / opportunity decisions</strong> (university scholarships, loan approvals, hiring callbacks), qualified people losing out due to false negatives is the primary harm—so <strong>Equal Opportunity</strong> (<MathFormula tex="\text{TPR}_a = \text{TPR}_b" />) ensures equally qualified candidates get equal chances.</li>
              </ul>
            </>
          ),
        },
        {
          id: 'ethics-7-1-2-check',
          title: 'Choosing the Right Metric & Retrieval Check',
          subtitle: 'Why Equal Opportunity can pass even when selection rates differ',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="A medical triage model screens 1,000 patients per group for a serious illness (actual prevalence 40% in Group A, 10% in Group B). The model achieves TPR = 90% and FPR = 5% in BOTH groups. Which fairness criteria does this model satisfy?"
              options={[
                { id: 'a', label: 'Equalized Odds (equal TPR and FPR), but NOT Demographic Parity (selection rates are 39% vs. 13.5%) and NOT equal PPV' },
                { id: 'b', label: 'Demographic Parity only, because TPR = 90% for both groups' },
                { id: 'c', label: 'Calibration and Equalized Odds simultaneously, because TPR and FPR are equal' },
                { id: 'd', label: 'None of the three fairness criteria' },
              ]}
              correctId="a"
              explanation="Equal TPR (90%) and equal FPR (5%) directly satisfy Equalized Odds. However, Group A's positive selection rate is 0.40*0.90 + 0.60*0.05 = 39% vs. Group B's 0.10*0.90 + 0.90*0.05 = 13.5% (violating Demographic Parity), and Group B's PPV is 0.09/0.135 = 66.7% vs. Group A's 0.36/0.39 = 92.3% (violating Predictive Parity!)."
            />
          ),
          notes: (
            <>
              <p>
                Look at the numbers in that explanation—that discrepancy between equal error rates (90% TPR, 5% FPR) and unequal PPV (92.3% vs. 66.7%) is not a coincidence! It is a mathematical necessity whenever base rates differ, which brings us directly to the Impossibility Theorems.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'chouldechova-kmr-impossibility',
      number: '7.1.3',
      title: 'Chouldechova & KMR Impossibility Theorems (Worked 2x2 Proof)',
      depth: 'internals',
      summary:
        'Full algebraic derivation and concrete 2x2 confusion matrix proof showing why Calibration, Equalized Odds, and Demographic Parity cannot coexist when base rates differ.',
      terms: ['Chouldechova Impossibility', 'Kleinberg-Mullainathan-Raghavan (KMR)', 'COMPAS Controversy', 'Base Rate Inequality'],
      slides: [
        {
          id: 'ethics-7-1-3-collision',
          title: 'Why COMPAS & ProPublica Both Used Real Math — Yet Clashed',
          subtitle: 'Overview of the Chouldechova (2017) and KMR (2016) Impossibility Theorems',
          tag: 'Impossibility',
          visual: <ImpossibilityTriangleSvg />,
          notes: (
            <>
              <p>
                In 2016, ProPublica audited the COMPAS pretrial recidivism score and found that Black defendants who did <em>not</em> reoffend were falsely labeled high-risk nearly twice as often as white defendants (<MathFormula tex="\text{FPR}_B \approx 45\%" /> vs. <MathFormula tex="\text{FPR}_W \approx 23\%" />)—violating <strong>Equalized Odds</strong>. Northpointe (COMPAS&apos;s maker) countered that a score of 7 meant ~60% recidivism risk for <em>both</em> Black and white defendants—satisfying <strong>Calibration / Predictive Parity</strong>!
              </p>
              <p>
                Both teams checked real data accurately! Shortly afterward, <strong>Alexandra Chouldechova (2017)</strong> (for binary decisions) and <strong>Kleinberg, Mullainathan, and Raghavan (2016)</strong> (for continuous risk scores) proved independently that whenever two groups have <strong>unequal base rates</strong> (<MathFormula tex="p_A \neq p_B" />) and the predictor is imperfect, <strong>Calibration and Equalized Odds are algebraically mutually exclusive</strong>.
              </p>
            </>
          ),
        },
        {
          id: 'ethics-7-1-3-worked-2x2',
          title: 'Worked 2x2 Confusion Matrix Proof (Exact Numbers!)',
          subtitle: 'Constructing Group A (p_A = 0.50) and Group B (p_B = 0.25) side by side to witness the collision',
          tag: '2x2 Matrix Proof',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Setup: Fix PPV = 75% and TPR = 75% (FNR = 25%) in Both Groups (N = 1,000 each)</div>
                  <p style={{ margin: '0 0 0.45rem', fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                    Let Group A have base rate <MathFormula tex="p_A = 0.50" /> (500 positives, 500 negatives) and Group B have base rate <MathFormula tex="p_B = 0.25" /> (250 positives, 750 negatives). Suppose we demand <strong>equal PPV = 0.75</strong> AND <strong>equal TPR = 0.75</strong>:
                  </p>
                  <div className="lab-grid-2">
                    <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                      <div className="panel-box-title">Group A (p_A = 0.50, 500 Pos / 500 Neg)</div>
                      <table className="state-trace-table">
                        <thead>
                          <tr><th>Actual \ Pred</th><th>Ŷ = 1</th><th>Ŷ = 0</th></tr>
                        </thead>
                        <tbody>
                          <tr><td className="mono">Y=1 (500)</td><td className="mono" style={{ color: 'var(--ok)', fontWeight: 700 }}>TP = 375</td><td className="mono">FN = 125</td></tr>
                          <tr><td className="mono">Y=0 (500)</td><td className="mono" style={{ color: 'var(--danger)', fontWeight: 700 }}>FP = 125</td><td className="mono">TN = 375</td></tr>
                        </tbody>
                      </table>
                      <div className="mono" style={{ fontSize: '0.76rem', marginTop: '0.4rem' }}>
                        PPV = 375/500 = 75% · TPR = 75% · <strong>FPR_A = 125/500 = 25.0%</strong>
                      </div>
                    </div>

                    <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                      <div className="panel-box-title">Group B (p_B = 0.25, 250 Pos / 750 Neg)</div>
                      <table className="state-trace-table">
                        <thead>
                          <tr><th>Actual \ Pred</th><th>Ŷ = 1</th><th>Ŷ = 0</th></tr>
                        </thead>
                        <tbody>
                          <tr><td className="mono">Y=1 (250)</td><td className="mono" style={{ color: 'var(--ok)', fontWeight: 700 }}>TP = 187.5</td><td className="mono">FN = 62.5</td></tr>
                          <tr><td className="mono">Y=0 (750)</td><td className="mono" style={{ color: 'var(--danger)', fontWeight: 700 }}>FP = 62.5</td><td className="mono">TN = 687.5</td></tr>
                        </tbody>
                      </table>
                      <div className="mono" style={{ fontSize: '0.76rem', marginTop: '0.4rem' }}>
                        PPV = 187.5/250 = 75% · TPR = 75% · <strong>FPR_B = 62.5/750 = 8.3%</strong>
                      </div>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="lab-banner lab-banner--danger" style={{ fontSize: '0.83rem' }}>
                  <span>
                    <strong>Zero Degrees of Freedom Left!</strong> Once <MathFormula tex="p" />, <MathFormula tex="\text{TPR}" />, and <MathFormula tex="\text{PPV}" /> are fixed, <MathFormula tex="\text{TP} = n \cdot p \cdot \text{TPR}" /> forces <MathFormula tex="\text{FP} = \text{TP} \cdot \frac{1 - \text{PPV}}{\text{PPV}}" />—leaving <strong>FPR_A = 25.0% vs. FPR_B = 8.3%</strong> (a 3x mismatch)! To force <MathFormula tex="\text{FPR}_B = 25\%" /> (<MathFormula tex="\text{FP}_B = 187.5" />), <MathFormula tex="\text{PPV}_B" /> drops to <MathFormula tex="187.5 / 375 = 50\%" />!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the arithmetic carefully—this tiny 2×2 table makes the impossibility completely transparent! For Group A, <MathFormula tex="\text{TPR}=0.75" /> out of 500 positives fixes <MathFormula tex="\text{TP}_A = 375" />. Demanding <MathFormula tex="\text{PPV}_A = 0.75" /> means <MathFormula tex="\text{TP}_A / (\text{TP}_A + \text{FP}_A) = 3/4" />, which uniquely locks <MathFormula tex="\text{FP}_A = 125" />! Dividing 125 by 500 negatives yields <MathFormula tex="\text{FPR}_A = 25.0\%" />.
              </p>
              <p>
                Now run the exact same steps for Group B (250 positives, 750 negatives): <MathFormula tex="\text{TP}_B = 187.5" /> (or 188 out of 250; using continuous expectations shows exact ratios), so <MathFormula tex="\text{PPV}_B = 0.75" /> uniquely locks <MathFormula tex="\text{FP}_B = 62.5" />. Dividing 62.5 by <strong>750 negatives</strong> forces <MathFormula tex="\text{FPR}_B = 8.3\%" />—exactly one-third of Group A&apos;s FPR! Every single cell in the 2×2 matrix was completely locked by algebra.
              </p>
            </>
          ),
        },
        {
          id: 'ethics-7-1-3-derivation',
          title: 'Formal Derivation: Chouldechova Identity & KMR Theorem',
          subtitle: 'Step-by-step algebraic proof from confusion matrix counts to the impossibility bound',
          tag: 'Formal Proof',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={1}>
                <Derivation
                  title="Proof of Chouldechova’s Confusion Matrix Identity"
                  steps={[
                    {
                      label: 'Express TP and FP in terms of base rate p = P(Y=1) and rates',
                      tex: '\\text{TP} = n\\,p\\,(1 - \\text{FNR}), \\qquad \\text{FP} = n\\,(1 - p)\\,\\text{FPR}',
                      note: 'Where n is group size, p = (TP+FN)/n is base rate, FNR = FN/(TP+FN) = 1 - TPR, and FPR = FP/(FP+TN).',
                    },
                    {
                      label: 'Relate FP to TP using Positive Predictive Value (PPV)',
                      tex: '\\text{PPV} = \\frac{\\text{TP}}{\\text{TP} + \\text{FP}} \\;\\Longrightarrow\\; \\text{FP} = \\text{TP} \\cdot \\frac{1 - \\text{PPV}}{\\text{PPV}}',
                      note: 'Rearranging the definition of precision (PPV) expresses false positives as a multiple of true positives.',
                    },
                    {
                      label: 'Substitute TP and FP to obtain Chouldechova’s Equation',
                      tex: '\\text{FPR} = \\frac{p}{1 - p} \\cdot \\frac{1 - \\text{PPV}}{\\text{PPV}} \\cdot (1 - \\text{FNR})',
                      note: 'If PPV_A = PPV_B < 1 and FPR_A = FPR_B and FNR_A = FNR_B (with FNR < 1), dividing the two group equations forces p_A/(1-p_A) = p_B/(1-p_B), i.e., p_A = p_B!',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="Kleinberg–Mullainathan–Raghavan (KMR, 2016) Score Extension">
                  For continuous risk scores <MathFormula tex="S \in [0, 1]" />, KMR proved that three natural properties—<strong>Calibration within groups</strong> (<MathFormula tex="\mathbb{E}[Y|S=s, A=g]=s" />), <strong>Balance for the positive class</strong> (<MathFormula tex="\mathbb{E}[S|Y=1, A=a]=\mathbb{E}[S|Y=1, A=b]" />), and <strong>Balance for the negative class</strong> (<MathFormula tex="\mathbb{E}[S|Y=0, A=a]=\mathbb{E}[S|Y=0, A=b]" />)—cannot all hold simultaneously unless <MathFormula tex="p_a = p_b" /> or the predictor achieves perfect prediction (<MathFormula tex="S \in \{0, 1\}" /> with zero errors).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the two escape hatches built straight into the equation:
              </p>
              <ol>
                <li><strong>Equal base rates (<MathFormula tex="p_A = p_B" />):</strong> Notice if <MathFormula tex="p_A = p_B" />, the odds factor <MathFormula tex="p/(1-p)" /> matches across groups, so all criteria can hold together.</li>
                <li><strong>Perfect prediction (<MathFormula tex="\text{PPV} = 1, \text{FPR} = 0, \text{FNR} = 0" />):</strong> Both sides equal zero! Thus, investing in <em>better, less noisy features and higher-quality ground truth</em> shrinks the absolute magnitude of the trade-off gap—even though for imperfect predictors with <MathFormula tex="p_A \neq p_B" />, society and product owners must make an explicit normative choice between Calibration and Equalized Odds.</li>
              </ol>
            </>
          ),
        },
        {
          id: 'ethics-7-1-3-check',
          title: 'Impossibility Implications & Retrieval Check',
          subtitle: 'Testing when impossibility holds and why noisy labels masquerade as base-rate gaps',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="An engineering manager asks you to train a criminal recidivism model (base rate p_A = 0.45, p_B = 0.25) that achieves 85% accuracy while simultaneously guaranteeing (1) exact score calibration, (2) equal FPR across groups, and (3) equal FNR across groups. Based on Chouldechova and KMR, how do you respond?"
              options={[
                { id: 'a', label: 'Use a deeper transformer with LoRA to eliminate the 15% error gap' },
                { id: 'b', label: 'Apply Hardt post-processing thresholds, which simultaneously preserves exact calibration and equalized odds' },
                { id: 'c', label: 'Drop the protected attribute during training and switch to Demographic Parity' },
                { id: 'd', label: 'Demonstrate via Chouldechova’s identity that matching PPV, FPR, and FNR simultaneously is mathematically impossible for an imperfect (85% accurate) model when base rates differ—stakeholders must choose which metric to prioritize' },
              ]}
              correctId="d"
              explanation="Chouldechova and KMR prove no algorithmic trick (deeper models, post-processing, or dropping A) can satisfy Calibration + Equal FPR + Equal FNR simultaneously on an imperfect classifier when p_A != p_B. Note also that Hardt post-processing achieves Equalized Odds by sacrificing Calibration!"
            />
          ),
          notes: (
            <>
              <p>
                One profound caveat before moving to mitigations: often an observed base-rate difference (<MathFormula tex="p_A \neq p_B" />) in training labels is itself caused by <strong>measurement bias</strong> (e.g., arrests rather than actual crimes, or healthcare spending rather than actual illness severity, as Obermeyer et al. 2019 famously uncovered!). Fixing label bias can bring true base rates closer together before any impossibility trade-off kicks in.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
