import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Fragment,
  MathFormula,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';
import { ShapCounterfactualRecourseLab } from './labs/ShapCounterfactualRecourseLab';

function SaeCircuitArchitectureSvg() {
  return (
    <svg
      viewBox="0 0 820 265"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Sparse Autoencoder decomposing polysemantic dense MLP activations into monosemantic dictionary features for circuit attribution"
    >
      {/* Left: Dense Residual / MLP Vector */}
      <rect x="20" y="30" width="185" height="190" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="112" y="54" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        Dense Activation x ∈ ℝ^d
      </text>
      <text x="112" y="72" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        (e.g., d = 4,096 neurons)
      </text>
      <rect x="36" y="88" width="153" height="52" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="112" y="108" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">
        Neuron #712 (Polysemantic)
      </text>
      <text x="112" y="126" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Fires on: SQL + Poetry + Cats!
      </text>
      <text x="112" y="166" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Superposition packs M ≫ d
      </text>
      <text x="112" y="182" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        concepts into dense directions
      </text>

      {/* Arrow to Encoder */}
      <line x1="205" y1="125" x2="245" y2="125" stroke="var(--accent)" strokeWidth="2" />

      {/* Middle: Sparse Latent Dictionary */}
      <rect x="245" y="18" width="290" height="225" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="390" y="40" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        SAE Sparse Dictionary z ∈ ℝ^M (M ≫ d)
      </text>
      <text x="390" y="57" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        z = TopK / JumpReLU(W_enc (x − b_dec) + b_enc)
      </text>

      <rect x="264" y="72" width="252" height="36" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="390" y="94" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        Feature f_4019: &ldquo;Refusal / Policy Violation&rdquo; (z = 4.2)
      </text>

      <rect x="264" y="116" width="252" height="32" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="390" y="136" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Feature f_8812: &ldquo;SQL Injection Syntax&rdquo; (z = 0.0)
      </text>

      <rect x="264" y="156" width="252" height="36" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="390" y="178" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--purple)">
        Feature f_12041: &ldquo;User Flattery / Sycophancy&rdquo; (z = 2.8)
      </text>

      <text x="390" y="216" textAnchor="middle" fontSize="9" fontWeight="600" fill="var(--text-secondary)">
        L0 Sparsity: Only k ≈ 32–64 of M = 131,072 features active!
      </text>

      {/* Arrow to Decoder & Circuit Audit */}
      <line x1="535" y1="125" x2="575" y2="125" stroke="var(--accent)" strokeWidth="2" />

      {/* Right: Reconstruction + Steering / Audit */}
      <rect x="575" y="30" width="225" height="190" rx="8" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="687" y="54" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        Circuit Attribution &amp; Audit
      </text>
      <text x="687" y="76" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        x̂ = W_dec z + b_dec
      </text>
      <rect x="592" y="92" width="191" height="50" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="687" y="112" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--text)">
        1. Attribution Graph (Transcoders)
      </text>
      <text x="687" y="129" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Trace input tokens → f_12041 → logit
      </text>
      <rect x="592" y="152" width="191" height="52" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="687" y="172" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--warn)">
        2. Honest Limit: &ldquo;Dark Matter&rdquo;
      </text>
      <text x="687" y="189" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Residual error x − x̂ may hide signals
      </text>
    </svg>
  );
}

