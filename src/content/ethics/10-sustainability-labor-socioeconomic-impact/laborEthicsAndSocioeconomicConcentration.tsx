import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MathFormula, StateTrace } from '@/primitives';

function DataLabelingSupplyChainSvg() {
  return (
    <svg
      viewBox="0 0 820 260"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="AI data-labeling supply chain from model lab through BPO subcontractors to annotators with engineering and labor safeguards"
    >
      {/* Box 1: Model Lab */}
      <rect x="20" y="30" width="180" height="190" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="110" y="54" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        1. Frontier / Product Lab
      </text>
      <text x="110" y="78" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        Orders RLHF rankings,
      </text>
      <text x="110" y="95" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        safety red-teaming &amp;
      </text>
      <text x="110" y="112" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        toxicity filter labels
      </text>
      <rect x="34" y="132" width="152" height="72" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="110" y="152" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)">
        Engineering Mitigation
      </text>
      <text x="110" y="169" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Pre-filter extreme CSAM/gore;
      </text>
      <text x="110" y="184" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        text-only summaries &amp; blur
      </text>

      <line x1="200" y1="125" x2="235" y2="125" stroke="var(--accent)" strokeWidth="2" />

      {/* Box 2: BPO / Subcontractors */}
      <rect x="235" y="30" width="185" height="190" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="327" y="54" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">
        2. BPO &amp; Subcontractors
      </text>
      <text x="327" y="78" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        Opaque multi-tier outsourcing
      </text>
      <text x="327" y="95" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        compresses margins &amp; hides
      </text>
      <text x="327" y="112" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        working conditions
      </text>
      <rect x="250" y="132" width="155" height="72" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="327" y="152" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--text)">
        PAI Sourcing Audit
      </text>
      <text x="327" y="169" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Ban blind sub-tiering; enforce
      </text>
      <text x="327" y="184" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        local living-wage floor
      </text>

      <line x1="420" y1="125" x2="455" y2="125" stroke="var(--accent)" strokeWidth="2" />

      {/* Box 3: Annotator Exposure */}
      <rect x="455" y="30" width="165" height="190" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="537" y="54" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        3. Human Annotators
      </text>
      <text x="537" y="78" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        Piece-rate quotas, unpaid
      </text>
      <text x="537" y="95" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        wait time, traumatic content
      </text>
      <text x="537" y="112" textAnchor="middle" fontSize="9.1" fill="var(--text-secondary)">
        &amp; rigid rejection rules
      </text>
      <rect x="470" y="132" width="135" height="72" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="537" y="152" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--danger)">
        Psychosocial Risk
      </text>
      <text x="537" y="169" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        PTSD, burnout, wage theft
      </text>
      <text x="537" y="184" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        via arbitrary rejections
      </text>

      <line x1="620" y1="125" x2="650" y2="125" stroke="var(--ok)" strokeWidth="2" />

      {/* Box 4: Verified Safeguards */}
      <rect x="650" y="30" width="150" height="190" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="725" y="54" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        4. Worker Safeguards
      </text>
      <text x="725" y="80" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        • Paid hourly + prep time
      </text>
      <text x="725" y="100" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        • Shift rotation &amp; exposure
      </text>
      <text x="725" y="115" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        caps on graphic queues
      </text>
      <text x="725" y="138" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        • On-site clinical care
      </text>
      <text x="725" y="158" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        • Opt-out without penalty
      </text>
      <text x="725" y="178" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
        • Fair dispute appeals
      </text>
      <text x="725" y="204" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="var(--ok)">
        Higher label quality too!
      </text>
    </svg>
  );
}

