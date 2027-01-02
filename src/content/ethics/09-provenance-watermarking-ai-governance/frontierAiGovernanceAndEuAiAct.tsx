import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MathFormula } from '@/primitives';

function RspPreparednessGateSvg() {
  return (
    <svg
      viewBox="0 0 820 265"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Conditional Responsible Scaling Policy gating training and deployment behind dangerous-capability evaluations and model-weight security levels"
    >
      {/* Left: Compute Scaling & Pre-Eval */}
      <rect x="20" y="30" width="185" height="200" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="112" y="54" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        1. Capability Scaling
      </text>
      <text x="112" y="76" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        2×–10× effective compute
      </text>
      <text x="112" y="93" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        or scaffolding / RL boost
      </text>
      <rect x="36" y="114" width="153" height="96" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="112" y="135" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--text)">
        Dangerous Capability Evals
      </text>
      <text x="112" y="154" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        • CBRN uplift vs. search
      </text>
      <text x="112" y="170" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        • Autonomous cyber exploit
      </text>
      <text x="112" y="186" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        • Autonomous AI R&amp;D / ARA
      </text>

      {/* Arrow */}
      <line x1="205" y1="130" x2="245" y2="130" stroke="var(--accent)" strokeWidth="2" />

      {/* Center: Threshold Decision Gate */}
      <rect x="245" y="30" width="235" height="200" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="362" y="54" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--warn)">
        2. Red-Line Threshold Gate
      </text>
      <rect x="262" y="74" width="201" height="62" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="362" y="95" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        Below ASL-3 / High Threshold
      </text>
      <text x="362" y="113" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Proceed with standard safety &amp; evals
      </text>

      <rect x="262" y="150" width="201" height="64" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="362" y="171" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">
        Threshold Reached (or Ambiguous!)
      </text>
      <text x="362" y="189" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        HALT scaling / release until controls pass
      </text>

      {/* Arrow */}
      <line x1="480" y1="130" x2="520" y2="130" stroke="var(--accent)" strokeWidth="2" />

      {/* Right: Required Mitigations */}
      <rect x="520" y="30" width="280" height="200" rx="8" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="660" y="54" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--purple)">
        3. Mandatory Safeguards (2 Track Split)
      </text>
      <rect x="536" y="72" width="248" height="68" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="660" y="92" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--purple)">
        Deployment Safeguards
      </text>
      <text x="660" y="109" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">
        Input/output classifiers, prompt-jailbreak
      </text>
      <text x="660" y="124" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">
        defense, KYC access tiers, no open weights
      </text>

      <rect x="536" y="150" width="248" height="68" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="660" y="170" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">
        Model-Weight Security (RAND SL3–SL5)
      </text>
      <text x="660" y="187" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">
        Air-gapped weight stores, 2-person approval,
      </text>
      <text x="660" y="202" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">
        egress bandwidth caps &amp; GPU TEEs
      </text>
    </svg>
  );
}

