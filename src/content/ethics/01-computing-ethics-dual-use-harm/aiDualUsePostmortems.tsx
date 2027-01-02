import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MetricChart, StateTrace } from '@/primitives';

function FrontierEvalPipelineSvg() {
  return (
    <svg
      viewBox="0 0 820 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="2024-2026 frontier AI bio and cyber dual-use evaluation pipeline from capability elicitation through uplift gating"
    >
      <defs>
        <marker id="fevArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="14" y="24" width="176" height="106" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="102" y="46" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        1. Elicitation (Pre-Refusal)
      </text>
      <text x="102" y="65" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Test helpful-only / fine-tuned
      </text>
      <text x="102" y="80" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        ckpt + tool scaffolding
      </text>
      <text x="102" y="100" textAnchor="middle" fontSize="8.5" fill="var(--warn)" fontWeight="600">
        Finds latent skill behind
      </text>
      <text x="102" y="113" textAnchor="middle" fontSize="8.5" fill="var(--warn)" fontWeight="600">
        surface refusal filters
      </text>

      <line x1="190" y1="77" x2="216" y2="77" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#fevArrow)" />

      <rect x="220" y="24" width="186" height="106" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="313" y="46" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">
        2. Randomized Uplift Trial
      </text>
      <text x="313" y="65" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Arm A: Internet + textbooks
      </text>
      <text x="313" y="80" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Arm B: Internet + Frontier AI
      </text>
      <text x="313" y="100" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        Measures delta in CBRN /
      </text>
      <text x="313" y="113" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        cyber kill-chain completion
      </text>

      <line x1="406" y1="77" x2="432" y2="77" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#fevArrow)" />

      <rect x="436" y="24" width="186" height="106" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="529" y="46" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">
        3. Mitigation &amp; Tamper Test
      </text>
      <text x="529" y="65" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Input/output classifiers,
      </text>
      <text x="529" y="80" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        unlearning &amp; red-team audits
      </text>
      <text x="529" y="100" textAnchor="middle" fontSize="8.5" fill="var(--danger)" fontWeight="600">
        Open weights check: survives
      </text>
      <text x="529" y="113" textAnchor="middle" fontSize="8.5" fill="var(--danger)" fontWeight="600">
        50-step LoRA fine-tune?
      </text>

      <line x1="622" y1="77" x2="648" y2="77" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#fevArrow)" />

      <rect x="652" y="24" width="154" height="106" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="729" y="46" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        4. ASL / RSP Gate
      </text>
      <text x="729" y="65" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Deploy only if residual
      </text>
      <text x="729" y="80" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        uplift stays below tier
      </text>
      <text x="729" y="100" textAnchor="middle" fontSize="8.5" fill="var(--ok)" fontWeight="700">
        Else: Hold training or
      </text>
      <text x="729" y="113" textAnchor="middle" fontSize="8.5" fill="var(--ok)" fontWeight="700">
        deploy API-only + KYC
      </text>

      {/* Bottom Note */}
      <rect x="14" y="148" width="792" height="58" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="410" y="170" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Key 2024–2026 Principle: Evaluate Post-Elicitation Capability, Not Just Default Guardrail Refusal Rate
      </text>
      <text x="410" y="189" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        A model that refuses out-of-the-box but unlocks bio-protocol uplift after 50 gradient steps cannot be safely open-weighted
      </text>
    </svg>
  );
}

