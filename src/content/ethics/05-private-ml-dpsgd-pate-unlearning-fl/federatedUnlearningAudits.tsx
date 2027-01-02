import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';
import { DpsgdParetoUnlearningLab } from './labs/DpsgdParetoUnlearningLab';

function FlGradientLeakSvg() {
  return (
    <svg
      viewBox="0 0 820 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of unprotected FedAvg vulnerable to Deep Leakage from Gradients versus SecAgg plus Central DP"
    >
      <rect x="14" y="12" width="388" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="208" y="34" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--danger)">
        Naive FedAvg: Gradients Leak Raw Data (DLG)
      </text>
      <rect x="30" y="50" width="144" height="54" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="102" y="72" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text)">
        Phone Client i
      </text>
      <text x="102" y="90" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Sends raw grad_i = dL/dW
      </text>

      <rect x="224" y="50" width="162" height="54" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="305" y="72" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">
        Curious Server
      </text>
      <text x="305" y="90" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Optimizes x&apos; to match grad_i
      </text>

      <rect x="30" y="118" width="356" height="62" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="208" y="139" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--danger)">
        Analytical Linear Layer Leak (B = 1):
      </text>
      <text x="208" y="159" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        (dL / dW_k) / (dL / db_k) = (s_k * x^T) / s_k = x^T (Exact Input!)
      </text>

      <rect x="418" y="12" width="388" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="612" y="34" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--ok)">
        Defense-in-Depth: SecAgg + User-Level DP
      </text>
      <rect x="434" y="50" width="168" height="54" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="518" y="71" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">
        1. Pairwise SecAgg Masks
      </text>
      <text x="518" y="89" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        y_i = clip(delta_i) + sum r_ij
      </text>

      <rect x="622" y="50" width="168" height="54" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="706" y="71" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">
        2. Server Aggregate + DP
      </text>
      <text x="706" y="89" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Masks cancel; add N(0, sigma^2 C^2)
      </text>

      <rect x="434" y="118" width="356" height="62" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="612" y="139" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--ok)">
        SecAgg alone != Output Privacy!
      </text>
      <text x="612" y="159" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        SecAgg hides individual deltas; DP stops the global model memorizing users.
      </text>
    </svg>
  );
}

function SisaUnlearningSvg() {
  return (
    <svg
      viewBox="0 0 820 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="SISA exact machine unlearning architecture showing disjoint shards, sequential slices with saved checkpoints, and ensemble aggregation"
    >
      <rect x="14" y="12" width="520" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="274" y="34" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--accent)">
        SISA: Sharded, Isolated, Sliced, Aggregated (Exact Unlearning)
      </text>

      {/* Shard 1 */}
      <text x="32" y="64" fontSize="9.8" fontWeight="700" fill="var(--text)">Shard 1:</text>
      <rect x="96" y="48" width="122" height="28" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="157" y="66" textAnchor="middle" fontSize="8.8" fill="var(--ok)">Slice 1.1 (Ckpt Kept)</text>
      <rect x="232" y="48" width="122" height="28" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="293" y="66" textAnchor="middle" fontSize="8.8" fill="var(--ok)">Slice 1.2 (Ckpt Kept)</text>
      <rect x="368" y="48" width="144" height="28" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="440" y="66" textAnchor="middle" fontSize="8.8" fill="var(--ok)">Model M_1 (Untouched)</text>

      {/* Shard 2 (Affected) */}
      <text x="32" y="112" fontSize="9.8" fontWeight="700" fill="var(--danger)">Shard 2:</text>
      <rect x="96" y="96" width="122" height="28" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="157" y="114" textAnchor="middle" fontSize="8.8" fill="var(--ok)">Slice 2.1 (Reuse Ckpt!)</text>
      <rect x="232" y="96" width="122" height="28" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="293" y="114" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--danger)">
        Delete x* -&gt; Retrain
      </text>
      <rect x="368" y="96" width="144" height="28" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="440" y="114" textAnchor="middle" fontSize="8.8" fill="var(--warn)">Model M_2 (Updated)</text>

      {/* Shard 3 */}
      <text x="32" y="160" fontSize="9.8" fontWeight="700" fill="var(--text)">Shard 3:</text>
      <rect x="96" y="144" width="122" height="28" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="157" y="162" textAnchor="middle" fontSize="8.8" fill="var(--ok)">Slice 3.1 (Ckpt Kept)</text>
      <rect x="232" y="144" width="122" height="28" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="293" y="162" textAnchor="middle" fontSize="8.8" fill="var(--ok)">Slice 3.2 (Ckpt Kept)</text>
      <rect x="368" y="144" width="144" height="28" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="440" y="162" textAnchor="middle" fontSize="8.8" fill="var(--ok)">Model M_3 (Untouched)</text>

      {/* Aggregator */}
      <rect x="554" y="12" width="252" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="680" y="34" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--purple)">
        Ensemble Inference &amp; Trade-off
      </text>
      <rect x="570" y="52" width="220" height="58" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="680" y="74" textAnchor="middle" fontSize="9.3" fontWeight="700" fill="var(--purple)">
        Aggregate M_1, M_2, ..., M_S
      </text>
      <text x="680" y="93" textAnchor="middle" fontSize="8.7" fill="var(--text-secondary)">
        Majority vote / average logits at inference
      </text>
      <rect x="570" y="122" width="220" height="56" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="680" y="143" textAnchor="middle" fontSize="9" fontWeight="650" fill="var(--text)">
        Exact Non-Membership Guarantee
      </text>
      <text x="680" y="161" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        Works for classifiers; infeasible for 70B LLMs
      </text>
    </svg>
  );
}

