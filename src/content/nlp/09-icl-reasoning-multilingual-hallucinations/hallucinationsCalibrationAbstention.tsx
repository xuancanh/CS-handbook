import type { Topic } from '@/types/content';
import { CheckQuestion, Derivation, Fragment, MathFormula } from '@/primitives';
import { IclReasoningCalibrationLab } from './labs/IclReasoningCalibrationLab';

function HallucinationTaxonomySvg() {
  return (
    <svg
      viewBox="0 0 820 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Taxonomy comparing Intrinsic Hallucination contradicting source context versus Extrinsic Hallucination unverifiable from source context"
    >
      <rect x="14" y="14" width="792" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="32" y="36" fontSize="11.3" fontWeight="700" fill="var(--text)">
        Hallucination Taxonomy Relative to Source Context C: Intrinsic vs. Extrinsic
      </text>

      <rect x="28" y="48" width="764" height="36" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="410" y="70" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Source Context C: &quot;Loom launched v1 in Zurich in 2023 with 12 engineers.&quot;
      </text>

      {/* Left: Intrinsic */}
      <rect x="28" y="96" width="372" height="102" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="214" y="117" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
        1. Intrinsic Hallucination (Contradicts C)
      </text>
      <text x="214" y="136" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
        &quot;Loom launched v1 in Berlin in 2021.&quot;
      </text>
      <text x="214" y="156" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        Directly conflicts with facts present in C!
      </text>
      <text x="214" y="178" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--danger)">
        NLI Signal: P(Contradiction | C, y) ≈ 1.0
      </text>

      {/* Right: Extrinsic */}
      <rect x="420" y="96" width="372" height="102" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="606" y="117" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">
        2. Extrinsic Hallucination (Unverifiable from C)
      </text>
      <text x="606" y="136" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text)">
        &quot;Loom raised $18M from Sequoia.&quot;
      </text>
      <text x="606" y="156" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        Neither entailed nor contradicted by C (often false, sometimes accidentally true!).
      </text>
      <text x="606" y="178" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--warn)">
        NLI Signal: P(Neutral | C, y) ≈ 1.0
      </text>
    </svg>
  );
}