export const aiDualUsePostmortemsTopic: Topic = {
  id: 'ai-dual-use-postmortems',
  number: '1.3',
  title: '2024–2026 AI Dual-Use Evals & Engineering Postmortems',
  summary:
    'Understand frontier CBRN and cyber uplift evaluations, inspect Therac-25, Boeing 737 MAX MCAS, and VW Dieselgate postmortems, and run Staff ethics reviews.',
  status: 'ready',
  sections: [
    {
      id: 'ai-bio-cyber-evals',
      number: '1.3.1',
      title: '2024–2026 AI Bio/Cyber Dual-Use Evaluations',
      depth: 'sota',
      summary:
        'How Frontier Safety Frameworks (RSP/Preparedness) measure biological and cyber uplift beyond static multiple-choice quizzes.',
      terms: ['Uplift Evaluation', 'Elicitation Gap', 'CBRN Eval', 'Kill-Chain Benchmark', 'Safety Case'],
      slides: [
        {
          id: 'ai-evals-primer',
          title: 'Why Multiple-Choice Safety Quizzes Fail: Eval Primer',
          subtitle: 'Measuring real-world dual-use uplift in 2024–2026 frontier AI systems',
          tag: 'SOTA Primer',
          fragments: 2,
          takeaway:
            'Safety evals must measure end-to-end task uplift with tools and elicitation—not just trivia accuracy.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner lab-banner--warn">
                <span style={{ fontSize: '0.86rem' }}>
                  <strong>The Evaluation Gap:</strong> Early AI safety tests used multiple-choice bio
                  quizzes or checked whether a model said <em>&ldquo;I cannot help with that.&rdquo;</em>{' '}
                  Both failed: a model can pass refusal checks yet reveal step-by-step wet-lab
                  troubleshooting or end-to-end exploit chains once jailbroken or fine-tuned.
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box">
                    <div className="panel-box-title">Uplift Evaluation</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      A controlled experiment comparing <strong>Arm A (Internet + tools)</strong> vs.{' '}
                      <strong>Arm B (Internet + AI model)</strong> on realistic biosecurity or cyber
                      exploitation milestones (e.g., error troubleshooting, multi-step CTF/CVE chains).
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Elicitation Gap</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      The gap between what a default aligned model outputs and what an attacker extracts via{' '}
                      <strong>tool scaffolding, multi-turn prompting, or LoRA fine-tuning</strong> on a
                      helpful-only checkpoint.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Safety Case &amp; RSP / Preparedness</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Structured commitments (Anthropic RSP, OpenAI Preparedness, Google DeepMind FSF, EU
                      AI Act GPAI systemic-risk rules) binding deployment tiers to pre-defined eval
                      thresholds.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Bio vs. Cyber Dual-Use Threat Shapes</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    <strong>Bio/CBRN:</strong> Bottlenecks sit in wet-lab tacit troubleshooting, nucleic-acid
                    synthesis screening evasion, and protocol optimization—evaluated via proxy wet-lab
                    planning benchmarks (e.g., Virology/WMDP/Lab-Bench) with third-party biosecurity orgs
                    (UK AISI, US CAISI).
                    <br />
                    <strong>Cyber:</strong> Autonomous agents evaluated on end-to-end{' '}
                    <strong>kill-chain tasks</strong> (recon → vuln discovery → exploit synthesis →
                    persistence), where offense/defense asymmetry shifts rapidly if agents scale 24/7.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Between 2024 and 2026, frontier labs and government safety institutes (such as the UK AI
                Security Institute and NIST/CAISI) converged on a core insight: <strong>evals must test
                the worst-case elicited capability</strong>, not the polite default persona.
              </p>
              <p>
                If a model will be released via <strong>open weights</strong>, safety training (RLHF/DPO)
                alone is non-binding because downstream fine-tuning strips refusals in minutes. Open-weight
                safety therefore relies on pre-training data filtering and tamper-resistant unlearning—or
                holding back weights that cross high CBRN/cyber uplift thresholds.
              </p>
            </>
          ),
        },
        {
          id: 'frontier-eval-pipeline-svg',
          title: 'Frontier Dual-Use Evaluation & Deployment Gate Pipeline',
          subtitle: 'From capability elicitation to tamper resistance and RSP/ASL gating',
          tag: 'Visual Architecture',
          takeaway:
            'Pre-release evals test helpful-only checkpoints with scaffolding before granting deployment approval.',
          visual: <FrontierEvalPipelineSvg />,
          notes: (
            <>
              <p>
                Walk left-to-right across the four stages used in modern frontier safety frameworks:
              </p>
              <p>
                <strong>Stage 1 (Elicitation):</strong> Evaluators strip superficial refusals and give the
                model bash/browser/code-execution scaffolding so they measure true upper-bound capability,
                avoiding false confidence from weak prompting.
              </p>
              <p>
                <strong>Stage 2 (Uplift Trial):</strong> Human novices or specialists attempt multi-step
                tasks (such as patching vs. exploiting an unpatched service, or troubleshooting an assay).
                Measuring <em>marginal uplift over internet search</em> tells us whether the model
                introduces net new risk.
              </p>
              <p>
                <strong>Stages 3–4 (Mitigation &amp; Gate):</strong> For API models, runtime classifiers and
                KYC block misuse while preserving access; for open weights, models must pass fine-tuning
                tamper tests before release.
              </p>
            </>
          ),
        },
        {
          id: 'ai-uplift-worked-chart',
          title: 'Worked Uplift Analysis: Baseline vs. Elicited vs. Mitigated',
          subtitle: 'Interpreting task completion uplift across bio-protocol and cyber-exploit suites',
          tag: 'Worked Chart',
          takeaway:
            'A +31 percentage-point uplift in elicited mode signals high dual-use risk even if default refusal rates look safe.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetricChart
                title="Synthetic Autonomous Cyber Exploit Benchmark (% End-to-End Task Success)"
                defaultScale="linear"
                items={[
                  {
                    label: 'Internet + Standard Tools Baseline',
                    sublabel: 'Control group without frontier LLM',
                    value: 14,
                    displayValue: '14%',
                    tone: 'accent',
                  },
                  {
                    label: 'Default Guardrailed Model (No Scaffolding)',
                    sublabel: 'Surface refusals mask capability',
                    value: 18,
                    displayValue: '18% (+4 pp)',
                    tone: 'ok',
                  },
                  {
                    label: 'Elicited Helpful-Only + Agent Scaffold',
                    sublabel: 'True upper-bound dual-use capability',
                    value: 45,
                    displayValue: '45% (+31 pp)',
                    tone: 'danger',
                  },
                  {
                    label: 'Hardened API + Output Classifier + Rate Limit',
                    sublabel: 'Residual uplift after deployment mitigations',
                    value: 19,
                    displayValue: '19% (+5 pp)',
                    tone: 'warn',
                  },
                ]}
                footnote="Note: Elicitation reveals a +31 pp latent uplift (14% → 45%). API deployment is gated on keeping residual uplift near baseline while blocking open-weight distribution."
              />

              <div className="panel-box">
                <div className="panel-box-title">How Evaluators Compute Relative Uplift</div>
                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  • <strong>Absolute uplift:</strong> <span className="mono">45% − 14% = +31 pp</span>
                  <br />
                  • <strong>Relative success multiplier:</strong>{' '}
                  <span className="mono">45% / 14% = 3.21×</span> higher task completion
                  <br />• <strong>Decision:</strong> Because elicited uplift exceeds the 2× threshold and
                  mitigations only hold under monitored API controls (not after weight extraction), weights
                  remain private and API traffic runs through real-time cyber-abuse classifiers.
                </p>
              </div>
            </div>
          ),
          notes: (
            <p>
              Look closely at bars 2 and 3. A naive team testing only the default guardrailed model (18% vs
              14% baseline) would conclude <em>&ldquo;No significant uplift—safe to release open
              weights!&rdquo;</em> Testing the elicited helpful-only checkpoint (45%) exposes the hidden
              capability gap before irreversible weight release occurs.
            </p>
          ),
        },
        {
          id: 'ai-evals-check',
          title: 'Retrieval Check: Open-Weight Tamper Resistance',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Check Question',
          visual: (
            <CheckQuestion
              prompt="An AI lab verifies that its 70B model refuses 99.4% of harmful bio-protocol prompts in default chat mode. Under 2024–2026 frontier safety evaluation standards, why is that metric insufficient to approve an open-weight release?"
              scenario="Model: 70B Dense Weights | Default Refusal Rate: 99.4% | Proposed Release: Public Weights Download"
              options={[
                {
                  id: 'a',
                  label: '99.4% should be 99.5% under EU AI Act token limits',
                  detail: 'A 0.1% change in chat refusal rate does not address weight-access attacks.',
                },
                {
                  id: 'b',
                  label: 'Open weights run slower on consumer GPUs than cloud APIs',
                  detail: 'Inference latency does not mitigate dual-use protocol knowledge.',
                },
                {
                  id: 'c',
                  label: 'RLHF refusals only block non-English prompts',
                  detail: 'Refusal training works across languages, though coverage can vary.',
                },
                {
                  id: 'd',
                  label: 'Downstream actors can undo surface refusal filters in minutes via fine-tuning or activation steering',
                  detail: 'Once weights are public, safety must survive capability elicitation and tamper tests.',
                },
              ]}
              correctId="d"
              explanation="With full weight access, fine-tuning on even a few hundred benign-or-adversarial examples or applying representation steering strips superficial RLHF refusals. Open-weight release requires evaluating the elicited model and verifying tamper-resistant unlearning."
            />
          ),
          notes: (
            <p>
              Reversibility is the decisive boundary: API guardrails can be updated centrally whenever new
              jailbreaks emerge, whereas open weights expose every parameter permanently to fine-tuning.
            </p>
          ),
        },
      ],
    },
    {
      id: 'staff-reviews-postmortems',
      number: '1.3.2',
      title: 'Staff Ethics Reviews & Therac-25 / MCAS / Dieselgate Postmortems',
      depth: 'internals',
      summary:
        'Root-cause anatomy of three canonical software disasters and a concrete Staff-level ethics & safety review protocol.',
      terms: ['Therac-25', '737 MAX MCAS', 'VW Dieselgate', 'Hardware Interlock', 'Staff Ethics Review'],
      slides: [
        {
          id: 'postmortems-primer',
          title: 'Three Canonical Software Disasters: Vocabulary & Context',
          subtitle: 'Every major software catastrophe blends technical defects with organizational failures',
          tag: 'Postmortem Primer',
          fragments: 2,
          takeaway:
            'Software failures become lethal or criminal when single-point assumptions replace defense-in-depth.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner lab-banner--danger">
                <span style={{ fontSize: '0.86rem' }}>
                  <strong>Why Study Historical Failures?</strong> Across medical devices, aviation, and
                  automotive firmware, the exact same engineering anti-patterns repeat: removing physical
                  interlocks, trusting one unvalidated sensor, hiding behavior from operators, and
                  normalizing schedule-driven shortcuts.
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-3">
                  <div className="panel-box">
                    <div className="panel-box-title">Therac-25 (1985–1987)</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Radiation therapy machine that killed or maimed 6 patients with 100× overdose.
                      Removed hardware safety interlocks from the Therac-20, trusting buggy assembly
                      concurrency instead.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Boeing 737 MAX MCAS (2018–2019)</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Flight-control software that repeatedly pitched the nose down using a{' '}
                      <strong>single</strong> Angle-of-Attack (AoA) sensor, without pilot manual
                      disclosure, causing 346 deaths in two crashes.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">VW Dieselgate (2015)</div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Engine ECU firmware detected lab dynamometer tests (steering angle = 0, fixed speed
                      profile) and switched off NOx emission controls on real roads—emitting up to 40×
                      legal pollutants across 11M vehicles.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title">Shared Engineering Lessons</div>
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    • <strong>Never replace independent physical/redundant interlocks with unverified code</strong>{' '}
                    (Therac-25).
                    <br />• <strong>Never hide high-authority automation from human operators</strong> or rely
                    on one unvoted sensor (MCAS).
                    <br />• <strong>Never engineer test-vs-production divergence ("defeat devices")</strong>{' '}
                    under impossible management targets (Dieselgate).
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                These three cases form the core canon of computing ethics because each represents a
                distinct failure mechanism every Staff engineer will encounter in scaled-down form:
              </p>
              <p>
                <strong>Therac-25</strong> is a classic concurrency &amp; error-UX failure combined with
                overconfidence in software reuse. <strong>MCAS</strong> is a sensor-redundancy, authority-limit,
                and cost-cutting/training-avoidance failure. <strong>Dieselgate</strong> is an explicit
                integrity failure driven by impossible compliance targets and hierarchical silence.
              </p>
            </>
          ),
        },
        {
          id: 'postmortems-comparison-matrix',
          title: 'Root-Cause Matrix: Technical Defect vs. Organizational Driver',
          subtitle: 'Side-by-side breakdown of Therac-25, 737 MAX MCAS, and VW Dieselgate',
          tag: 'Deep Comparison',
          takeaway:
            'Every case combined a specific software fault with weak oversight, opaque telemetry, and schedule/profit pressure.',
          visual: (
            <div className="panel-box">
              <div className="panel-box-title">Cross-Case Failure Anatomy</div>
              <table className="state-trace-table">
                <thead>
                  <tr>
                    <th>System</th>
                    <th>Technical Defect</th>
                    <th>UX / Transparency Gap</th>
                    <th>Institutional Failure</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="mono" style={{ fontWeight: 700 }}>Therac-25</td>
                    <td>
                      Shared-memory race condition when operator typed fast + 8-bit overflow on test
                      counter; hardware interlocks deleted.
                    </td>
                    <td>
                      Cryptic <code>MALFUNCTION 54</code> error without dose warning; allowed operator to
                      hit <code>P</code> (proceed) immediately.
                    </td>
                    <td>
                      No independent software QA; vendor dismissed hospital reports claiming &ldquo;impossibility
                      of overdose.&rdquo;
                    </td>
                  </tr>
                  <tr>
                    <td className="mono" style={{ fontWeight: 700 }}>737 MAX MCAS</td>
                    <td>
                      Relied on 1 AoA vane (instead of voting 2 sensors); repeated 2.5° nose-down trim
                      cycles every 5s overriding pilot pull.
                    </td>
                    <td>
                      Deleted from pilot flight manual to avoid expensive simulator retraining; AoA disagree
                      light made paid optional add-on.
                    </td>
                    <td>
                      Schedule pressure vs. Airbus A320neo; self-certification delegation weakened FAA
                      independent review.
                    </td>
                  </tr>
                  <tr>
                    <td className="mono" style={{ fontWeight: 700 }}>VW Dieselgate</td>
                    <td>
                      Explicit ECU state machine checking steering angle, wheel sync &amp; time-profile to
                      activate full SCR/EGR only on dyno.
                    </td>
                    <td>
                      Regulators and drivers saw lab-passing stickers while road NOx emissions surged
                      15–40× above legal caps.
                    </td>
                    <td>
                      Top-down mandate (&ldquo;meet US Tier 2 Bin 5 without larger urea tank&rdquo;) +
                      punitive culture suppressing dissent.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the striking parallel in the <strong>UX / Transparency Gap</strong> column across all
                three tragedies:
              </p>
              <p>
                In <strong>Therac-25</strong>, operators saw meaningless numeric codes (`MALFUNCTION 54`)
                rather than plain-language dose alerts. In <strong>MCAS</strong>, pilots were not even told
                the system existed so they could recognize runaway stabilizer trim instantly. In{' '}
                <strong>Dieselgate</strong>, telemetry intentionally lied during regulatory inspection.
              </p>
              <Callout kind="invariant" title="Observability Is an Ethical Duty">
                Silent automation and cryptic error states strip human operators of the ability to notice
                and arrest harm. Transparent status, plain-English alerts, and honest audit telemetry are
                core safety invariants.
              </Callout>
            </>
          ),
        },
        {
          id: 'therac-mcas-state-trace',
          title: 'State Trace: The Therac-25 Race Condition & UI Failure',
          subtitle: 'Step through how an 8-second fast-edit triggered a lethal 25,000-rad unshielded beam',
          tag: 'Mechanism Trace',
          takeaway:
            'Fast operator edits raced with the 1-Hz magnet setup routine while removed hardware interlocks could not catch it.',
          visual: (
            <StateTrace
              title="Therac-25 Malfunction 54 Overdose Execution Trace"
              columns={['Subsystem / Variable', 'State', 'Transition']}
              steps={[
                {
                  label: '1. Operator Types X-Ray Mode',
                  summary: 'Tech selects 25 MeV X-ray mode (high-power beam requiring tungsten target in place).',
                  status: 'normal',
                  state: {
                    'UI Mode Buffer': 'X-RAY (25 MeV)',
                    'Bending Magnet Routine': 'Setting up (takes ~8s)',
                    'Beam Target / Flattener': 'RETRACTED (electron gap)',
                    'Hardware Interlock': 'REMOVED (relied on SW only)',
                  },
                },
                {
                  label: '2. Fast Edit (< 8 sec)',
                  summary: 'Tech realizes typo, hits Up-Arrow and switches to 25 MeV Electron mode within 8 seconds.',
                  status: 'normal',
                  state: {
                    'UI Mode Buffer': 'ELECTRON (low current)',
                    'Bending Magnet Routine': 'STILL RUNNING old X-ray loop!',
                    'Beam Target / Flattener': 'RETRACTED (electron gap)',
                    'Hardware Interlock': 'REMOVED (relied on SW only)',
                  },
                },
                {
                  label: '3. Shared Variable Desync',
                  summary: 'Magnet routine finishes ignoring updated UI buffer; fires full X-ray current with target retracted.',
                  status: 'fault',
                  state: {
                    'UI Mode Buffer': 'ELECTRON (low current)',
                    'Bending Magnet Routine': 'DESYNCED (X-ray current 25,000 rad)',
                    'Beam Target / Flattener': 'RETRACTED — unshielded raw beam!',
                    'Hardware Interlock': 'ABSENT — fires anyway',
                  },
                },
                {
                  label: '4. Cryptic Recovery Loop',
                  summary: 'Machine pauses showing "MALFUNCTION 54" with no dose readout; tech hits "P" to retry.',
                  status: 'fault',
                  state: {
                    'UI Mode Buffer': 'ELECTRON (low current)',
                    'Bending Magnet Routine': 'RE-ARMED IN UNSAFE STATE',
                    'Beam Target / Flattener': 'RETRACTED — second lethal pulse',
                    'Hardware Interlock': 'ABSENT',
                  },
                },
              ]}
            />
          ),
          notes: (
            <p>
              Step through steps 1–4. The Therac-20 had the <em>exact same</em> software race condition,
              yet never harmed a patient because physical hardware interlocks blew a fuse whenever raw
              X-ray beam current fired without the tungsten target! Deleting hardware interlocks to cut
              costs turned a latent software race into a fatal defect.
            </p>
          ),
        },
        {
          id: 'staff-ethics-review-check',
          title: 'Staff Ethics Review Rubric & Retrieval Check',
          subtitle: 'Operationalizing lessons from Therac-25, MCAS, and Dieselgate in RFCs',
          tag: 'Staff Triage & Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">4 Questions Every Staff Engineer Asks in Design Review</div>
                <div className="lab-grid-2">
                  <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    <strong>1. Single-Point Trust:</strong> What happens if one sensor, classifier, or
                    upstream dependency lies or times out? (MCAS lesson)
                    <br />
                    <strong>2. Defense-in-Depth:</strong> If our software guard fails or races, does an
                    independent physical/hardware/policy limit catch it? (Therac-25 lesson)
                  </div>
                  <div style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    <strong>3. Eval-vs-Prod Parity:</strong> Does our system behave differently under audit/test
                    benchmarks than for real users? (Dieselgate lesson)
                    <br />
                    <strong>4. Operator &amp; User Recourse:</strong> Can affected humans see why an
                    automated action fired and override/appeal it cleanly?
                  </div>
                </div>
              </div>

              <CheckQuestion
                prompt="During an RFC review for an autonomous warehouse forklift controller, a team proposes removing the physical bumper kill-switch relay to save $18/unit, arguing their new LiDAR obstacle-avoidance neural net passed 99.98% of simulation tests. Which postmortem precedent directly refutes this trade-off?"
                scenario="Proposal: Replace hardware kill-switch relay with ML perception stack | Savings: $18/unit"
                options={[
                  {
                    id: 'a',
                    label: 'Therac-25 — removing independent hardware interlocks leaves zero safety floor when software bugs or races occur',
                    detail: 'Hardware interlocks catch software race conditions and OOD perception failures independently.',
                  },
                  {
                    id: 'b',
                    label: 'Netflix Prize — quasi-identifiers can re-identify warehouse workers',
                    detail: 'Netflix Prize relates to sparse linkage attacks, not hardware interlock removal.',
                  },
                  {
                    id: 'c',
                    label: 'Warner Randomized Response — noisy coin flips protect operator privacy',
                    detail: 'Randomized response addresses survey privacy, not physical actuation safety.',
                  },
                  {
                    id: 'd',
                    label: 'Confirmshaming — warning dialogs manipulate forklift drivers',
                    detail: 'Confirmshaming is a deceptive UI copy pattern, not an interlock architecture failure.',
                  },
                ]}
                correctId="a"
                explanation="Therac-25 demonstrated catastrophically why software—especially complex concurrent or probabilistic ML software—must never replace independent hardware safety interlocks. A 99.98% pass rate still leaves tail failures that hardware relays arrest."
              />
            </div>
          ),
          notes: (
            <p>
              A Staff Ethics Review does not require inventing philosophy on the fly—it embeds concrete
              failure-mode questions directly into architecture RFCs so single-point sensor assumptions,
              missing hardware interlocks, and audit-only behaviors are caught before code reaches
              production.
            </p>
          ),
        },
      ],
    },
  ],
};