export const laborEthicsSocioeconomicTopic: Topic = {
  id: 'labor-ethics-and-socioeconomic-concentration',
  number: '10.3',
  title: 'Data-Labeling Labor Ethics, Open-Weight vs. Closed-API Concentration & Displacement',
  summary:
    'Audit hidden data-labeling supply chains against responsible sourcing standards and evaluate compute/data concentration across proprietary APIs vs. open-weight ecosystems.',
  status: 'ready',
  sections: [
    {
      id: 'data-labeling-labor-and-fair-sourcing',
      number: '10.3.1',
      title: 'Invisible Supply Chains: Data-Labeling Labor, Psychosocial Harm & Fair Sourcing',
      depth: 'internals',
      summary:
        'How RLHF and safety classifiers rely on outsourced microwork, the psychosocial and wage pathologies involved, and concrete engineering/procurement mitigations.',
      terms: [
        'RLHF & Safety Annotation',
        'Ghost Work / Microwork',
        'Piece-Rate Wage Theft',
        'Psychosocial Exposure Caps',
        'PAI Responsible Sourcing',
      ],
      slides: [
        {
          id: 'invisible-data-labor-primer',
          title: 'The Human Infrastructure Behind "Automated" AI Safety',
          subtitle: 'Why RLHF preference pairs and toxicity filters carry real labor and trauma costs',
          tag: 'Motivation & Vocab',
          fragments: 2,
          takeaway:
            'Safe AI outputs depend heavily on human preference labelers and safety annotators who frequently absorb severe trauma and precarious piece-rate pay.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner lab-banner--warn">
                <span style={{ fontSize: '0.86rem' }}>
                  <strong>The Invisible Human Layer:</strong> Every polished chatbot refusal and
                  safe image filter rests on millions of human preference comparisons, red-team
                  transcripts, and extreme-harm tags. When labs outsource this work through
                  multi-tier BPOs in low-wage regions, safety for end-users can be bought at the
                  cost of trauma and exploitation for annotators.
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Economic &amp; Algorithmic Management Traps</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Piece-Rate &amp; Unpaid Prep:</strong> Crowd platforms often pay per
                      submitted label while leaving unpaid instruction reading, queue wait times,
                      and rejected tasks—dropping effective hourly earnings well below local living
                      wages.
                      <br />
                      <strong>Surveillance &amp; Arbitrary Bans:</strong> Keystroke/webcam tracking
                      and opaque automated rejection penalties strip workers of due process.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Psychosocial Exposure Harm</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Safety-classifier queues expose annotators for 8-hour shifts to graphic
                      violence, self-harm, CSAM, and hate speech. Without explicit exposure caps,
                      informed consent, and trauma counseling, workers suffer measurable PTSD—and
                      rushed workers produce noisy safety labels!
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Partnership on AI (PAI) Responsible Sourcing Guidelines</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Mandates transparent supply-chain disclosure (no hidden sub-tiering), local
                    living-wage floors covering full active + training hours, clear content
                    warnings before accepting queues, and opt-out rights without financial penalty.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice that labor ethics is not purely an HR or legal problem—it is directly
                coupled to <strong>engineering and data-pipeline design</strong>! When an engineer
                ships an unfiltered scraping dump directly to human annotators under aggressive
                20-second-per-item quotas, both worker welfare and label reliability collapse
                together.
              </p>
            </>
          ),
        },
        {
          id: 'supply-chain-mitigations-diagram',
          title: 'Mapping the AI Annotation Supply Chain & Engineering Controls',
          subtitle: 'Combining pre-filtering software, vendor transparency, and worker safeguards',
          tag: 'Supply Chain Model',
          takeaway:
            'Pre-filtering extreme media, banning opaque subcontracting, and paying hourly living wages protect both annotators and model quality.',
          visual: <DataLabelingSupplyChainSvg />,
          notes: (
            <>
              <p>Walk through the four columns of the diagram:</p>
              <ol>
                <li>
                  <strong>Pre-Filtering at the Lab (Col 1):</strong> Before humans touch raw queues,
                  automated hash-matching (PhotoDNA / NCMEC lists), audio/video muting, grayscaling,
                  and blurred-thumbnail toggles drastically reduce acute visual trauma.
                </li>
                <li>
                  <strong>Contract Transparency (Col 2):</strong> Banning unapproved sub-tiering
                  prevents prime vendors from pocketing margins while subcontracting to unregulated
                  sweatshops.
                </li>
                <li>
                  <strong>Queue &amp; Shift Design (Col 4):</strong> Rotating workers out of
                  high-severity safety queues after 2 hours/day, paying hourly (including paid
                  debrief/wellness breaks), and honoring penalty-free task skips cuts burnout and
                  improves inter-annotator agreement (Cohen&apos;s κ).
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'vendor-sourcing-audit-trace-check',
          title: 'Auditing an Annotation Pipeline & Check',
          subtitle: 'Tracing vendor compliance failures and engineering fixes across 3 audit checkpoints',
          tag: 'Audit Trace & Check',
          takeaway:
            'Low-cost per-label bids often hide unpaid waiting time, sub-tier outsourcing, and zero trauma protection.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <StateTrace
                title="Vendor RFx & Annotation Pipeline Audit (PAI Guidelines)"
                columns={['Audit Dimension', 'Failing Vendor Practice', 'Remediated Engineering Spec']}
                steps={[
                  {
                    label: '1. Compensation Model',
                    summary: 'Inspecting effective hourly take-home pay including training & wait time.',
                    status: 'fault',
                    state: {
                      'Pay Structure': '$0.04 / task piece-rate; 35% unpaid idle queue time',
                      'Rejection Policy': 'Automated silent rejection forfeits pay',
                      'Effective Hourly Rate': 'Below local living wage ($1.85/hr)',
                      'Audit Verdict': 'FAIL — Switch to hourly living-wage floor + appeal queue',
                    },
                  },
                  {
                    label: '2. Harm Exposure & UI',
                    summary: 'Inspecting safety-classifier annotation tool UX and shift duration.',
                    status: 'normal',
                    state: {
                      'Media Controls': 'Auto-play raw video & audio enabled by default',
                      'Shift Caps': '8 hrs/day consecutive graphic harm queue',
                      'Opt-Out Policy': 'Skipping graphic items lowers worker accuracy score',
                      'Audit Verdict': 'FAIL — Add blur/mute defaults, 2h cap & penalty-free skip',
                    },
                  },
                  {
                    label: '3. Subcontracting Chain',
                    summary: 'Verifying labor origin against vendor contract.',
                    status: 'ok',
                    state: {
                      'Tier Disclosure': '100% W-2 / direct-contract roster audited quarterly',
                      'Clinical Support': 'On-staff trauma counseling + paid wellness hours',
                      'Label Quality (κ)': 'Inter-annotator Cohen κ rose from 0.58 → 0.81',
                      'Audit Verdict': 'PASS — Ethical sourcing & cleaner RLHF signal',
                    },
                  },
                ]}
              />

              <CheckQuestion
                prompt="An ML team needs 500,000 toxicity labels for image-text pairs. Vendor X bids 70% cheaper than competitors using piece-rate microworkers, auto-playing unblurred queues, and an automated rule that voids payment whenever a worker skips an item. Beyond worker ethics, why does this setup also degrade the ML model?"
                scenario="Safety classifier will be trained directly on the collected human labels."
                options={[
                  {
                    id: 'a',
                    label: 'Piece-rate incentives cause workers to switch to C2PA soft-binding manifests automatically',
                    detail: 'Unrelated to C2PA',
                  },
                  {
                    id: 'b',
                    label: 'Hourly living wages violate differential privacy composition bounds',
                    detail: 'Compensation has no effect on DP epsilon',
                  },
                  {
                    id: 'c',
                    label: 'Auto-playing unblurred queues eliminates all reconstruction dark matter in SAEs',
                    detail: 'Unrelated to SAEs',
                  },
                  {
                    id: 'd',
                    label: 'Time-pressured piece-rate workers and traumatized annotators rubber-stamp noisy labels rather than skipping or deliberating carefully, poisoning classifier precision',
                    detail: 'Garbage-in garbage-out from perverse incentives and burnout',
                  },
                ]}
                correctId="d"
                explanation="Penalizing skips and paying aggressive piece rates forces exhausted workers to click rapidly without careful reading—producing high label noise and systematic mislabeling on nuanced safety boundaries."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how consistently empirical annotation studies confirm step 3: fair hourly
                pay, reasonable pacing, and clear edge-case rubrics raise inter-annotator agreement
                and reduce downstream false-positive toxicity flags.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'compute-concentration-open-vs-closed-economics',
      number: '10.3.2',
      title: 'Compute Concentration, Open-Weight vs. Closed-API Economics & Socioeconomic Impact',
      depth: 'sota',
      summary:
        'Compare open-weight vs. closed-API governance models, analyze hyperscaler compute/data oligopolies, and examine AI labor displacement and creator attribution.',
      terms: [
        'Compute Concentration',
        'Open-Weight vs. Closed-API',
        'Staged Release',
        'Public Compute Commons (NAIRR)',
        'Skill-Biased Augmentation',
      ],
      slides: [
        {
          id: 'open-weight-vs-closed-api-moat',
          title: 'Who Controls Frontier AI? Compute Concentration vs. Open Weights',
          subtitle: 'Weighing oligopoly and surveillance risks against unrevocable dual-use proliferation',
          tag: 'Socioeconomic SOTA',
          fragments: 2,
          takeaway:
            'Closed APIs concentrate economic rent and censorship power in a few hyperscalers, while fully open weights maximize auditability and local privacy at the cost of irrevocable misuse risk.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner lab-banner--warn">
                <span style={{ fontSize: '0.86rem' }}>
                  <strong>The Structural Tension:</strong> Training frontier foundation models now
                  requires <MathFormula tex="\$100\text{M}\text{–}\$1\text{B}+" /> GPU clusters,
                  custom interconnects, and proprietary user feedback flywheels—concentrating power
                  in a handful of cloud hyperscalers. Yet releasing raw frontier weights publicly is
                  permanent and irrevocable once dangerous capabilities emerge.
                </span>
              </div>

              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Four Ecosystem Release &amp; Governance Models</div>
                  <table className="state-trace-table">
                    <thead>
                      <tr>
                        <th>Model</th>
                        <th>Auditability &amp; Privacy</th>
                        <th>Market Competition</th>
                        <th>Dual-Use / Misuse Control</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600 }}>1. Closed Proprietary API</td>
                        <td className="mono" style={{ color: 'var(--warn)' }}>Opaque (Prompts leave org)</td>
                        <td className="mono" style={{ color: 'var(--danger)' }}>High rent concentration</td>
                        <td className="mono" style={{ color: 'var(--ok)' }}>Revocable &amp; monitored</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600 }}>2. Gated / Vetted Research Weights</td>
                        <td className="mono" style={{ color: 'var(--ok)' }}>Auditable by vetted peers</td>
                        <td className="mono" style={{ color: 'var(--warn)' }}>Moderate (Gatekeeper risk)</td>
                        <td className="mono" style={{ color: 'var(--warn)' }}>Controlled, leak risk</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600 }}>3. Fully Open Weights (+ Open Data)</td>
                        <td className="mono" style={{ color: 'var(--ok)' }}>Full local privacy &amp; audit</td>
                        <td className="mono" style={{ color: 'var(--ok)' }}>Anti-monopoly / sovereign</td>
                        <td className="mono" style={{ color: 'var(--danger)' }}>Irrevocable once public</td>
                      </tr>
                      <tr className="state-trace-row changed">
                        <td style={{ fontWeight: 600 }}>4. Public Compute Commons (NAIRR)</td>
                        <td className="mono" style={{ color: 'var(--ok)' }}>Academic &amp; civic audits</td>
                        <td className="mono" style={{ color: 'var(--ok)' }}>Lowers entry barrier</td>
                        <td className="mono" style={{ color: 'var(--ok)' }}>Paired with governance gates</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Labor Market Impact &amp; Creator Compensation</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Empirical workplace studies (e.g. Noy &amp; Zhang; Brynjolfsson et al.) show
                    genAI often compresses productivity gaps by lifting junior workers—yet risks{' '}
                    <strong>hollowing out entry-level apprenticeships</strong> (junior coders,
                    illustrators, support writers) unless firms invest in retraining and fair
                    licensing/royalties for training corpora.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <strong>open-weight</strong> vs. <strong>open-source</strong> matters
                technically: many &ldquo;open&rdquo; models release weights under custom licenses
                without disclosing pretraining datasets, filtering scripts, or RLHF pipelines (Open
                Source Initiative OSAID definition requires data information, training code, and
                weights).
              </p>
              <Callout kind="research" title="The Marginal-Risk Principle (Kapoor et al., 2024)">
                Instead of banning open weights broadly or releasing everything blindly, evaluate{' '}
                <strong>marginal risk</strong>: does releasing weights for Model X meaningfully
                raise real-world catastrophic risk <em>beyond</em> what search engines, closed APIs,
                and existing open models already enable? Below ASL-3 / high CBRN-cyber thresholds,
                open weights strengthen independent safety research, local privacy, and competition!
              </Callout>
            </>
          ),
        },
        {
          id: 'ethics-capstone-synthesis-check',
          title: 'Book #39 Capstone Synthesis Check',
          subtitle: 'Integrating sustainability, labor ethics, provenance, explainability, and governance',
          tag: 'Capstone Check',
          takeaway:
            'Responsible AI engineering balances accuracy, privacy, fairness, explainability, provenance, labor welfare, and physical resource sustainability together.',
          visual: (
            <CheckQuestion
              prompt="A national healthcare consortium wants to deploy a clinical triage assistant while minimizing patient privacy risk, vendor lock-in, and datacenter carbon/water impact. Which engineering architecture best balances these socio-technical constraints?"
              scenario="System summarizes clinical notes locally and routes complex queries only when needed."
              options={[
                {
                  id: 'a',
                  label: 'Send raw patient charts unencrypted to the largest proprietary frontier reasoning API for every trivial lookup, using evaporative-cooled coal clusters',
                  detail: 'Maximizes privacy exposure, lock-in, and 20x token energy',
                },
                {
                  id: 'b',
                  label: 'Deploy an open-weight 8B model exclusively with zero human oversight or EU AI Act Annex III logging',
                  detail: 'Violates High-Risk medical safety, oversight, and logging rules',
                },
                {
                  id: 'c',
                  label: 'Route routine tasks to a quantized open-weight model hosted in a local clean-grid dry-chiller cluster (full privacy + low Wh/query), keep Annex III human oversight & local attribution logs, and enforce living-wage clinical annotation sourcing',
                  detail: 'Co-optimizes privacy, competition, GreenOps, governance, and labor',
                },
                {
                  id: 'd',
                  label: 'Train a fresh 400B model from scratch weekly and offset all emissions with unbundled annual solar RECs',
                  detail: 'Wastes training energy and relies on paper REC accounting',
                },
              ]}
              correctId="c"
              explanation="Hosting a right-sized quantized open-weight model locally keeps PHI private and cuts per-query energy 10–20x, dry-chiller clean-grid hosting slashes Scope 2 + WUE, Annex III logging/human oversight preserves clinical safety, and fair-sourced clinical annotation ensures label integrity."
            />
          ),
          notes: (
            <>
              <p>
                Congratulations on completing Chapter 10 and Book #39! Across Chapters 8–10, you now
                have the full Staff-level toolkit for <strong>Explainability &amp; Recourse</strong>{' '}
                (SHAP, IG, counterfactuals, SAEs, Reg B/Art. 86),{' '}
                <strong>Provenance &amp; Frontier Governance</strong> (C2PA, Kirchenbauer/SynthID,
                calibration, RSP/EU AI Act), and{' '}
                <strong>Physical &amp; Socio-Economic Sustainability</strong> (PUE/WUE, Scope 2/3,
                carbon-aware GreenOps, labor sourcing, and compute concentration).
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