export const federatedUnlearningAuditsTopic: Topic = {
  id: 'federated-unlearning-audits',
  number: '5.2',
  title: 'Federated Learning, Machine Unlearning & Fleet Audits',
  summary:
    'FedAvg and Secure Aggregation (SecAgg) vs. DLG gradient inversion, SISA exact and certified unlearning, LLM unlearning fragility (NPO/RMU), empirical epsilon auditing, and an interactive lab.',
  status: 'ready',
  sections: [
    {
      id: 'federated-learning-secagg-dlg',
      number: '5.2.1',
      title: 'Federated Learning, SecAgg & Gradient Inversion (DLG)',
      depth: 'mechanism',
      summary:
        'Why keeping raw training rows on user phones does not automatically prevent leakage—and how pairwise Secure Aggregation pairs with User-Level DP.',
      terms: ['FedAvg', 'Secure Aggregation (SecAgg)', 'DLG (Deep Leakage from Gradients)', 'User-Level DP'],
      slides: [
        {
          id: 'ethics-5-2-1-overview',
          title: 'Why "Data Never Leaves the Device" Can Still Leak Everything',
          subtitle: 'Comparing unprotected FedAvg against DLG gradient inversion and SecAgg + User DP',
          tag: 'Architecture',
          visual: <FlGradientLeakSvg />,
          notes: (
            <>
              <p>
                <strong>Federated Learning (FedAvg, McMahan et al. 2017)</strong> trains across millions of edge devices without uploading raw photos or typed text: each device runs <MathFormula tex="E" /> local SGD steps and sends only weight updates <MathFormula tex="\Delta_i = w_i - w_{\text{global}}" /> to the central server.
              </p>
              <p>
                Yet <strong>raw gradients are not anonymous</strong>! Zhu et al. (2019) showed with <strong>Deep Leakage from Gradients (DLG)</strong>—and Geiping et al. (2020) scaled to ImageNet—that an honest-but-curious server can optimize a dummy input <MathFormula tex="(x', y')" /> until its dummy gradient matches the client&apos;s uploaded <MathFormula tex="\nabla W(x,y)" />, reconstructing crisp faces and medical sentences! Even worse, for any linear layer <MathFormula tex="z_k = W_k x + b_k" /> at batch size <MathFormula tex="B=1" />, dividing weight gradient by bias gradient recovers <MathFormula tex="x" /> <em>analytically in one division</em>.
              </p>
            </>
          ),
        },
        {
          id: 'ethics-5-2-1-secagg',
          title: 'How Secure Aggregation (SecAgg) Cancels Masks & Handles Dropouts',
          subtitle: 'Bonawitz et al. pairwise masking protocol step by step',
          tag: 'Protocol Flow',
          visual: (
            <SequenceDiagram
              title="SecAgg Protocol with Shamir Dropout Recovery"
              actors={[
                { id: 'c1', label: 'Client 1', sublabel: 'Mask r_12' },
                { id: 'c2', label: 'Client 2', sublabel: 'Mask -r_12' },
                { id: 'srv', label: 'Aggregation Server', sublabel: 'Sees Sum Only' },
              ]}
              steps={[
                {
                  from: 'c1',
                  to: 'c2',
                  label: '1. Agree Pairwise PRNG Seed s_12 (Diffie-Hellman)',
                  detail: 'Clients derive shared random vector r_12 = PRG(s_12) and secret-share their keys via Shamir t-out-of-n threshold shares so dropouts can be recovered.',
                  cost: 'Setup',
                },
                {
                  from: 'c1',
                  to: 'srv',
                  label: '2. Upload Masked Delta: y_1 = clip(Δ_1) + r_12 + b_1',
                  detail: 'Client 1 adds pairwise mask +r_12 and personal self-mask +b_1. Server sees uniform random noise—cannot run DLG!',
                  cost: 'O(d) upload',
                },
                {
                  from: 'c2',
                  to: 'srv',
                  label: '3. Client 2 Drops Out Before Uploading!',
                  detail: 'Mobile clients lose LTE connectivity mid-round. Without b_1 and r_12 cancellation, the server sum would be corrupted garbage.',
                  kind: 'fault',
                },
                {
                  from: 'c1',
                  to: 'srv',
                  label: '4. Unmasking: Reveal s_12 (dropped) & b_1 (surviving)',
                  detail: 'Surviving clients reveal Shamir shares of dropped client C2’s pairwise seed s_12 (never revealing C2’s self-mask b_2 if C2 had uploaded late!) and reveal surviving self-mask b_1.',
                  kind: 'return',
                },
                {
                  from: 'srv',
                  to: 'srv',
                  label: '5. Aggregate Clean Sum + Add Central DP Noise',
                  detail: 'Server recovers exact surviving cohort sum and adds N(0, sigma^2 C^2) for User-Level (epsilon, delta)-DP before updating global weights.',
                  cost: 'User DP',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice why <strong>SecAgg uses two kinds of masks</strong> (pairwise <MathFormula tex="r_{ij}" /> plus self-mask <MathFormula tex="b_i" />): if Client 2 only dropped off slowly (not permanently) and the server lied about Client 2 dropping out to trick Client 1 into revealing <MathFormula tex="r_{12}" />, the server still cannot unmask Client 2&apos;s delayed upload because Client 2&apos;s self-mask <MathFormula tex="b_2" /> is never revealed for dropped clients!
              </p>
              <p>
                Crucially, remember the boundary between <strong>SecAgg</strong> and <strong>User-Level DP</strong>: SecAgg protects updates <em>in transit</em> from the server (input privacy), whereas User-Level DP (clipping each <em>entire user&apos;s</em> multi-step update vector <MathFormula tex="\Delta_i" /> to <MathFormula tex="\|\Delta_i\|_2 \le C" /> and adding noise to the cohort sum) protects the <em>released global model</em> against memorization and MIA attacks.
              </p>
            </>
          ),
        },
        {
          id: 'ethics-5-2-1-check',
          title: 'Malicious Server Attacks & Retrieval Check',
          subtitle: 'Active Sybil/weight-manipulation attacks and choosing FL defenses',
          tag: 'Check & Triage',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Callout kind="pitfall" title="Active Server Attacks Bypass Honest-but-Curious Assumptions">
                Fowl et al. (2022, &quot;Robbing the Fed&quot;) showed that a malicious FL server can modify the global model weights sent to clients (e.g., planting a giant ReLU trap bin) so that even batch sizes <MathFormula tex="B = 64" /> leak individual user inputs cleanly if SecAgg is missing or cohort sizes are too small.
              </Callout>

              <CheckQuestion
                prompt="You deploy FedAvg across hospital smartphones. You enable Bonawitz SecAgg (cohort size 500 clients per round) with zero DP noise. What privacy threat remains UNMITIGATED?"
                options={[
                  { id: 'a', label: 'The server can inspect a single hospital client’s raw gradient in transit' },
                  { id: 'b', label: 'Client devices must upload raw patient X-rays to the cloud' },
                  { id: 'c', label: 'SecAgg requires trusting a third-party FHE key holder with plaintext images' },
                  { id: 'd', label: 'The released global model itself can still memorize rare records across rounds and leak via MIA/extraction' },
                ]}
                correctId="d"
                explanation="SecAgg ensures the server only learns the sum of 500 updates per round, stopping direct per-client DLG inversion. However, across many rounds, the global model weights themselves can still memorize rare training examples unless paired with User-Level DP clipping and noise."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Another subtle failure in federated settings is <strong>poisoning &amp; backdoors</strong>: because SecAgg blinds the server to individual updates, a malicious client can try to scale up a backdoor update—which is why modern SecAgg extensions (like <em>Prio+</em> or ZK-norm-checked SecAgg) verify <MathFormula tex="\|\Delta_i\|_2 \le C" /> inside zero-knowledge proofs before accepting masked client shares!
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'machine-unlearning-audits',
      number: '5.2.2',
      title: 'Machine Unlearning (SISA, Certified, LLM) & Fleet Audits',
      depth: 'sota',
      summary:
        'Operationalizing GDPR right-to-be-forgotten in trained models: exact SISA unlearning, certified epsilon-unlearning, LLM unlearning (NPO/RMU), and empirical privacy auditing.',
      terms: ['SISA', 'Certified Unlearning', 'NPO', 'RMU', 'Relearning Attack', 'Empirical Epsilon Audit'],
      slides: [
        {
          id: 'ethics-5-2-2-sisa',
          title: 'Exact Machine Unlearning: SISA Architecture',
          subtitle: 'Making model retraining proportional to 1/S instead of 100% of the dataset',
          tag: 'Exact Unlearning',
          visual: <SisaUnlearningSvg />,
          notes: (
            <>
              <p>
                Deleting a user row from Postgres and Parquet does <strong>not</strong> remove their influence from an already-trained neural network. Under GDPR Art. 17, if a regulator treats memorized weights as personal data, you need <strong>Machine Unlearning</strong>: producing a model indistinguishable from one trained <em>without</em> record <MathFormula tex="x^*" />.
              </p>
              <p>
                <strong>SISA (Bourtoule et al., 2021)</strong> achieves <em>exact</em> unlearning without retraining the entire model: partition the dataset into <MathFormula tex="S" /> disjoint <strong>Shards</strong> (each training an isolated sub-model <MathFormula tex="M_s" />), and split each shard&apos;s training schedule into sequential <strong>Slices</strong> saving checkpoints after every slice. When user <MathFormula tex="x^*" /> requests deletion, we only roll back the single shard containing <MathFormula tex="x^*" /> to the checkpoint right before <MathFormula tex="x^*" />&apos;s slice, remove <MathFormula tex="x^*" />, and replay the remaining slices!
              </p>
            </>
          ),
        },
        {
          id: 'ethics-5-2-2-certified-llm',
          title: 'Certified ε-Unlearning vs. 2024–2026 LLM Unlearning (NPO & RMU)',
          subtitle: 'Mathematical bounds for convex models vs. heuristic forgetting & relearning fragility in LLMs',
          tag: 'Theory & SOTA',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={1}>
                <Derivation
                  title="Certified ε-Unlearning (Guo et al. 2020) vs. LLM Approximate Objectives"
                  steps={[
                    {
                      label: 'Exact / Certified (ε, δ)-Unlearning Definition',
                      tex: 'P\\big(\\mathcal{U}(A(D), D, x^*) \\in \\mathcal{S}\\big) \\le e^{\\varepsilon}\\, P\\big(A(D \\setminus \\{x^*\\}) \\in \\mathcal{S}\\big) + \\delta',
                      note: 'Unlearning algorithm U applied to trained model A(D) must match the distribution of retraining from scratch A(D \\ {x*}).',
                    },
                    {
                      label: 'Certified Newton Step (Convex Models Only)',
                      tex: '\\theta^- = \\theta^* + H_{\\theta^*}^{-1} \\nabla \\ell(\\theta^*; x^*) + \\mathcal{N}(0, \\sigma_{\\text{cert}}^2 I)',
                      note: 'One inverse-Hessian step + calibrated noise certifies ε-unlearning for strongly convex models (logistic/linear heads), avoiding full retrain.',
                    },
                    {
                      label: 'LLM Negative Preference Optimization (NPO, Zhang et al. 2024)',
                      tex: '\\mathcal{L}_{\\text{NPO}}(\\theta) = -\\frac{2}{\\beta}\\, \\mathbb{E}_{(x,y) \\in D_f} \\left[\\log \\sigma\\!\\left(-\\beta \\log \\frac{\\pi_\\theta(y|x)}{\\pi_{\\text{ref}}(y|x)}\\right)\\right]',
                      note: 'Unlike unbounded gradient ascent (which blows up perplexity), NPO smoothly pushes forget-set likelihoods below the reference model π_ref while retaining KL utility on D_retain.',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={2}>
                <Callout kind="pitfall" title="2024–2026 Fragility: RMU, Relearning & Quantization Recovery">
                  Both <strong>NPO</strong> and <strong>RMU (Representation Misdirection for Unlearning, Li et al. 2024)</strong>—which steers hidden activations on forget tokens toward random unit vectors—are <em>heuristic</em>, not certified! Evaluations (Lynch et al. 2024; Łucki et al. 2024) show that 10–50 steps of benign fine-tuning or even 4-bit weight quantization can re-elicit &quot;unlearned&quot; hazardous or private knowledge from deeper layers.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Observe the sharp divide between convex/sharded models and frontier LLMs: for a 70B LLM, SISA sharding degrades single-model reasoning (since no single shard sees the whole corpus) and certified Hessian inversion is intractable. Thus 2024–2026 production teams use <strong>NPO</strong> or <strong>RMU</strong> alongside <strong>D_retain KL regularization</strong> for fast approximate unlearning—paired with input/output classifiers and <strong>canary auditing</strong> so they never mistake surface suppression for certified erasure.
              </p>
            </>
          ),
        },
        {
          id: 'ethics-5-2-2-audit-trace',
          title: 'Auditing Fleet Memorization & Empirical Epsilon Lower Bounds',
          subtitle: 'Verifying theoretical DP-SGD guarantees against actual canary MIA attacks',
          tag: 'Fleet Auditing',
          visual: (
            <StateTrace
              title="Fleet Privacy Audit Lifecycle (Jagielski et al. 2020 / Nasr et al. 2023)"
              columns={['Audit Stage', 'Measured Signal', 'Verdict']}
              steps={[
                {
                  label: '1. Canary Injection',
                  summary: 'Inject K synthetic worst-case gradient/text canaries (e.g., high-norm crafted rows) into training corpus.',
                  status: 'normal',
                  state: {
                    Claimed_Epsilon: 'ε_theo = 2.00 (δ = 1e-5)',
                    Canaries_Inserted: 'K = 1,000 (500 IN, 500 OUT)',
                    Empirical_Bound: 'Pending run',
                  },
                },
                {
                  label: '2. Clean DP-SGD Run',
                  summary: 'Run audited pipeline and evaluate LiRA / white-box gradient attack TPR & FPR on IN vs. OUT canaries.',
                  status: 'ok',
                  state: {
                    Claimed_Epsilon: 'ε_theo = 2.00 (δ = 1e-5)',
                    Canaries_Inserted: 'TPR = 14.2% @ FPR = 2.0%',
                    Empirical_Bound: 'ε_hat = 1.68 ≤ 2.00 (Consistent!)',
                  },
                },
                {
                  label: '3. Buggy Pipeline Caught!',
                  summary: 'Developer accidentally left BatchNorm enabled or forgot to shuffle/drop duplicate user records.',
                  status: 'fault',
                  state: {
                    Claimed_Epsilon: 'ε_theo = 2.00 (δ = 1e-5)',
                    Canaries_Inserted: 'TPR = 78.0% @ FPR = 0.5%',
                    Empirical_Bound: 'ε_hat = 5.05 > 2.00 (BUG DETECTED!)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Why do Staff privacy engineers run <strong>empirical <MathFormula tex="\hat{\varepsilon}" /> auditing</strong> even when Opacus/JAX Privacy claims <MathFormula tex="\varepsilon = 2.0" />? Because theoretical accountants assume bug-free code! By inverting the DP hypothesis-testing bound (<MathFormula tex="\text{TPR} \le e^\varepsilon \text{FPR} + \delta" />), an observed canary attack achieving <MathFormula tex="\text{TPR} = 78\%, \text{FPR} = 0.5\%" /> gives an empirical lower bound <MathFormula tex="\hat{\varepsilon} \ge \ln(0.78 / 0.005) \approx 5.05" />, immediately catching silent privacy bugs like BatchNorm leakage, wrong clipping sensitivity, or duplicated user IDs before deployment!
              </p>
            </>
          ),
        },
        {
          id: 'ethics-5-2-2-lab',
          title: 'Interactive Lab: DP-SGD Pareto, Ghost Clipping, FL & Unlearning',
          subtitle: 'Tune clipping C, noise sigma, SecAgg, and SISA vs. NPO/RMU relearning recovery',
          tag: 'Interactive Lab',
          visual: <DpsgdParetoUnlearningLab />,
          notes: (
            <>
              <p>
                Use all three tabs in the lab above to build intuition across the full Private ML stack:
              </p>
              <ul>
                <li><strong>Tab 1 (DP-SGD &amp; Ghost Clipping):</strong> Crank batch size <MathFormula tex="B" /> up to 256 in <em>Naive</em> mode to watch the 24 GB GPU OOM cliff hit, then flip to <em>Ghost Clipping</em> to see identical <MathFormula tex="\varepsilon" /> and accuracy fit cleanly in memory.</li>
                <li><strong>Tab 2 (FedAvg + SecAgg vs. DLG):</strong> Watch how <MathFormula tex="B=1" /> without SecAgg gives critical DLG reconstruction, and verify how SecAgg + User DP noise collapses leakage.</li>
                <li><strong>Tab 3 (Unlearning):</strong> Compare SISA&apos;s exact <MathFormula tex="1/S" /> shard retrain cost against NPO/RMU&apos;s relearning spike as benign fine-tuning steps increase.</li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