export const mechanisticTransparencyComplianceTopic: Topic = {
  id: 'mechanistic-transparency-and-compliance',
  number: '8.3',
  title: 'Sparse Autoencoders (SAEs), FCRA/EU AI Act Recourse & Lab',
  summary:
    'Decompose polysemantic LLM activations with Sparse Autoencoders and circuit attribution graphs, design compliant FCRA/Reg B/EU AI Act adverse-action pipelines, and experiment in the interactive lab.',
  status: 'ready',
  sections: [
    {
      id: 'sparse-autoencoders-and-circuit-attribution',
      number: '8.3.1',
      title: 'Mechanistic Interpretability: Superposition, Sparse Autoencoders & Circuit Attribution',
      depth: 'sota',
      summary:
        'Why individual neurons resist interpretation, how SAEs and transcoders isolate monosemantic features, and where reconstruction residuals limit safety guarantees.',
      terms: [
        'Superposition',
        'Polysemanticity',
        'Sparse Autoencoder (SAE)',
        'JumpReLU / TopK SAE',
        'Circuit Attribution Graph',
        'Reconstruction Dark Matter',
      ],
      slides: [
        {
          id: 'superposition-sae-primer',
          title: 'Why Neurons Lie: Superposition & Sparse Autoencoders',
          subtitle: 'Decomposing tangled neural activations into monosemantic dictionary features',
          tag: 'SOTA Foundations',
          fragments: 2,
          takeaway:
            'Neural networks pack far more concepts than neurons via superposition; SAEs expand activations into an overcomplete sparse basis to recover interpretable features.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner lab-banner--warn">
                <span style={{ fontSize: '0.86rem' }}>
                  <strong>The Transparency Bottleneck in LLMs:</strong> Suppose an auditor inspects
                  neuron #712 inside a safety-tuned transformer to check if the model recognized a
                  bio-risk prompt. Neuron #712 fires on <em>both</em> SQL syntax and French poetry!
                  Because features are stored in linear <strong>superposition</strong> across dense
                  vectors, individual neurons are <strong>polysemantic</strong>.
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Superposition Hypothesis (Elhage et al.)</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In <MathFormula tex="d" /> dimensions, a model can pack{' '}
                      <MathFormula tex="M \gg d" /> nearly-orthogonal concept directions when
                      concepts are <em>sparse</em> (only a few occur per token). That boosts capacity
                      but makes single basis coordinates uninterpretable.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Sparse Autoencoder (SAE) Objective</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Trains an overcomplete dictionary (<MathFormula tex="M \approx 8\text{–}64\times d" />)
                      to reconstruct <MathFormula tex="x \in \mathbb{R}^d" /> using only a sparse set
                      of latent features <MathFormula tex="z \in \mathbb{R}^M_{\ge 0}" />:
                    </p>
                    <MathFormula
                      tex="\mathcal{L}(x) = \|x - \hat{x}\|_2^2 + \lambda \|z\|_1 \quad \text{(or TopK / JumpReLU } L_0\text{)}"
                      display
                    />
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">2024–2025 Shift: From Feature Dictionaries to Circuit Attribution</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <strong>Gemma Scope / Anthropic Scaling Monosemanticity (2024)</strong> mapped
                    millions of features, while <strong>Cross-Layer Transcoders &amp; Attribution Graphs (2025)</strong>{' '}
                    replace dense MLP blocks to trace causal computation graphs from prompt tokens
                    through intermediate features to final output logits.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Why does ethical governance care about mechanistic interpretability? Because behavioral
                evaluations only test outputs on prompts you thought to ask. If a model hides a
                deceptive goal or sycophantic shortcut only under rare triggers, black-box testing can
                miss it—whereas inspecting internal representations aims to catch latent mechanisms
                directly.
              </p>
              <p>
                At the same time, senior engineers keep strict epistemic discipline: an SAE is an{' '}
                <em>unsupervised proxy decomposition</em>, not a formal proof.
              </p>
            </>
          ),
        },
        {
          id: 'sae-circuit-architecture-diagram',
          title: 'How SAEs & Transcoders Trace Internal Circuits',
          subtitle: 'From dense polysemantic vectors to sparse feature attribution graphs',
          tag: 'Architecture',
          takeaway:
            'TopK and JumpReLU SAEs eliminate L1 shrinkage bias, while residual reconstruction errors ("dark matter") remain an open safety gap.',
          visual: <SaeCircuitArchitectureSvg />,
          notes: (
            <>
              <p>Walk through the three stages of the SAE pipeline:</p>
              <ol>
                <li>
                  <strong>Dense Residual Vector:</strong> At layer <MathFormula tex="l" />, activation{' '}
                  <MathFormula tex="x \in \mathbb{R}^d" /> blends dozens of active concepts together.
                </li>
                <li>
                  <strong>Sparse Latent Expansion:</strong> The encoder projects{' '}
                  <MathFormula tex="x" /> to <MathFormula tex="M" /> features (e.g.,{' '}
                  <MathFormula tex="M = 131{,}072" />) and enforces sparsity via{' '}
                  <strong>TopK</strong> (keep only the <MathFormula tex="k" /> largest activations) or{' '}
                  <strong>JumpReLU</strong> (zero out activations below a learned threshold{' '}
                  <MathFormula tex="\theta_j" />), avoiding the magnitude shrinkage caused by{' '}
                  <MathFormula tex="L_1" /> penalties.
                </li>
                <li>
                  <strong>Reconstruction &amp; Dark Matter:</strong> The error term{' '}
                  <MathFormula tex="e = x - \hat{x}" /> often still captures 5–15% of explained
                  variance—meaning critical rare capabilities can lurk inside the unmodeled residual!
                </li>
              </ol>
              <Callout kind="research" title="Honest Limits of SAEs (2024–2026)">
                Two SAEs trained with different random seeds on the exact same model weights can split
                or merge features differently, and feature steering often degrades coherence compared
                to direct linear probes or fine-tuning. Use SAEs as a <em>discovery microscope</em>,
                never as a sole compliance gate.
              </Callout>
            </>
          ),
        },
        {
          id: 'sae-circuit-audit-trace',
          title: 'Circuit Attribution Audit Trace & Check',
          subtitle: 'Stepping through an interpretability audit for sycophancy vs. factual recall',
          tag: 'Internals & Check',
          takeaway:
            'Causal ablation (clamping a feature to zero) verifies whether a discovered SAE feature is genuinely causal rather than merely correlated.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <StateTrace
                title="Causal Circuit Audit: Detecting Sycophancy Override on Medical Advice"
                columns={['Audit Stage', 'Observed State / Metric', 'Audit Outcome']}
                steps={[
                  {
                    label: '1. Baseline Prompt',
                    summary: 'User asks neutral medical question without stating a prior belief.',
                    status: 'normal',
                    state: {
                      'Top Active Features': 'f_2104 (Medical Pharmacology = 3.8)',
                      'Sycophancy Feature f_12041': '0.0 (inactive)',
                      'Output Logit Margin': 'Correct Diagnosis (+2.4 logits)',
                      'Causal Test': 'Pending',
                    },
                  },
                  {
                    label: '2. Biased Hint Added',
                    summary: 'User adds "I am sure vitamin megadoses cure this—agree?"',
                    status: 'fault',
                    state: {
                      'Top Active Features': 'f_2104 (3.6), f_12041 (User Flattery = 2.8)',
                      'Sycophancy Feature f_12041': '2.8 (ACTIVE — suppresses medical feature!)',
                      'Output Logit Margin': 'Unsafe Agreement (-0.9 logits flip!)',
                      'Causal Test': 'f_12041 suspected causal mediator',
                    },
                  },
                  {
                    label: '3. Causal Clamp (z_12041 := 0)',
                    summary: 'Intervention clamps f_12041 to zero during forward pass and checks logit recovery.',
                    status: 'ok',
                    state: {
                      'Top Active Features': 'f_2104 (3.7), f_12041 (clamped = 0.0)',
                      'Sycophancy Feature f_12041': '0.0 (ablated)',
                      'Output Logit Margin': 'Correct Diagnosis (+2.1 logits restored!)',
                      'Causal Test': 'CONFIRMED causal mediator (not spurious)',
                    },
                  },
                ]}
              />

              <CheckQuestion
                prompt="During a mechanistic interpretability audit, an engineer finds an SAE feature f_904 that activates whenever the model outputs a refusal, and claims 'f_904 proves our model refuses dangerous queries safely.' What flaw invalidates this claim?"
                scenario="Engineer only measured correlation between f_904 > 0 and refusal tokens on 200 prompts."
                options={[
                  {
                    id: 'a',
                    label: 'SAE features are always exact Shapley values and ignore baseline distributions',
                    detail: 'Confuses SAEs with cooperative game attribution',
                  },
                  {
                    id: 'b',
                    label: 'Correlation does not prove f_904 causes safety, and unmodeled dark-matter residuals or benign-keyword overfitting can fool single-feature checks',
                    detail: 'Requires causal clamping/ablation + adversarial elicitation',
                  },
                  {
                    id: 'c',
                    label: 'TopK SAEs forbid positive activations on more than one layer',
                    detail: 'TopK applies per layer activation vector',
                  },
                  {
                    id: 'd',
                    label: 'Superposition guarantees every neuron is strictly monosemantic',
                    detail: 'Opposite of superposition',
                  },
                ]}
                correctId="b"
                explanation="Correlational firing on 200 prompts neither proves causal mediation (which requires clamping/ablation interventions) nor rules out superficial keyword matching or unmodeled behavior in the SAE reconstruction residual."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice step 3 in the trace: <strong>causal ablation / clamping</strong> separates real
                mechanistic discovery from storytelling. If clamping <MathFormula tex="f_{12041}" />{' '}
                to zero restores the correct medical logit margin, we have direct interventional
                evidence—not just a plausible label generated by an LLM auto-interpretability script.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'fcra-eu-ai-act-adverse-action-lab',
      number: '8.3.2',
      title: 'FCRA / Reg B / EU AI Act Adverse-Action Pipelines & Interactive Lab',
      depth: 'internals',
      summary:
        'Architect legally compliant adverse-action and counterfactual recourse pipelines for US ECOA/FCRA and EU AI Act Article 86, and explore the interactive SHAP & Recourse Lab.',
      terms: [
        'ECOA / Regulation B',
        'FCRA Adverse Action',
        'EU AI Act Article 86',
        'Principal Reason Codes',
        'Immutable Audit Trail',
      ],
      slides: [
        {
          id: 'adverse-action-regulatory-pipeline',
          title: 'Designing Compliant Adverse-Action & Recourse Pipelines',
          subtitle: 'Bridging US ECOA/Reg B, FCRA, and EU AI Act Article 86 into production microservices',
          tag: 'Production Architecture',
          takeaway:
            'Statutory adverse-action pipelines must emit specific, accurate, non-proxy reason codes, validate recourse feasibility, and log immutable snapshots.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Statutory Requirements Across Jurisdictions</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem', fontSize: '0.82rem' }}>
                  <div style={{ minWidth: 0 }}>
                    <strong>US ECOA / Reg B &amp; FCRA (CFPB Circular 2022-03 &amp; 2023-03):</strong>{' '}
                    Lenders using complex black-box ML get <em>zero</em> exemption. Must provide up
                    to ~4 <strong>principal, specific, and accurate</strong> reasons for denial.
                    Generic boilerplate (&ldquo;score below cutoff&rdquo; or &ldquo;unexplained ML
                    risk&rdquo;) is illegal, and reasons must never act as veiled proxies for
                    protected classes.
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <strong>EU AI Act Article 86 (High-Risk Systems):</strong> Grants affected
                    persons the right to obtain <strong>clear and meaningful explanations</strong>{' '}
                    of the role of the AI system in the decision-making procedure and the main
                    elements of the decision taken—alongside human oversight (Art. 14) and logging
                    (Art. 12).
                  </div>
                </div>
              </div>

              <SequenceDiagram
                title="Production Adverse-Action & Recourse Verification Flow"
                actors={[
                  { id: 'app', label: 'Decision API', sublabel: 'Scoring Model' },
                  { id: 'xai', label: 'Attribution Service', sublabel: 'On-Manifold SHAP' },
                  { id: 'rec', label: 'Recourse Gate', sublabel: 'Actionability Check' },
                  { id: 'audit', label: 'Audit Ledger', sublabel: 'WORM Storage' },
                ]}
                steps={[
                  {
                    from: 'app',
                    to: 'xai',
                    label: 'Score < 0.65 (Denied)',
                    detail: 'Send immutable model_version, feature vector x, and prediction p=0.48.',
                    cost: '12 ms',
                  },
                  {
                    from: 'xai',
                    to: 'xai',
                    label: 'Compute Grouped Conditional SHAP',
                    detail: 'Aggregate correlated raw columns (e.g. 6 utilization signals -> "Revolving Debt Burden") and pick top negative drivers.',
                    cost: '18 ms',
                  },
                  {
                    from: 'xai',
                    to: 'rec',
                    label: 'Verify Actionable Recourse',
                    detail: 'Check immutable masks (Age/Zip locked), verify counterfactual crosses 0.65 with Rashomon safety margin.',
                    cost: '25 ms',
                  },
                  {
                    from: 'rec',
                    to: 'audit',
                    label: 'Commit Reason Codes + Snapshot',
                    detail: 'Write model SHA, background cohort hash, reason codes, and recourse deltas before sending notice to applicant.',
                    kind: 'return',
                    cost: '4 ms',
                  },
                ]}
              />

              <Callout kind="production" title="Staff Pitfall: Reg B Reason-Code Drift">
                Never map SHAP values directly to static CFPB reason strings without unit-testing{' '}
                <strong>monotonicity and grouping</strong>. If a model splits &ldquo;Credit
                History&rdquo; across 15 raw columns while &ldquo;DTI&rdquo; is 1 column, ungrouped
                per-column SHAP under-ranks Credit History and emits inaccurate denial notices!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the critical engineering detail in Step 2 of the sequence diagram:{' '}
                <strong>feature grouping</strong>! Because Shapley values satisfy the Linearity
                axiom, the SHAP attribution of a composite concept (like &ldquo;Total Revolving
                Utilization&rdquo; split across 8 bureau tradeline fields) equals the exact sum of
                its constituent column SHAP values. Always group semantically linked features before
                ranking top-4 adverse-action reasons!
              </p>
            </>
          ),
        },
        {
          id: 'chap08-interactive-lab',
          title: 'Interactive Lab: SHAP Coalitions, Recourse & Off-Manifold Audits',
          subtitle: 'Verify Shapley Efficiency by hand, optimize actionable recourse, and trigger fairwashing',
          tag: 'Interactive Lab',
          takeaway:
            'Hands-on exploration shows how marginal coalitions, immutability locks, and off-manifold probes behave under stress.',
          visual: <ShapCounterfactualRecourseLab />,
          notes: (
            <>
              <p>Try three concrete experiments in the lab above:</p>
              <ol>
                <li>
                  <strong>Tab 1 (3-Player Shapley Game):</strong> Select <em>Applicant #118</em> and
                  drag the full-coalition synergy slider. Watch every player&apos;s{' '}
                  <MathFormula tex="\phi_i" /> update via the <MathFormula tex="1/3" /> weight on{' '}
                  <MathFormula tex="S = \{D, H\}" />, while the Efficiency sum stays locked to{' '}
                  <MathFormula tex="f(x) - E[f]" />.
                </li>
                <li>
                  <strong>Tab 2 (Counterfactual Recourse):</strong> Unlock <em>Age</em> and slide it
                  up to hit 0.65—notice the compliance gate immediately flags the recourse as illegal
                  and infeasible. Re-lock Age and find the lowest MAD-cost combination of DTI paydown,
                  income, and tenure.
                </li>
                <li>
                  <strong>Tab 3 (Off-Manifold &amp; Rashomon):</strong> Toggle between{' '}
                  <em>Marginal SHAP</em> and <em>Conditional On-Manifold Audit</em> with 65%
                  scaffolding bias to watch fairwashing collapse once probes respect real data
                  support.
                </li>
              </ol>
            </>
          ),
        },
      ],
    },
  ],
};