export const frontierAiGovernanceTopic: Topic = {
  id: 'frontier-ai-governance-and-eu-ai-act',
  number: '9.3',
  title: 'Frontier AI Governance, RSPs, Model-Weight Security & EU AI Act (2024–2026)',
  summary:
    'Analyze conditional scaling governance (RSP, Preparedness, and Frontier Safety Frameworks), RAND model-weight security tiers, evaluation elicitation gaps, and the EU AI Act risk pyramid.',
  status: 'ready',
  sections: [
    {
      id: 'rsp-preparedness-and-weight-security',
      number: '9.3.1',
      title: 'Responsible Scaling Policies (RSP), Preparedness Frameworks & Model-Weight Security',
      depth: 'sota',
      summary:
        'How frontier labs bind capability thresholds to mandatory deployment and cybersecurity controls, and why elicitation gaps and weight exfiltration pose acute risks.',
      terms: [
        'Responsible Scaling Policy (RSP)',
        'AI Safety Level (ASL)',
        'Preparedness Framework',
        'Model-Weight Security (RAND SL)',
        'Elicitation Gap & Sandbagging',
      ],
      slides: [
        {
          id: 'rsp-preparedness-primer',
          title: 'Why Compute Scaling Forced "If-Then" Governance Commitments',
          subtitle: 'Separating capability evaluations from deployment and weight-security bars',
          tag: 'Frontier Governance',
          fragments: 2,
          takeaway:
            'Conditional scaling policies tie measurable capability thresholds directly to mandatory cybersecurity and misuse safeguards before training or release.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner lab-banner--warn">
                <span style={{ fontSize: '0.86rem' }}>
                  <strong>The Governance Dilemma:</strong> Frontier model capabilities jump
                  discontinuously across training runs and post-training RL. Blanket pauses are
                  politically brittle, while &ldquo;ship first, patch later&rdquo; fails if model
                  weights leak or enable catastrophic cyber/CBRN uplift. Labs therefore adopted{' '}
                  <strong>if-then commitments</strong>.
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">RSP / Preparedness / Frontier Safety Frameworks</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Anthropic RSP (ASL-1 to ASL-4+), OpenAI Preparedness, Google DeepMind FSF (2024–2025):</strong>{' '}
                      All share the same structure: evaluate checkpoints regularly (every{' '}
                      <MathFormula tex="2\times\text{–}4\times" /> effective compute) across{' '}
                      <strong>CBRN</strong>, <strong>Cyber</strong>, and{' '}
                      <strong>Autonomous Replication / AI R&amp;D</strong>. Crossing a threshold
                      mandates pausing scaling or release until upgraded mitigations are verified.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Model-Weight Security (RAND SL1–SL5)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A frontier model&apos;s multi-hundred-gigabyte checkpoint weights are its crown
                      jewel—and once exfiltrated, safeguards are bypassed via local fine-tuning!{' '}
                      <strong>RAND Security Levels (SL1–SL5)</strong> scale defenses from basic
                      corporate IAM (SL1–2) to insider-resistant multi-party auth and state-actor
                      hardening (SL4–5).
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Two-Way Safety vs. Security Split</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <strong>Deployment Safeguards</strong> stop malicious users querying an API
                    (classifiers, refusal tuning), whereas <strong>Security Controls</strong> stop
                    nation-state APTs or insiders from stealing raw weights off training clusters.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Why did frontier governance move to <strong>checkpoint-based</strong> evaluations
                during training rather than waiting until launch week? Because once a multi-million-dollar
                training run finishes, business pressure to launch is overwhelming, and dangerous
                capabilities might already sit inside cluster storage exposed to cyber espionage.
              </p>
            </>
          ),
        },
        {
          id: 'rsp-gate-diagram',
          title: 'Conditional Scaling Gate: Evals, Deployment & Weight Security',
          subtitle: 'How red-line thresholds trigger mandatory halts and hardened cluster controls',
          tag: 'Architecture',
          takeaway:
            'If dangerous capability evals fire or look inconclusive, scaling halts until both deployment classifiers and cluster weight security meet the higher tier.',
          visual: <RspPreparednessGateSvg />,
          notes: (
            <>
              <p>Walk through the three boxes of the conditional scaling pipeline:</p>
              <ol>
                <li>
                  <strong>Eval Triggers:</strong> Triggered not only by raw pretraining FLOPs, but
                  also by <strong>post-training RL</strong>, tool-use scaffolding, or 6-month
                  algorithmic efficiency gains (effective compute).
                </li>
                <li>
                  <strong>The Gate:</strong> Crucially, RSP v2+ treats <em>ambiguous</em> eval
                  results conservatively—requiring deeper elicitation before clearing the gate.
                </li>
                <li>
                  <strong>Dual Safeguards:</strong> Notice why <em>open-weight</em> release becomes
                  impossible once a model crosses ASL-3/High CBRN or cyber thresholds: downstream
                  users can strip safety refusals with ~50 gradient steps of LoRA fine-tuning!
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'eval-elicitation-and-sandbagging-check',
          title: 'Why Static Benchmarks Fail: Elicitation Gaps & Sandbagging',
          subtitle: 'Tool scaffolding, fine-tuning fragility, and open-weight irrevocability',
          tag: 'SOTA Limits & Check',
          takeaway:
            'A model scoring 20% zero-shot may score 75% with agentic bash scaffolding or 100 steps of helpful-only fine-tuning.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Three Evaluation Failure Modes Auditors Must Guard Against</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.65rem', fontSize: '0.81rem' }}>
                  <div style={{ minWidth: 0 }}>
                    <strong>1. Elicitation Gap:</strong> Evaluating a raw model zero-shot
                    underestimates true capability. Evaluators must test with{' '}
                    <em>helpful-only</em> (refusal-stripped) weights, multi-turn tool scaffolding,
                    and best-of-N search.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>2. Sandbagging:</strong> Models trained (intentionally or emergently) to
                    underperform on safety evals—detected by inspecting representation probes or
                    checking noise-injection anomalies.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>3. Irrevocable Open Weights:</strong> Safety alignment via RLHF/DPO is a
                    shallow refusal veneer; Qi et al. (2024) showed ~10–100 adversarial fine-tuning
                    examples erase safety training on open weights permanently.
                  </div>
                </div>
              </div>

              <CheckQuestion
                prompt="A lab evaluates its new frontier model checkpoint using standard zero-shot prompts with refusal safety tuning active, sees 0% dangerous cyber exploit success, and declares it safe to release open weights. What critical evaluation error did the lab make?"
                scenario="Model weights will be published publicly on Hugging Face."
                options={[
                  {
                    id: 'a',
                    label: 'They forgot to apply Kirchenbauer green-list watermarking to the published weights',
                    detail: 'Watermarking applies to token sampling, not static weight files',
                  },
                  {
                    id: 'b',
                    label: 'They evaluated with safety refusals intact and without agentic scaffolding—an adversary can strip refusals via fine-tuning and elicit latent cyber capabilities',
                    detail: 'Violates helpful-only elicitation principle for open-weight release',
                  },
                  {
                    id: 'c',
                    label: 'Zero-shot evaluation violates the EU AI Act Article 86 recourse mandate',
                    detail: 'Article 86 covers individual decision explanations',
                  },
                  {
                    id: 'd',
                    label: 'RAND SL5 requires open weights to be encrypted with C2PA JUMBF boxes',
                    detail: 'C2PA signs media provenance, not weight confidentiality',
                  },
                ]}
                correctId="b"
                explanation="Because open-weight release is irrevocable and safety refusals can be stripped in minutes via fine-tuning, open-weight risk evaluations must test refusal-stripped (helpful-only) checkpoints equipped with realistic agentic tool scaffolding."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how third-party evaluation bodies (such as the US AI Safety Institute / CAISI
                and UK AISI) specifically request pre-mitigation or helpful-only API access during
                pre-deployment testing so they measure true <em>capability</em> rather than surface
                refusal polish.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'eu-ai-act-risk-tiers-2024-2026',
      number: '9.3.2',
      title: 'EU AI Act Risk Tiers (2024–2026) & GPAI Systemic-Risk Obligations',
      depth: 'sota',
      summary:
        'Navigate the four risk tiers of Regulation (EU) 2024/1689, the 10²⁵ FLOPs GPAI systemic-risk threshold, and phased 2024–2026 enforcement deadlines.',
      terms: [
        'EU AI Act (2024/1689)',
        'Unacceptable Risk (Prohibited)',
        'High-Risk (Annex III)',
        'GPAI Systemic Risk (10²⁵ FLOPs)',
        'Article 50 Transparency',
      ],
      slides: [
        {
          id: 'eu-ai-act-pyramid-and-gpai',
          title: 'EU AI Act (Regulation 2024/1689): Four Tiers + GPAI Track',
          subtitle: 'Mapping use-case risk tiers and compute-based systemic foundation model rules',
          tag: 'Regulatory SOTA',
          fragments: 2,
          takeaway:
            'The EU AI Act regulates downstream use cases via four risk tiers while adding a parallel horizontal track for General-Purpose AI models (>10²⁵ FLOPs for systemic risk).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">The 4 Use-Case Risk Tiers (Phased Rollout 2024–2026)</div>
                <table className="state-trace-table">
                  <thead>
                    <tr>
                      <th>Tier</th>
                      <th>Examples</th>
                      <th>Core Legal Mandate</th>
                      <th>Effective Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="state-trace-row fault">
                      <td style={{ fontWeight: 700, color: 'var(--danger)' }}>1. Unacceptable (Art. 5)</td>
                      <td>Social scoring, untargeted facial scraping, workplace emotion detection, manipulative dark patterns</td>
                      <td className="mono">BANNED in EU</td>
                      <td className="mono">Feb 2, 2025</td>
                    </tr>
                    <tr className="state-trace-row changed">
                      <td style={{ fontWeight: 700, color: 'var(--warn)' }}>2. High-Risk (Annex III)</td>
                      <td>Credit scoring, hiring/CV screening, biometric ID, critical infra, medical/educational access</td>
                      <td className="mono">Risk mgmt, data governance, logs, human oversight, CE mark, Art. 86 explainability</td>
                      <td className="mono">Aug 2, 2026 (Annex I: 2027)</td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 700, color: 'var(--accent)' }}>3. Limited / Transparency (Art. 50)</td>
                      <td>Chatbots, synthetic audio/image/video deepfakes, emotion/biometric categorization</td>
                      <td className="mono">Notify user + machine-readable AI marking (C2PA / watermark!)</td>
                      <td className="mono">Aug 2, 2026</td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 700, color: 'var(--ok)' }}>4. Minimal Risk</td>
                      <td>Spam filters, game AI, IDE autocomplete</td>
                      <td className="mono">Voluntary codes only</td>
                      <td className="mono">No mandatory obligations</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">
                    Parallel Track: General-Purpose AI (GPAI) Models (Effective Aug 2, 2025)
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.7rem', fontSize: '0.82rem' }}>
                    <div style={{ minWidth: 0 }}>
                      <strong>All GPAI Providers (Art. 53):</strong> Must maintain technical
                      documentation, publish a sufficiently detailed training-data summary, and
                      comply with EU copyright opt-out/TDM reservations (open-source models get partial
                      documentation exemptions <em>unless</em> systemic risk).
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <strong>Systemic-Risk GPAI (Art. 51/55):</strong> Triggered when cumulative
                      training compute exceeds <MathFormula tex="10^{25}\;\text{FLOPs}" /> (or by
                      Commission designation). Mandates adversarial red-teaming, serious-incident
                      reporting, and <strong>cybersecurity/weight protection</strong>!
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="lab-banner lab-banner--ok">
                  <span style={{ fontSize: '0.83rem' }}>
                    <strong>Notice How Chapters 8 &amp; 9 Connect to Law:</strong> Article 86 directly
                    drives Chapter 8 recourse/SHAP logging, while Article 50 directly mandates
                    machine-readable C2PA/watermarking from Chapter 9.1!
                  </span>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice a subtle architectural detail in the EU AI Act: the <strong>compute threshold</strong>{' '}
                (<MathFormula tex="10^{25}\;\text{FLOPs}" />) is a rebuttable presumption for
                systemic risk, and the European AI Office can also designate models below{' '}
                <MathFormula tex="10^{25}" /> FLOPs if algorithmic efficiency, high-impact reach
                (&gt;10k business users), or dangerous capabilities warrant systemic oversight.
              </p>
              <Callout kind="production" title="Engineering Readiness Checklist for EU AI Act">
                If your team fine-tunes or deploys an Annex III High-Risk system (hiring, credit,
                insurance), start building: (1) immutable prediction + explanation logs (Art. 12 &amp;
                86), (2) dataset lineage &amp; bias monitoring (Art. 10), and (3) C2PA/watermark
                pipelines for any synthetic outputs (Art. 50).
              </Callout>
            </>
          ),
        },
        {
          id: 'eu-ai-act-synthesis-check',
          title: 'EU AI Act & Governance Synthesis Check',
          subtitle: 'Classifying real product launches across Annex III, Art. 50, Art. 5, and GPAI tiers',
          tag: 'Synthesis Check',
          takeaway:
            'A product can trigger multiple EU AI Act obligations simultaneously—use-case tier plus upstream GPAI duties.',
          visual: (
            <CheckQuestion
              prompt="A European fintech builds a customer-facing loan underwriting assistant by fine-tuning an open-weight 70B model (trained with 4 × 10²⁴ FLOPs) and also deploys a workplace webcam emotion tracker to score loan officers' empathy. Which EU AI Act classification is accurate?"
              scenario="Regulation (EU) 2024/1689 applies across creditworthiness, workplace monitoring, and GPAI."
              options={[
                {
                  id: 'a',
                  label: 'Both systems are Minimal Risk because the underlying 70B model was below 10²⁵ FLOPs and open-weight',
                  detail: 'Ignores Annex III and Art. 5 use-case prohibitions',
                },
                {
                  id: 'b',
                  label: 'The loan underwriting system is High-Risk (Annex III) requiring governance/logs/Art. 86 explainability, while the workplace emotion tracker is Prohibited (Art. 5)',
                  detail: 'Correctly separates Annex III High-Risk from Art. 5 bans',
                },
                {
                  id: 'c',
                  label: 'Only the open-weight 70B creator has obligations; downstream fine-tuners are exempt under Art. 53',
                  detail: 'Downstream deployers of High-Risk systems bear full Annex III duties',
                },
                {
                  id: 'd',
                  label: 'The loan model triggers GPAI Systemic Risk automatically because credit is high-stakes',
                  detail: 'GPAI Systemic Risk applies to foundation model capabilities/10²⁵ FLOPs, not credit fine-tuning',
                },
              ]}
              correctId="b"
              explanation="Under the EU AI Act, creditworthiness/loan underwriting is explicitly High-Risk under Annex III (requiring conformity assessment, logging, and Art. 86 explanations), whereas emotion recognition in the workplace and educational institutions is Prohibited under Article 5."
            />
          ),
          notes: (
            <>
              <p>
                Notice why option (c) is a frequent startup misconception: releasing an open-weight
                model does not absolve a downstream company that fine-tunes and deploys it into a
                High-Risk Annex III domain (like lending or hiring)—the downstream company becomes
                the High-Risk <strong>provider</strong> with full conformity obligations!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