export const hallucinationsCalibrationAbstentionTopic: Topic = {
  id: 'hallucinations-calibration-abstention',
  number: '9.4',
  title: 'Intrinsic vs. Extrinsic Hallucinations, Calibration & Abstention',
  summary:
    'Distinguish source-contradicting intrinsic errors from ungrounded extrinsic claims, measure ECE & semantic entropy, and enforce risk-controlled abstention.',
  status: 'ready',
  sections: [
    {
      id: 'hallucination-taxonomy-ece-abstention',
      number: '9.4.1',
      title: 'Hallucination Taxonomy, Confidence Calibration (ECE) & Selective Abstention',
      depth: 'sota',
      summary:
        'Classify intrinsic vs. extrinsic hallucinations, compute Expected Calibration Error (ECE) by hand, apply semantic entropy, and deploy conformal abstention.',
      prerequisites: ['Chapters 8 & 9.1–9.2 (NLI Factuality & CoT-SC)'],
      terms: [
        'intrinsic hallucination',
        'extrinsic hallucination',
        'context-memory conflict',
        'Expected Calibration Error',
        'semantic entropy',
        'selective abstention',
      ],
      slides: [
        {
          id: 'hal-vocab-primer',
          title: 'Two Distinct Ways NLP Models Hallucinate — and How Calibration Stops Them',
          subtitle: 'Contradicting the provided context vs. inventing unsupported facts from parametric memory.',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway:
            'Truthfulness requires separating intrinsic errors (conflict with context) from extrinsic errors (unsupported additions), and knowing when to say "I don’t know."',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div
                className="panel-box"
                style={{
                  borderLeft: '3px solid var(--ok)',
                  padding: '0.55rem 0.8rem',
                  fontSize: '0.82rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <strong style={{ color: 'var(--ok)' }}>Motivating Problem:</strong> In enterprise NLP, a model that
                is right 85% of the time yet confidently fabricates citations on the remaining 15% is unusable. Users
                can tolerate <em>&quot;The document does not specify&quot;</em>; they cannot tolerate{' '}
                <strong>overconfident fabrications</strong>!
              </div>

              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--danger)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Hallucination Taxonomy (Maynez / Ji et al.)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Intrinsic Hallucination:</strong> Output <em>directly contradicts</em> the source
                        document (e.g., wrong date, negated claim, swapped entity).
                      </li>
                      <li>
                        <strong>Extrinsic Hallucination:</strong> Output introduces information{' '}
                        <em>not verifiable from the source</em> (even if accidentally true in real life, it violates
                        context faithfulness!).
                      </li>
                      <li>
                        <strong>Parametric vs. Contextual Conflict:</strong> Model&apos;s memorized pretraining weight
                        overrides fresh facts written in the prompt!
                      </li>
                    </ul>
                  </div>
                </Fragment>

                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Calibration &amp; Abstention Metrics
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Expected Calibration Error (ECE):</strong> Weighted gap between predicted confidence{' '}
                        <MathFormula tex="\hat{p}" /> and empirical accuracy across probability bins.
                      </li>
                      <li>
                        <strong>Semantic Entropy (Farquhar et al.):</strong> Sample <MathFormula tex="K" /> answers,
                        cluster paraphrases using bidirectional NLI, and compute entropy over <em>meaning clusters</em>!
                      </li>
                      <li>
                        <strong>Selective Prediction / Abstention:</strong> Refuse to answer when confidence{' '}
                        <MathFormula tex="< \tau" />, trading coverage for guaranteed low error risk.
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Notice why <strong>Semantic Entropy</strong> is much sharper than raw token log-probability: if a model is
              uncertain how to <em>phrase</em> a true fact (<code>&quot;Zurich&quot;</code> vs{' '}
              <code>&quot;in the city of Zurich&quot;</code>), token-level entropy looks artificially high even though
              meaning is 100% certain! Clustering samples by semantic equivalence via NLI isolates genuine{' '}
              <em>epistemic uncertainty</em>.
            </p>
          ),
        },
        {
          id: 'hal-taxonomy-svg',
          title: 'Intrinsic Contradiction vs. Extrinsic Fabrication',
          subtitle: 'Mapping the two hallucination classes directly to NLI Contradiction and Neutral outcomes.',
          tag: 'Taxonomy Diagram',
          visual: <HallucinationTaxonomySvg />,
          notes: (
            <p>
              An overlooked subtlety in production: suppose the source says <em>&quot;Loom launched v1 in Zurich&quot;</em>{' '}
              and the LLM adds <em>&quot;located in Switzerland&quot;</em>. Strictly speaking, <em>&quot;located in
              Switzerland&quot;</em> is extrinsic to that sentence (world knowledge), whereas{' '}
              <em>&quot;raised $18M from Sequoia&quot;</em> is an ungrounded extrinsic fabrication. Policy teams must
              decide whether benign background world knowledge is allowed or whether strict closed-context grounding is
              enforced!
            </p>
          ),
        },
        {
          id: 'hal-worked-ece-example',
          title: 'Worked Example: Computing Expected Calibration Error (ECE) & Selective Risk',
          subtitle: 'Evaluating calibration and abstention trade-offs on a 10-query probe by hand.',
          tag: 'Worked Example',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Two-Bin Summary Over N = 10 Questions</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  • <strong>Bin 1 (High Conf <MathFormula tex="[0.8, 1.0]" />):</strong>{' '}
                  <MathFormula tex="n_1 = 6" /> items, avg confidence <MathFormula tex="\text{conf}_1 = 0.90" />,
                  empirical accuracy <MathFormula tex="\text{acc}_1 = 5/6 \approx 0.833" />.
                  <br />• <strong>Bin 2 (Low Conf <MathFormula tex="[0.4, 0.8)" />):</strong>{' '}
                  <MathFormula tex="n_2 = 4" /> items, avg confidence <MathFormula tex="\text{conf}_2 = 0.60" />,
                  empirical accuracy <MathFormula tex="\text{acc}_2 = 1/4 = 0.250" /> (badly overconfident!).
                </div>
              </div>

              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Step 1: Compute ECE</div>
                    <MathFormula
                      display
                      tex="\text{ECE} = \frac{6}{10}|0.833 - 0.90| + \frac{4}{10}|0.250 - 0.60|"
                    />
                    <MathFormula display tex="= 0.040 + 0.140 = \mathbf{0.180}\text{ (18% miscalibration!)}" />
                  </div>
                </Fragment>

                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Step 2: Selective Abstention at τ = 0.80</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Abstain on Bin 2 (<MathFormula tex="n_2 = 4" /> queries):
                      <br />• <strong>Coverage:</strong> <MathFormula tex="6 / 10 = 60\%" />
                      <br />• <strong>Answered Accuracy:</strong> jumps from <MathFormula tex="60\% \to \mathbf{83.3\%}" />!
                      <br />• <strong>Selective Error Risk:</strong> drops from <MathFormula tex="40\% \to \mathbf{16.7\%}" />!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Notice how RLHF-tuned models often look sharp on Bin 1 accuracy yet exhibit severe overconfidence in Bin 2
              (verbalizing <em>&quot;90% sure&quot;</em> or concentrated softmax logits on wrong obscure trivia).
              Temperature scaling, Platt scaling on validation probes, or semantic-entropy gating restores reliable
              confidence!
            </p>
          ),
        },
        {
          id: 'hal-lab-slide',
          title: 'Interactive Lab: Few-Shot Calibration, CoT-SC & Abstention Curve',
          subtitle: 'Test prompt-bias debiasing and sweep CoT-SC sample budgets & abstention thresholds live.',
          tag: 'Interactive Lab',
          visual: <IclReasoningCalibrationLab />,
          notes: (
            <p>
              Explore both modes: in <strong>Few-Shot Calibration</strong>, flip between <code>2 Neg → 2 Pos</code> and{' '}
              <code>3 Pos / 1 Neg</code> to watch raw ICL flip wrong, then turn on Contextual Calibration. In{' '}
              <strong>CoT-SC &amp; Abstention Curve</strong>, raise <MathFormula tex="K" /> from 1 to 7 and slide{' '}
              <MathFormula tex="\tau_{\text{conf}}" /> to see how abstaining on uncertain queries drives selective risk
              down.
            </p>
          ),
        },
        {
          id: 'hal-derivation-and-check',
          title: 'Semantic Entropy Equations & Retrieval Check',
          subtitle: 'Verify the exact semantic-clustering uncertainty score and distinguish intrinsic vs. extrinsic hallucinations.',
          tag: 'Theory & Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Derivation
                title="ECE & Semantic Entropy Over Equivalence Classes"
                steps={[
                  {
                    label: 'Expected Calibration Error (M Bins)',
                    tex: '\\text{ECE} = \\sum_{m=1}^M \\frac{|B_m|}{N} \\big| \\text{acc}(B_m) - \\text{conf}(B_m) \\big|',
                    note: 'Measures weighted reliability-diagram deviation; 0.0 means predicted probabilities match empirical correctness.',
                  },
                  {
                    label: 'Semantic Entropy (Cluster-Level Uncertainty)',
                    tex: 'SE(x) = -\\sum_{c \\in \\mathcal{C}} P(c \\mid x) \\log P(c \\mid x), \\quad P(c \\mid x) = \\sum_{y \\in c} P(y \\mid x)',
                    note: 'Clusters c group generated strings y that mutually entail each other under bidirectional NLI.',
                  },
                ]}
              />

              <CheckQuestion
                scenario='Context C states: "Dr. Lin published the Exo-9 paper in Nature in 2024." Model A answers: "Dr. Lin published Exo-9 in Science in 2024." Model B answers: "Dr. Lin published Exo-9 in Nature in 2024 while advising CERN."'
                prompt="How are Model A's and Model B's errors classified under the NLP hallucination taxonomy?"
                options={[
                  {
                    id: 'a',
                    label: 'Both A and B are intrinsic hallucinations because both mention institutions',
                    detail: 'All entity errors are intrinsic',
                  },
                  {
                    id: 'b',
                    label: 'Model A is extrinsic (Nature is not Science) and Model B is intrinsic (CERN contradicts Nature)',
                    detail: 'Reversed definitions',
                  },
                  {
                    id: 'c',
                    label: 'Neither is a hallucination if CERN actually employs Dr. Lin in the real world',
                    detail: 'World truth overrides source grounding',
                  },
                  {
                    id: 'd',
                    label: 'Model A is an Intrinsic Hallucination (directly contradicts Nature in C); Model B is an Extrinsic Hallucination (advising CERN is unverifiable from C)',
                    detail: 'Intrinsic = contradicts source C; Extrinsic = unsupported/unverifiable from C',
                  },
                ]}
                correctId="d"
                explanation="Hallucination taxonomy in grounded NLP is always defined relative to source context C: Model A contradicts 'Nature' with 'Science' (Intrinsic), while Model B injects 'advising CERN' which cannot be verified from C (Extrinsic)."
              />
            </div>
          ),
          notes: (
            <p>
              That wraps up Chapter 9! You now have the full toolkit for understanding why ICL works (and misfires), how
              CoT-SC marginalizes reasoning paths, why script fertility and code-switching punish multilingual users, and
              how to calibrate and gate hallucinations cleanly.
            </p>
          ),
        },
      ],
    },
  ],
};
