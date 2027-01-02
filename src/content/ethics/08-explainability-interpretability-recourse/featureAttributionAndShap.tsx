import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula } from '@/primitives';

function InterpretabilityTaxonomySvg() {
  return (
    <svg
      viewBox="0 0 820 295"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Two-by-two taxonomy of explainability: Intrinsic vs Post-hoc on the horizontal axis and Local vs Global on the vertical axis"
    >
      {/* Column headers */}
      <rect x="130" y="10" width="320" height="32" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="290" y="31" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Intrinsic (Interpretable by Design)
      </text>

      <rect x="470" y="10" width="330" height="32" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="635" y="31" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Post-Hoc (Explained After Training)
      </text>

      {/* Row headers */}
      <rect x="15" y="54" width="102" height="106" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="66" y="102" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        Local
      </text>
      <text x="66" y="119" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        One decision
      </text>

      <rect x="15" y="174" width="102" height="106" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="66" y="222" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        Global
      </text>
      <text x="66" y="239" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Whole model
      </text>

      {/* Cell 1: Intrinsic + Local */}
      <rect x="130" y="54" width="320" height="106" rx="8" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="290" y="76" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        Single-Path Trace &amp; Sparse Scorecard
      </text>
      <text x="290" y="96" textAnchor="middle" fontSize="9.8" fill="var(--text-secondary)">
        Exact rule path: &ldquo;DTI &gt; 45% (+18 pts) → Denied&rdquo;
      </text>
      <text x="290" y="115" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        EBM / GAM per-feature shape lookup f_i(x_i)
      </text>
      <text x="290" y="138" textAnchor="middle" fontSize="9.2" fontWeight="600" fill="var(--ok)">
        100% faithful to actual computation
      </text>

      {/* Cell 2: Post-hoc + Local */}
      <rect x="470" y="54" width="330" height="106" rx="8" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="635" y="76" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        SHAP, LIME, Integrated Gradients, Recourse
      </text>
      <text x="635" y="96" textAnchor="middle" fontSize="9.8" fill="var(--text-secondary)">
        Approximates why DNN / XGBoost scored applicant x
      </text>
      <text x="635" y="115" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Needed for FCRA / Reg B adverse-action notices
      </text>
      <text x="635" y="138" textAnchor="middle" fontSize="9.2" fontWeight="600" fill="var(--warn)">
        Risk: surrogate may diverge from true model
      </text>

      {/* Cell 3: Intrinsic + Global */}
      <rect x="130" y="174" width="320" height="106" rx="8" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="290" y="196" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        Linear / Logistic, Shallow Trees, GAMs (EBM)
      </text>
      <text x="290" y="216" textAnchor="middle" fontSize="9.8" fill="var(--text-secondary)">
        Readable weights β_j or pairwise curves f_ij
      </text>
      <text x="290" y="235" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Zero explanation approximation error
      </text>
      <text x="290" y="258" textAnchor="middle" fontSize="9.2" fontWeight="600" fill="var(--ok)">
        Rudin rule: prefer on structured tabular data
      </text>

      {/* Cell 4: Post-hoc + Global */}
      <rect x="470" y="174" width="330" height="106" rx="8" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="635" y="196" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        Permutation Importance, PDP, ALE, SAE Atlases
      </text>
      <text x="635" y="216" textAnchor="middle" fontSize="9.8" fill="var(--text-secondary)">
        Aggregates mean |φ_i| or marginal curves across dataset
      </text>
      <text x="635" y="235" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Audits bias, drift &amp; spurious shortcuts globally
      </text>
      <text x="635" y="258" textAnchor="middle" fontSize="9.2" fontWeight="600" fill="var(--warn)">
        Danger: PDP averages impossible OOD combinations
      </text>
    </svg>
  );
}

export const featureAttributionAndShapTopic: Topic = {
  id: 'feature-attribution-and-shap',
  number: '8.1',
  title: 'Local vs. Global Explanations, Shapley Axioms & LIME',
  summary:
    'Distinguish intrinsic from post-hoc explanations, derive the unique Shapley attribution formula by hand on a 3-player credit game, and compare TreeSHAP, KernelSHAP, and LIME.',
  status: 'ready',
  sections: [
    {
      id: 'intrinsic-vs-posthoc-local-global',
      number: '8.1.1',
      title: 'Intrinsic Interpretability vs. Post-Hoc Attribution',
      depth: 'concept',
      summary:
        'Why global feature importance fails individual applicants, and the 2x2 taxonomy separating faithful intrinsic models from post-hoc surrogates.',
      terms: [
        'Intrinsic Interpretability',
        'Post-Hoc Explanation',
        'Local Attribution',
        'Global Explanation',
        'Faithfulness vs. Plausibility',
      ],
      slides: [
        {
          id: 'xai-motivating-dilemma',
          title: 'Why "Income Is Important Globally" Fails Applicant #402',
          subtitle: 'Every core explainability term defined clearly before any equations',
          tag: 'Motivation & Vocab',
          fragments: 2,
          takeaway:
            'Global importance describes average behavior across a population; local attribution explains why one specific decision happened.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner lab-banner--warn">
                <span style={{ fontSize: '0.86rem' }}>
                  <strong>The Motivating Dilemma:</strong> Your bank&apos;s gradient-boosted credit model
                  denies Applicant #402, who earns <strong>$140,000/yr</strong>. Compliance asks why. An
                  engineer checks the global feature-importance bar chart and replies:{' '}
                  <em>&ldquo;Income is the #1 most important feature!&rdquo;</em> Sending &ldquo;Income&rdquo;
                  as a denial reason to someone earning $140k is both absurd and unlawful under US Reg B.
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Local vs. Global Scope</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Global Explanation:</strong> Summarizes average model behavior across the
                      entire dataset (e.g., mean split gain or permutation loss). Good for model debugging
                      and fairness audits.
                      <br />
                      <strong>Local Explanation:</strong> Attributes a <em>single</em> prediction{' '}
                      <MathFormula tex="f(x)" /> for one person <MathFormula tex="x" /> relative to a
                      baseline. Required for individual adverse-action notices and recourse.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Intrinsic vs. Post-Hoc Design</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Intrinsic Interpretability:</strong> The model itself is human-readable
                      (sparse linear rules, shallow trees, Generalized Additive Models / EBMs). No
                      approximation layer needed.
                      <br />
                      <strong>Post-Hoc Explanation:</strong> A second explainer algorithm probes an
                      opaque black-box model (deep net, 500-tree XGBoost) after training to estimate
                      feature contributions.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Faithfulness vs. Plausibility (The Core Trap)</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <strong>Faithfulness:</strong> Does the explanation accurately reflect the actual
                    causal computation inside <MathFormula tex="f" />?
                    {' · '}
                    <strong>Plausibility:</strong> Does the explanation <em>sound convincing</em> to a
                    human reviewer? Humans consistently prefer plausible stories even when they are
                    unfaithful to the model&apos;s true logic!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                When engineers first add &ldquo;explainability&rdquo; to an ML pipeline, the most
                common mistake is confusing <strong>global importance</strong> with{' '}
                <strong>local attribution</strong>. A global importance score only tells you how much
                accuracy drops on average when a column is shuffled—it has no sign (positive or
                negative) and says nothing about Applicant #402.
              </p>
              <p>
                For Applicant #402, Income ($140k) actually pushed the score <em>upward</em>, while a
                58% debt-to-income ratio and 1.5-year credit history pulled the score <em>downward</em>{' '}
                past the approval cutoff. Only a <strong>local, signed attribution</strong> reveals
                the directional reasons behind an individual decision.
              </p>
              <Callout kind="invariant" title="Rudin's Stop-Explaining-Black-Boxes Principle">
                Cynthia Rudin (2019) proved that on structured tabular data (credit, healthcare,
                bail), well-designed intrinsic models like Explainable Boosting Machines (EBMs) or
                sparse RiskSLIM scorecards frequently match deep/XGBoost AUC while guaranteeing 100%
                explanation faithfulness—because the explanation <em>is</em> the model.
              </Callout>
            </>
          ),
        },
        {
          id: 'xai-taxonomy-diagram',
          title: 'The 2x2 Explainability Taxonomy',
          subtitle: 'Mapping models and explainers by scope and faithfulness guarantees',
          tag: 'Visual Model',
          takeaway:
            'Every explanation tool sits in one of four quadrants; post-hoc tools introduce surrogate approximation risk.',
          visual: <InterpretabilityTaxonomySvg />,
          notes: (
            <>
              <p>Walk the diagram column by column to see what each quadrant buys you:</p>
              <ol>
                <li>
                  <strong>Left Column (Intrinsic):</strong> Because the model architecture restricts
                  interactions (e.g., <MathFormula tex="f(x) = \beta_0 + \sum_j f_j(x_j)" /> in an
                  EBM), reading a local contribution <MathFormula tex="f_j(x_j)" /> or global shape
                  plot has <strong>zero approximation error</strong>.
                </li>
                <li>
                  <strong>Top-Right (Post-Hoc Local — SHAP, LIME, IG):</strong> Essential when you
                  must deploy deep vision/NLP models or large ensembles, because it assigns signed
                  credits per feature for a single prediction. However, every post-hoc explainer
                  depends on a <em>baseline or neighborhood distribution</em>.
                </li>
                <li>
                  <strong>Bottom-Right (Post-Hoc Global — PDP vs. ALE):</strong> Partial Dependence
                  Plots (PDP) average predictions while varying one feature across everyone, creating
                  unrealistic combinations when features correlate. Accumulated Local Effects (ALE)
                  fix this by integrating small local differences inside conditional intervals.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'xai-local-vs-global-example',
          title: 'Worked Comparison: Global Rank vs. Local Applicant Reasons',
          subtitle: 'Why the top global feature is often the wrong denial reason',
          tag: 'Worked Case',
          fragments: 1,
          takeaway:
            'Signed local attribution separates features that helped an applicant from features that caused their rejection.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">
                  Applicant #402 vs. Portfolio Averages (Approval Cutoff = 0.65)
                </div>
                <table className="state-trace-table">
                  <thead>
                    <tr>
                      <th>Feature</th>
                      <th>Global Mean |SHAP| Rank</th>
                      <th>Applicant #402 Value</th>
                      <th>Local Signed Attribution</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="state-trace-row changed">
                      <td style={{ fontWeight: 600 }}>Annual Income</td>
                      <td className="mono">#1 (0.14 avg)</td>
                      <td className="mono">$140,000 (92nd pct)</td>
                      <td className="mono" style={{ color: 'var(--ok)', fontWeight: 700 }}>
                        +0.18 (Helped!)
                      </td>
                    </tr>
                    <tr className="state-trace-row fault">
                      <td style={{ fontWeight: 600 }}>Debt-to-Income (DTI)</td>
                      <td className="mono">#2 (0.11 avg)</td>
                      <td className="mono">58% (High burden)</td>
                      <td className="mono" style={{ color: 'var(--danger)', fontWeight: 700 }}>
                        −0.24 (Primary blocker)
                      </td>
                    </tr>
                    <tr className="state-trace-row fault">
                      <td style={{ fontWeight: 600 }}>Credit History</td>
                      <td className="mono">#3 (0.07 avg)</td>
                      <td className="mono">1.5 yr (Thin file)</td>
                      <td className="mono" style={{ color: 'var(--danger)', fontWeight: 700 }}>
                        −0.06 (Secondary blocker)
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <Fragment index={1}>
                <CheckQuestion
                  prompt="A hospital deploys a deep tabular model for sepsis risk. For Patient A, global permutation importance ranks Age #1, while local attribution gives Age = -0.04 (young, lowers risk) and Lactate = +0.31 (elevated, drives alert). What should the clinician UI display for Patient A's alert?"
                  scenario="Baseline sepsis risk = 0.12; Patient A predicted risk = 0.48 (alert threshold = 0.40)."
                  options={[
                    {
                      id: 'a',
                      label: 'Display Age as the top driver because it has the highest global permutation importance',
                      detail: 'Matches overall dataset variance',
                    },
                    {
                      id: 'b',
                      label: 'Display Lactate (+0.31) as the primary local driver pushing risk above 0.40',
                      detail: 'Reflects directional causal impact on Patient A',
                    },
                    {
                      id: 'c',
                      label: 'Hide all feature signs and show only absolute magnitudes |φ_i|',
                      detail: 'Prevents confusion between protective and risk factors',
                    },
                    {
                      id: 'd',
                      label: 'Retrain without Age so the global chart matches Patient A',
                      detail: 'Removes age signal from the cohort',
                    },
                  ]}
                  correctId="b"
                  explanation="Clinicians need local signed attributions showing which signals raised Patient A's risk above 0.40 (Lactate +0.31), not population-level averages or unsigned magnitudes where protective factors look like risk drivers."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Observe the arithmetic in the table: starting from a portfolio base rate of{' '}
                <MathFormula tex="0.50" />, Applicant #402 receives{' '}
                <MathFormula tex="0.50 + 0.18 - 0.24 - 0.06 = 0.38" />, well below the{' '}
                <MathFormula tex="0.65" /> approval cutoff. Even though Annual Income is the #1
                global variable, it contributed positively (<MathFormula tex="+0.18" />). The true
                adverse-action reasons are high DTI (<MathFormula tex="-0.24" />) and thin credit
                history (<MathFormula tex="-0.06" />).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'shapley-axioms-worked-game',
      number: '8.1.2',
      title: 'Game-Theoretic Shapley Values (SHAP) & Exact 3-Player Worked Game',
      depth: 'mechanism',
      summary:
        'Derive the unique Shapley attribution theorem from four cooperative-game axioms and compute every coalition by hand on a 3-feature credit model.',
      terms: [
        'Shapley Value',
        'SHAP',
        'Efficiency Axiom',
        'Symmetry Axiom',
        'Dummy Axiom',
        'Linearity Axiom',
      ],
      slides: [
        {
          id: 'shap-cooperative-game-setup',
          title: 'Features as Players in a Cooperative Game',
          subtitle: 'Formulating model prediction attribution via coalition value functions',
          tag: 'Mechanism',
          fragments: 2,
          takeaway:
            'SHAP treats features as teammates splitting the surplus f(x) − E[f(X)] according to average marginal contribution across all arrival orders.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Game-Theoretic Translation</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                  <div style={{ minWidth: 0, fontSize: '0.82rem' }}>
                    <strong>Players <MathFormula tex="N = \{1, \dots, M\}" />:</strong> The{' '}
                    <MathFormula tex="M" /> input features (e.g., Income <MathFormula tex="I" />,
                    DTI <MathFormula tex="D" />, History <MathFormula tex="H" />).
                    <br />
                    <strong>Coalition <MathFormula tex="S \subseteq N \setminus \{i\}" />:</strong>{' '}
                    Any subset of features already revealed to the model before feature{' '}
                    <MathFormula tex="i" /> arrives.
                  </div>
                  <div style={{ minWidth: 0, fontSize: '0.82rem' }}>
                    <strong>Value Function <MathFormula tex="v(S)" />:</strong> Expected model output
                    when only features in <MathFormula tex="S" /> are known (and missing features{' '}
                    <MathFormula tex="N \setminus S" /> are marginalized out).
                    <br />
                    <strong>Total Payout:</strong> <MathFormula tex="v(N) - v(\emptyset) = f(x) - \mathbb{E}[f(X)]" />.
                  </div>
                </div>
              </div>

              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">The Four Shapley Axioms (Uniqueness Theorem)</div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.6rem', fontSize: '0.81rem' }}>
                    <div style={{ minWidth: 0 }}>
                      <strong>1. Efficiency (Completeness):</strong> Attributions sum exactly to the
                      prediction gap: <MathFormula tex="\sum_{i=1}^M \phi_i = v(N) - v(\emptyset)" />.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>2. Symmetry:</strong> If <MathFormula tex="v(S \cup \{i\}) = v(S \cup \{j\})" />{' '}
                      for all <MathFormula tex="S" />, then <MathFormula tex="\phi_i = \phi_j" />.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>3. Dummy (Null Player):</strong> If <MathFormula tex="v(S \cup \{i\}) = v(S)" />{' '}
                      for all <MathFormula tex="S" />, then <MathFormula tex="\phi_i = 0" />.
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>4. Linearity (Additivity):</strong> For combined game{' '}
                      <MathFormula tex="v = v_1 + v_2" />, <MathFormula tex="\phi_i(v) = \phi_i(v_1) + \phi_i(v_2)" />.
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="lab-banner lab-banner--ok">
                  <span style={{ fontSize: '0.83rem' }}>
                    <strong>Lloyd Shapley (1953) / Lundberg &amp; Lee (2017):</strong> There is{' '}
                    <em>exactly one</em> attribution formula satisfying all four axioms simultaneously.
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Why can&apos;t we just flip one feature at a time (leave-one-out)? Because nonlinear
                models have <strong>interactions</strong>! Suppose a model outputs 1 only when{' '}
                <em>both</em> Feature A and Feature B equal 1 (an AND gate). Removing A alone drops
                the score by 1, and removing B alone also drops it by 1—summing to 2 instead of 1,
                violating Efficiency!
              </p>
              <p>
                Shapley values solve interaction credit cleanly by averaging feature{' '}
                <MathFormula tex="i" />
                &apos;s marginal gain across <em>every possible order</em> in which features could be
                added to the coalition.
              </p>
            </>
          ),
        },
        {
          id: 'shap-derivation-formula',
          title: 'Deriving the Exact Shapley Weighting Formula',
          subtitle: 'Step-by-step combinatorial proof from random feature arrival orders',
          tag: 'Formal Derivation',
          takeaway:
            'Each coalition S of size |S| receives weight |S|!(M - |S| - 1)! / M!, equal to the fraction of permutations where S precedes feature i.',
          visual: (
            <Derivation
              title="Shapley Value Formula via Uniform Arrival Permutations"
              steps={[
                {
                  label: '1. Marginal Contribution of Player i to Coalition S',
                  tex: '\\Delta_i(S) = v(S \\cup \\{i\\}) - v(S), \\qquad S \\subseteq N \\setminus \\{i\\}',
                  note: 'Measures how much revealing feature i shifts the expected prediction given features S are already known.',
                },
                {
                  label: '2. Average Over All M! Arrival Permutations',
                  tex: '\\phi_i(v) = \\frac{1}{M!} \\sum_{\\pi \\in \\Pi(N)} \\Delta_i\\!\\left(S_\\pi^i\\right)',
                  note: 'Π(N) is the set of all M! orderings of features; S_π^i is the subset of features appearing before i in permutation π.',
                },
                {
                  label: '3. Count Permutations Producing Coalition S Before i',
                  tex: '\\#\\{\\pi : S_\\pi^i = S\\} = |S|! \\cdot (M - |S| - 1)!',
                  note: 'There are |S|! ways to order S before i, and (M − |S| − 1)! ways to order the remaining features after i.',
                },
                {
                  label: '4. Collapse to Subset Sum (Exact Shapley Formula)',
                  tex: '\\phi_i(v) = \\sum_{S \\subseteq N \\setminus \\{i\\}} \\frac{|S|!\\,(M - |S| - 1)!}{M!} \\Big(v(S \\cup \\{i\\}) - v(S)\\Big)',
                  note: 'For M = 3 features: |S| = 0 gives 0!2!/3! = 1/3; |S| = 1 gives 1!1!/3! = 1/6; |S| = 2 gives 2!0!/3! = 1/3.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice how intuitive step 3 is: instead of looping over all{' '}
                <MathFormula tex="M!" /> orderings, we group orderings that place the exact same set{' '}
                <MathFormula tex="S" /> before feature <MathFormula tex="i" />. For{' '}
                <MathFormula tex="M = 3" />, notice the weights sum to{' '}
                <MathFormula tex="\frac{1}{3} + \frac{1}{6} + \frac{1}{6} + \frac{1}{3} = 1" />.
              </p>
              <p>
                Notice also the crucial asymmetry in computational cost: exact summation requires
                evaluating <MathFormula tex="2^M" /> coalitions, which is instant for{' '}
                <MathFormula tex="M = 3" /> (8 subsets) but intractable at{' '}
                <MathFormula tex="M = 200" /> (<MathFormula tex="2^{200} \approx 1.6 \times 10^{60}" />).
              </p>
            </>
          ),
        },
        {
          id: 'shap-worked-3-player-game',
          title: 'Worked 3-Player Credit Game Calculated by Hand',
          subtitle: 'Exact Shapley values for Income (I), DTI (D), and Credit History (H)',
          tag: 'Worked Math',
          fragments: 2,
          takeaway:
            'Hand-computed weights yield φ_I = +0.18, φ_D = −0.06, φ_H = +0.12, summing to +0.24 = v({I,D,H}) − v(∅).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">
                  All 2³ = 8 Coalition Values for Applicant #118 (Baseline v(∅) = 0.50, Full Score = 0.74)
                </div>
                <table className="state-trace-table">
                  <thead>
                    <tr>
                      <th>Coalition S</th>
                      <th>∅</th>
                      <th>&#123;I&#125;</th>
                      <th>&#123;D&#125;</th>
                      <th>&#123;H&#125;</th>
                      <th>&#123;I,D&#125;</th>
                      <th>&#123;I,H&#125;</th>
                      <th>&#123;D,H&#125;</th>
                      <th>&#123;I,D,H&#125;</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={{ fontWeight: 600 }}>v(S)</td>
                      <td className="mono">0.50</td>
                      <td className="mono">0.62</td>
                      <td className="mono">0.38</td>
                      <td className="mono">0.56</td>
                      <td className="mono">0.56</td>
                      <td className="mono">0.74</td>
                      <td className="mono">0.50</td>
                      <td className="mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>0.74</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">
                    Step-by-Step Marginals &amp; Exact Weighted Sums (Weights: 1/3, 1/6, 1/6, 1/3)
                  </div>
                  <div className="kv-list">
                    <div className="kv-row">
                      <span><strong>Income (I):</strong></span>
                      <span className="mono" style={{ color: 'var(--ok)' }}>
                        (1/3)(0.62−0.50) + (1/6)(0.56−0.38) + (1/6)(0.74−0.56) + (1/3)(0.74−0.50) = 0.04+0.03+0.03+0.08 = <strong>+0.18</strong>
                      </span>
                    </div>
                    <div className="kv-row">
                      <span><strong>DTI (D):</strong></span>
                      <span className="mono" style={{ color: 'var(--danger)' }}>
                        (1/3)(0.38−0.50) + (1/6)(0.56−0.62) + (1/6)(0.50−0.56) + (1/3)(0.74−0.74) = −0.04−0.01−0.01+0.00 = <strong>−0.06</strong>
                      </span>
                    </div>
                    <div className="kv-row">
                      <span><strong>History (H):</strong></span>
                      <span className="mono" style={{ color: 'var(--ok)' }}>
                        (1/3)(0.56−0.50) + (1/6)(0.74−0.62) + (1/6)(0.50−0.38) + (1/3)(0.74−0.56) = 0.02+0.02+0.02+0.06 = <strong>+0.12</strong>
                      </span>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="lab-banner lab-banner--ok">
                  <span style={{ fontSize: '0.84rem' }}>
                    <strong>Efficiency Axiom Check:</strong>{' '}
                    <span className="mono">φ_I + φ_D + φ_H = +0.18 − 0.06 + 0.12 = +0.24</span>, which
                    equals <span className="mono">v(&#123;I,D,H&#125;) − v(∅) = 0.74 − 0.50 = +0.24</span>{' '}
                    exactly!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice a subtle interaction hidden in the table: when Income and History are already
                present (<MathFormula tex="v(\{I,H\}) = 0.74" />), adding DTI changes nothing (
                <MathFormula tex="0.74 - 0.74 = 0.00" />), whereas adding DTI to an empty coalition
                drops the score by <MathFormula tex="-0.12" />.
              </p>
              <p>
                If you only checked leave-one-out from the full model, you would falsely conclude{' '}
                <MathFormula tex="\Delta_D = 0" /> (DTI didn&apos;t matter at all!). Shapley weights
                catch the <MathFormula tex="-0.06" /> drag from the smaller coalitions while preserving
                exact Efficiency.
              </p>
            </>
          ),
        },
        {
          id: 'lime-vs-kernelshap-treesha',
          title: 'LIME, KernelSHAP, and Exact TreeSHAP Scaling',
          subtitle: 'How production explainers approximate or accelerate Shapley values',
          tag: 'Algorithms & Check',
          takeaway:
            'LIME fits a local weighted linear model sensitive to kernel width σ; TreeSHAP computes exact conditional Shapley values in polynomial time.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Comparing Production Local Explainers</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem', fontSize: '0.82rem' }}>
                  <div style={{ minWidth: 0 }}>
                    <strong>LIME (Ribeiro et al., 2016):</strong> Perturbs <MathFormula tex="x" />{' '}
                    to sample neighbors <MathFormula tex="z'" />, weights by proximity{' '}
                    <MathFormula tex="\pi_x(z) = \exp(-D(x, z)^2 / \sigma^2)" />, and fits sparse
                    ridge regression:
                    <MathFormula tex="\arg\min_{g \in G} \mathcal{L}(f, g, \pi_x) + \Omega(g)" display />
                    <em>Weakness:</em> Does not satisfy Efficiency/Dummy axioms and fluctuates wildly
                    with kernel width <MathFormula tex="\sigma" />.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>KernelSHAP vs. TreeSHAP (Lundberg et al.):</strong> KernelSHAP shows
                    LIME&apos;s objective recovers exact Shapley values if{' '}
                    <MathFormula tex="\pi_x(z')" /> uses the Shapley kernel{' '}
                    <MathFormula tex="\frac{M - 1}{\binom{M}{|z'|}|z'|(M - |z'|)}" />.
                    <br />
                    <strong>TreeSHAP:</strong> Exploits decision-tree paths to compute exact Shapley
                    values in <MathFormula tex="O(T L D^2)" /> time (<MathFormula tex="T" /> trees,{' '}
                    <MathFormula tex="L" /> leaves, depth <MathFormula tex="D" />) instead of{' '}
                    <MathFormula tex="O(2^M)" />!
                  </div>
                </div>
              </div>

              <CheckQuestion
                prompt="A fraud team switches from KernelSHAP (500 background samples) to TreeSHAP on a 300-tree XGBoost model with 60 features. Why does TreeSHAP run 100x faster while eliminating sampling variance?"
                scenario="M = 60 features; T = 300 trees; max depth D = 6; L = 64 leaves."
                options={[
                  {
                    id: 'a',
                    label: 'TreeSHAP caches global split gains and reuses them for every user',
                    detail: 'Outputs identical global rankings per transaction',
                  },
                  {
                    id: 'b',
                    label: 'TreeSHAP tracks coalition sizes recursively down tree paths in O(TLD²) exact polynomial time',
                    detail: 'Avoids exponential 2^M subset sampling',
                  },
                  {
                    id: 'c',
                    label: 'TreeSHAP drops all features outside the top 5 splits before computing coalitions',
                    detail: 'Reduces M from 60 to 5',
                  },
                  {
                    id: 'd',
                    label: 'TreeSHAP fits a single global LIME ridge surrogate over all 300 trees',
                    detail: 'Replaces trees with linear weights',
                  },
                ]}
                correctId="b"
                explanation="TreeSHAP pushes coalition proportions simultaneously down each tree's split path, reducing exponential O(2^M) coalition enumeration to exact O(TLD²) polynomial time with zero Monte Carlo sampling noise."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the practical engineering boundary: <strong>TreeSHAP</strong> only works for
                tree ensembles (XGBoost, LightGBM, CatBoost, Random Forests), and comes in two
                flavors: <code>tree_path_dependent</code> (fast, approximates observational
                conditioning using training leaf counts) and <code>interventional</code> (requires a
                small background dataset, breaking feature correlations).
              </p>
              <p>
                For neural networks and black-box APIs, teams rely on{' '}
                <strong>DeepSHAP / Integrated Gradients</strong> (when gradients exist) or{' '}
                <strong>KernelSHAP / permutation sampling</strong> (when only queries exist)—which
                brings us directly to the gradient and off-manifold hazards in Topic 8.2.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
