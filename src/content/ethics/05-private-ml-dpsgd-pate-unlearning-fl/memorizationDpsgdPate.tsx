import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';

function MemorizationCanarySvg() {
  return (
    <svg
      viewBox="0 0 820 230"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Carlini Secret Sharer canary insertion and LiRA shadow-model membership inference attack flow"
    >
      <defs>
        <marker id="eth5Arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-secondary)" />
        </marker>
        <marker id="eth5ArrDanger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Panel A: Canary Exposure */}
      <rect x="12" y="10" width="388" height="210" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="206" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        A. Carlini Secret Sharer (Canary Exposure)
      </text>
      <rect x="28" y="48" width="160" height="54" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="108" y="70" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">
        1. Inject Random Canary s*
      </text>
      <text x="108" y="88" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        "My secret PIN is 847291"
      </text>

      <rect x="220" y="48" width="164" height="54" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="302" y="70" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        2. Train Model f_theta
      </text>
      <text x="302" y="88" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Cross-entropy loss drops on s*
      </text>
      <line x1="190" y1="75" x2="218" y2="75" stroke="var(--text-secondary)" strokeWidth="1.8" markerEnd="url(#eth5Arr)" />

      <rect x="28" y="122" width="356" height="84" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="206" y="143" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
        3. Rank Perplexity Against 10^6 Random Peers
      </text>
      <text x="206" y="162" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        If s* ranks #1 out of 1,000,000 random 6-digit strings:
      </text>
      <text x="206" y="182" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
        Exposure = log2(1,000,000) - log2(1) = 19.9 bits leaked!
      </text>

      {/* Panel B: LiRA */}
      <rect x="418" y="10" width="390" height="210" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="613" y="32" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        B. LiRA (Likelihood Ratio Membership Attack)
      </text>
      <rect x="434" y="48" width="168" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="518" y="68" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        IN Shadow Models (x in D)
      </text>
      <text x="518" y="86" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Logit confidence mean mu_in
      </text>

      <rect x="624" y="48" width="168" height="58" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="708" y="68" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--text)">
        OUT Shadow Models (x not in D)
      </text>
      <text x="708" y="86" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Logit confidence mean mu_out
      </text>

      <rect x="434" y="122" width="358" height="84" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="613" y="143" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">
        Calibrated Per-Sample Likelihood Ratio Test
      </text>
      <text x="613" y="162" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Compare target logit phi(x) to N(mu_in, var_in) vs N(mu_out, var_out)
      </text>
      <text x="613" y="182" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">
        High TPR even at tiny False Positive Rate (FPR = 0.1%)!
      </text>
    </svg>
  );
}

function DpsgdPipelineSvg() {
  return (
    <svg
      viewBox="0 0 820 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="DP-SGD four-stage pipeline: Poisson subsampling, per-sample gradient computation, L2 clipping to bound C, and Gaussian noise addition"
    >
      <defs>
        <marker id="dpArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="14" y="18" width="176" height="168" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="102" y="42" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        1. Poisson Subsample
      </text>
      <text x="102" y="64" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Include each row i
      </text>
      <text x="102" y="80" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        independently w.p. q = B/N
      </text>
      <rect x="28" y="102" width="148" height="64" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="102" y="124" textAnchor="middle" fontSize="9.2" fontWeight="650" fill="var(--accent)">
        Amplifies privacy!
      </text>
      <text x="102" y="144" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        (Not fixed-order shuffle)
      </text>

      <line x1="192" y1="102" x2="218" y2="102" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#dpArr)" />

      <rect x="220" y="18" width="182" height="168" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="311" y="42" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">
        2. Per-Sample Grad g_i
      </text>
      <text x="311" y="64" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Compute g_i = grad L(x_i)
      </text>
      <text x="311" y="80" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        for EACH sample i separately
      </text>
      <rect x="234" y="102" width="154" height="64" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="311" y="124" textAnchor="middle" fontSize="9.2" fontWeight="650" fill="var(--purple)">
        Do NOT average yet!
      </text>
      <text x="311" y="144" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Outliers can have huge ||g_i||
      </text>

      <line x1="404" y1="102" x2="430" y2="102" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#dpArr)" />

      <rect x="432" y="18" width="182" height="168" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="523" y="42" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)">
        3. L2 Clip to Bound C
      </text>
      <text x="523" y="64" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        g_bar_i = g_i / max(1, ||g_i||/C)
      </text>
      <text x="523" y="80" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Caps L2 sensitivity at C
      </text>
      <rect x="446" y="102" width="154" height="64" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="523" y="124" textAnchor="middle" fontSize="9.2" fontWeight="650" fill="var(--warn)">
        One user changes sum
      </text>
      <text x="523" y="144" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        by at most C in L2 norm
      </text>

      <line x1="616" y1="102" x2="642" y2="102" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#dpArr)" />

      <rect x="644" y="18" width="164" height="168" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="726" y="42" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        4. Add Noise &amp; Step
      </text>
      <text x="726" y="64" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Sum g_bar_i + N(0, sigma^2 C^2 I)
      </text>
      <text x="726" y="80" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Divide by B, update theta
      </text>
      <rect x="658" y="102" width="136" height="64" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="726" y="124" textAnchor="middle" fontSize="9.2" fontWeight="650" fill="var(--ok)">
        (eps, delta)-DP step
      </text>
      <text x="726" y="144" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Track cumulative eps via PRV
      </text>
    </svg>
  );
}

function GhostVsNaiveSvg() {
  return (
    <svg
      viewBox="0 0 820 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of naive per-sample Jacobian clipping O(B*P) memory cliff versus Ghost Clipping O(B*L) memory footprint"
    >
      <rect x="14" y="12" width="388" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="208" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        Naive Per-Sample Clipping: O(B * P) Memory Cliff
      </text>
      <rect x="30" y="50" width="356" height="58" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="208" y="72" textAnchor="middle" fontSize="9.8" fontWeight="650" fill="var(--danger)">
        Stores B separate weight-gradient tensors in GPU HBM
      </text>
      <text x="208" y="92" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        For 7B params (bf16 = 14 GB) &amp; B = 64: 64 * 14 GB = 896 GB OOM!
      </text>
      <rect x="30" y="120" width="356" height="58" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="208" y="142" textAnchor="middle" fontSize="9.2" fontWeight="650" fill="var(--text)">
        Even LoRA/PEFT reduces P, but large B still blows up HBM
      </text>
      <text x="208" y="162" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        vmap / Opacus micro-batching hurts tensor-core throughput
      </text>

      <rect x="418" y="12" width="388" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="612" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Ghost Clipping (Goodfellow Trick): O(B * L) Norms
      </text>
      <rect x="434" y="50" width="356" height="58" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="612" y="71" textAnchor="middle" fontSize="9.5" fontWeight="650" fill="var(--ok)">
        ||dL_i / dW||_F^2 = ||a_i||_2^2 * ||s_i||_2^2 (rank-1 outer product!)
      </text>
      <text x="612" y="91" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Never materializes dL_i/dW; computes scalar norms from activations a_i &amp; errors s_i
      </text>
      <rect x="434" y="120" width="356" height="58" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="612" y="142" textAnchor="middle" fontSize="9.2" fontWeight="650" fill="var(--accent)">
        Pass 1: extract ||g_i||_2 -&gt; c_i = min(1, C / ||g_i||_2)
      </text>
      <text x="612" y="162" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Pass 2 (or BK-GhostMix): backprop weighted loss sum c_i * L_i directly!
      </text>
    </svg>
  );
}

function PateArchitectureSvg() {
  return (
    <svg
      viewBox="0 0 820 205"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="PATE architecture: disjoint data shards train M teacher models whose votes are aggregated via GNMax noisy argmax to label public data for a student model"
    >
      <defs>
        <marker id="pateArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--teal)" />
        </marker>
      </defs>

      <rect x="14" y="16" width="170" height="172" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="99" y="38" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        1. Disjoint Shards
      </text>
      <rect x="28" y="52" width="142" height="32" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="99" y="72" textAnchor="middle" fontSize="9.2" fill="var(--text)">Shard D_1 -&gt; Teacher 1</text>
      <rect x="28" y="92" width="142" height="32" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="99" y="112" textAnchor="middle" fontSize="9.2" fill="var(--text)">Shard D_2 -&gt; Teacher 2</text>
      <rect x="28" y="132" width="142" height="32" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="99" y="152" textAnchor="middle" fontSize="9.2" fill="var(--text)">Shard D_M -&gt; Teacher M</text>

      <line x1="186" y1="102" x2="216" y2="102" stroke="var(--teal)" strokeWidth="2" markerEnd="url(#pateArr)" />

      <rect x="218" y="16" width="218" height="172" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="327" y="38" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--purple)">
        2. Teacher Vote Counts n_j(x)
      </text>
      <text x="327" y="60" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        Unlabeled public query x_pub
      </text>
      <rect x="234" y="74" width="186" height="44" rx="6" fill="var(--purple-soft)" stroke="var(--purple-border)" />
      <text x="327" y="94" textAnchor="middle" fontSize="9.3" fontWeight="650" fill="var(--purple)">
        Class A: 210 votes | Class B: 40
      </text>
      <text x="327" y="109" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        1 user changes at most 1 teacher vote!
      </text>
      <rect x="234" y="126" width="186" height="46" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="327" y="146" textAnchor="middle" fontSize="9" fontWeight="650" fill="var(--text)">
        Confident-GNMax Gate
      </text>
      <text x="327" y="162" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        Skip ambiguous queries (max n_j &lt; T)
      </text>

      <line x1="438" y1="102" x2="468" y2="102" stroke="var(--teal)" strokeWidth="2" markerEnd="url(#pateArr)" />

      <rect x="470" y="16" width="166" height="172" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="553" y="38" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--warn)">
        3. GNMax Noisy Argmax
      </text>
      <text x="553" y="64" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        argmax_j (n_j(x) + N(0, sigma_2^2))
      </text>
      <rect x="484" y="84" width="138" height="84" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="553" y="108" textAnchor="middle" fontSize="9" fontWeight="650" fill="var(--warn)">
        Data-Dependent Bound
      </text>
      <text x="553" y="128" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        High consensus (210 vs 40)
      </text>
      <text x="553" y="144" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        costs tiny epsilon!
      </text>

      <line x1="638" y1="102" x2="664" y2="102" stroke="var(--teal)" strokeWidth="2" markerEnd="url(#pateArr)" />

      <rect x="666" y="16" width="142" height="172" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="737" y="38" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        4. Student Model
      </text>
      <text x="737" y="64" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Trained ONLY on
      </text>
      <text x="737" y="80" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        noisy public labels
      </text>
      <rect x="678" y="98" width="118" height="70" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="737" y="122" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ok)">
        Ship Student!
      </text>
      <text x="737" y="142" textAnchor="middle" fontSize="8.4" fill="var(--text-secondary)">
        Teachers stay private
      </text>
    </svg>
  );
}

const DPSGD_CODE = `import torch
from opacus.accountants import PRVAccountant

# 1. Poisson subsampling (each sample drawn w.p. q = B / N)
optimizer.zero_grad()
clipped_grads = [torch.zeros_like(p) for p in model.parameters()]

for x_i, y_i in batch:
    loss_i = criterion(model(x_i.unsqueeze(0)), y_i.unsqueeze(0))
    grads_i = torch.autograd.grad(loss_i, model.parameters())
    # 2. Compute per-sample L2 norm across all parameters
    total_norm = torch.sqrt(sum(g.pow(2).sum() for g in grads_i))
    # 3. Clip factor: min(1, C / ||g_i||_2)
    scale = min(1.0, C / (total_norm.item() + 1e-12))
    for acc, g in zip(clipped_grads, grads_i):
        acc.add_(g * scale)

# 4. Add calibrated Gaussian noise N(0, (sigma * C)^2 * I) to the SUM
for p, acc in zip(model.parameters(), clipped_grads):
    noise = torch.randn_like(p) * (sigma * C)
    p.grad = (acc + noise) / len(batch)

optimizer.step()
eps = prv_accountant.get_epsilon(delta=1e-5)`;

export const memorizationDpsgdPateTopic: Topic = {
  id: 'memorization-dpsgd-pate',
  number: '5.1',
  title: 'Memorization, DP-SGD, Accounting & PATE',
  summary:
    'Canary memorization and LiRA membership inference attacks, DP-SGD per-sample clipping and noise calibration, Rényi/PRV privacy accounting, Ghost Clipping memory optimizations, and PATE teacher ensembles.',
  status: 'ready',
  sections: [
    {
      id: 'memorization-canary-mia',
      number: '5.1.1',
      title: 'Memorization, Canaries & Membership Inference Attacks',
      depth: 'concept',
      summary:
        'Why neural networks memorize rare training strings even without overfitting overall validation loss, and how attackers quantify leakage via canary exposure and LiRA.',
      terms: ['Memorization', 'Canary Exposure', 'Membership Inference Attack (MIA)', 'LiRA', 'Shadow Models'],
      slides: [
        {
          id: 'ethics-5-1-1-primer',
          title: 'Why Models Leak Training Data & Plain-English Vocabulary',
          subtitle: 'Generalizing well on average does not stop a model from memorizing unique secrets',
          tag: 'Motivation & Vocab',
          fragments: 2,
          takeaway:
            'Over-parameterized models memorize rare outliers (SSNs, API keys, medical notes) long before test loss overfits—requiring quantitative leakage audits.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-banner lab-banner--danger" style={{ fontSize: '0.86rem' }}>
                <span>
                  <strong>Motivating Failure:</strong> An autocomplete LLM achieves low validation perplexity, yet when
                  prompted with <em>&quot;My patient ID is...&quot;</em> it completes a real user&apos;s rare string verbatim. Why? Because rare facts only appear once or twice, so memorizing them reduces training loss without hurting validation averages.
                </span>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Memorization vs. Overfitting</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <strong>Unintended Memorization</strong> happens when a model stores specific training records (like a 9-digit SSN or canary phrase) in its weights. It occurs <em>early</em> in training, even while test accuracy is still improving.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">Canary (Secret Sharer)</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      A synthetic, randomly generated secret phrase (e.g., <em>&quot;The code is 491038&quot;</em>) intentionally injected into a training dataset so auditors can measure how strongly the model memorized it relative to uninjected decoys.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="lab-grid-2">
                  <div className="panel-box">
                    <div className="panel-box-title">Membership Inference Attack (MIA)</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Given a target record <MathFormula tex="x" /> and access to a trained model, an attacker asks: <em>&quot;Was record <MathFormula tex="x" /> in the training set?&quot;</em> Knowing someone was in an HIV clinic dataset is itself a privacy breach.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">LiRA &amp; Shadow Models</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <strong>Shadow Models</strong> are replicas trained on similar data—half <em>with</em> record <MathFormula tex="x" /> and half <em>without</em> <MathFormula tex="x" />. <strong>LiRA</strong> (Likelihood Ratio Attack) compares the target model&apos;s confidence on <MathFormula tex="x" /> against those two distributions.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                A persistent myth in ML engineering is: <em>&quot;Our train and validation losses match, so our model hasn&apos;t memorized anyone&apos;s data.&quot;</em> Feldman (2020) and Carlini et al. (2019, 2021) proved that in long-tailed real-world distributions, memorizing rare sub-populations or unique tokens can actually be <em>necessary</em> or benign for aggregate accuracy while severely compromising individual privacy.
              </p>
              <p>
                Before writing differential privacy defenses, we need a way to measure the damage. Two industry-standard audit families exist: <strong>Canary insertion</strong> (Carlini&apos;s Secret Sharer), which measures how many bits of a planted secret a generative model regurgitates, and <strong>Membership Inference Attacks (MIAs)</strong> like <strong>LiRA</strong>, which measure whether an adversary can distinguish training members from non-members at low false-positive rates.
              </p>
            </>
          ),
        },
        {
          id: 'ethics-5-1-1-diagram',
          title: 'How Secret Sharer & LiRA Measure Leakage',
          subtitle: 'Comparing perplexity rank against random decoys vs. per-example IN/OUT confidence',
          tag: 'Visual Diagram',
          visual: <MemorizationCanarySvg />,
          notes: (
            <>
              <p>
                Walk through both panels from left to right. In <strong>Panel A (Carlini Secret Sharer)</strong>, we inject a single canary string <MathFormula tex="s^*" /> drawn uniformly from a large space of random candidates <MathFormula tex="\mathcal{R}" /> (say, all 1,000,000 six-digit numbers). After training, we score <MathFormula tex="s^*" /> alongside all random candidates using model perplexity (negative log-likelihood). If <MathFormula tex="s^*" /> has lower perplexity (higher probability) than almost all unused random strings, the model memorized it.
              </p>
              <p>
                In <strong>Panel B (LiRA, Carlini et al. 2022)</strong>, naive MIA attacks failed because they used one global loss threshold: an easy non-member image (a clean centered cat) might have lower loss than a hard member image (a blurry occluded dog). LiRA fixes this by training <MathFormula tex="K" /> shadow models where half include <MathFormula tex="x" /> (<strong>IN</strong>) and half exclude <MathFormula tex="x" /> (<strong>OUT</strong>), modeling per-example logit confidence as two Gaussians so even &quot;hard&quot; outliers are judged against their own baseline difficulty.
              </p>
            </>
          ),
        },
        {
          id: 'ethics-5-1-1-worked',
          title: 'Hand-Worked Example: Canary Exposure & LiRA Likelihood Ratio',
          subtitle: 'Computing exact bits of leakage and a per-sample membership score by hand',
          tag: 'Worked Example',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Example 1: Canary Exposure Calculation</div>
                  <p style={{ margin: '0 0 0.45rem', fontSize: '0.84rem' }}>
                    Suppose a canary format has <MathFormula tex="|\mathcal{R}| = 10^6" /> equally likely strings (e.g., 6-digit PINs). After training an LLM on one copy of canary <MathFormula tex="s^* = \text{847291}" />, we compute perplexity across random candidates and find only <strong>3</strong> random strings have lower perplexity than <MathFormula tex="s^*" />, so <MathFormula tex="\text{rank}(s^*) = 4" />.
                  </p>
                  <MathFormula
                    tex="\text{Exposure}(s^*) = \log_2 |\mathcal{R}| - \log_2 \text{rank}(s^*) = \log_2(10^6) - \log_2(4) \approx 19.93 - 2.00 = 17.93\text{ bits}"
                    display
                  />
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-muted)' }}>
                    Interpretation: An attacker guessing completions in order of model probability finds the exact secret in just 4 tries instead of 500,000 average guesses!
                  </p>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Example 2: LiRA Logit Test on Sample x
                  </div>
                  <p style={{ margin: '0 0 0.45rem', fontSize: '0.84rem' }}>
                    Using logit-scaled confidence <MathFormula tex="\phi(p) = \log\frac{p}{1-p}" />, shadow models yield{' '}
                    <MathFormula tex="\text{IN} \sim \mathcal{N}(\mu_{\text{in}}=4.0, \sigma=1.0)" /> and{' '}
                    <MathFormula tex="\text{OUT} \sim \mathcal{N}(\mu_{\text{out}}=1.0, \sigma=1.0)" />. Target model outputs <MathFormula tex="\phi_{\text{obs}} = 3.5" />.
                  </p>
                  <MathFormula
                    tex="\Lambda = \frac{\exp\!\left(-\frac{(3.5 - 4.0)^2}{2}\right)}{\exp\!\left(-\frac{(3.5 - 1.0)^2}{2}\right)} = \exp\!\left(\frac{6.25 - 0.25}{2}\right) = e^{3.0} \approx 20.1"
                    display
                  />
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-muted)' }}>
                    Because <MathFormula tex="\Lambda = 20.1 \gg 1" />, sample <MathFormula tex="x" /> is 20x more consistent with having been in the training set than excluded.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <strong>Exposure</strong> is so intuitive: <MathFormula tex="\log_2 |\mathcal{R}|" /> is the total entropy (randomness) of the secret format in bits, and <MathFormula tex="\log_2 \text{rank}(s^*)" /> is the remaining search uncertainty after seeing the model. If the model never memorized <MathFormula tex="s^*" />, its rank would be around <MathFormula tex="|\mathcal{R}|/2" />, giving exposure <MathFormula tex="\approx 1" /> bit. Getting 17.9 bits out of 19.9 means nearly complete memorization.
              </p>
              <p>
                In Example 2, observe why Carlini et al. emphasized evaluating MIA at <strong>low False Positive Rates (e.g., TPR @ 0.1% FPR)</strong> rather than overall balanced accuracy: an attack that guesses 55% accuracy overall is useless if it makes false accusations 45% of the time, whereas identifying even 5% of training members with 99.9% precision (0.1% FPR) is a devastating real-world breach.
              </p>
            </>
          ),
        },
        {
          id: 'ethics-5-1-1-formal',
          title: 'Formal Definitions, LLM Extraction & Retrieval Check',
          subtitle: 'From formal exposure & k-eidetic memorization to 2024–2026 LLM extraction attacks',
          tag: 'Formal Theory & Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Formal Memorization Definitions</div>
                <MathFormula
                  tex="\text{Exposure}_\theta(s^*) = \log_2 |\mathcal{R}| - \log_2 \left(1 + \sum_{r \in \mathcal{R}} \mathbb{I}\!\left[P_\theta(r) > P_\theta(s^*)\right]\right)"
                  display
                />
                <p style={{ margin: '0.35rem 0 0', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  Where <MathFormula tex="\mathcal{R}" /> is the uniform canary domain, <MathFormula tex="P_\theta(r)" /> is the model probability of string <MathFormula tex="r" />, and <MathFormula tex="\mathbb{I}[\cdot]" /> is the indicator function. For LLMs, <strong>k-eidetic memorization</strong> holds if an attacker can extract a training string <MathFormula tex="s" /> using greedy/beam decoding from a prefix prompt and <MathFormula tex="s" /> appears at most <MathFormula tex="k" /> times in the corpus.
                </p>
              </div>

              <Callout kind="research" title="LLM & Diffusion Extraction Scaling (Carlini et al. / Nasr et al. 2023–2025)">
                Memorization scales log-linearly with model parameter count and duplication count: repeating a sequence 10x increases extraction probability dramatically. Divergence attacks (e.g., repeating a token like &quot;poem poem poem&quot;) can knock aligned LLMs off chat templates to emit verbatim pretraining chunks.
              </Callout>

              <CheckQuestion
                prompt="You evaluate a Membership Inference Attack on a healthcare classifier. Attack A achieves 62% accuracy overall (50% TPR at 38% FPR). Attack B (LiRA) achieves 54% accuracy overall, but 12% TPR at 0.1% FPR. Why do security auditors treat Attack B as far more dangerous?"
                options={[
                  { id: 'a', label: 'Attack B runs faster because it avoids shadow models' },
                  { id: 'b', label: 'High TPR at ultra-low FPR (0.1%) means the attacker can confidently prove individual records were in the private training set with almost zero false accusations' },
                  { id: 'c', label: 'Balanced accuracy above 60% violates Differential Privacy, whereas 54% satisfies epsilon = 1' },
                  { id: 'd', label: 'Attack A requires white-box gradients while Attack B only works on k-anonymized SQL tables' },
                ]}
                correctId="b"
                explanation="Privacy is a worst-case individual guarantee, not an average-case score. Attack B identifies 12% of training patients with virtually zero false positives (0.1% FPR), giving an adversary high-precision membership proof—whereas Attack A guesses barely better than noise on hard tails."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Two practical engineering habits follow directly from memorization scaling laws: first, <strong>fuzzy deduplication</strong> of pretraining corpora (MinHash/LSH at document and substring level) dramatically reduces eidetic memorization by eliminating unintended duplicates. Second, deduplication alone is <em>not</em> a formal privacy guarantee—a sequence appearing <MathFormula tex="k=1" /> time can still be memorized by a large model, which is why we turn to <strong>DP-SGD</strong> next.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'dpsgd-accounting',
      number: '5.1.2',
      title: 'DP-SGD: Per-Sample Clipping, Noise & Rényi / PRV Accounting',
      depth: 'mechanism',
      summary:
        'How Differentially Private Stochastic Gradient Descent bounds each example’s influence via L2 clipping and calibrates Gaussian noise across thousands of steps using RDP and PRV accountants.',
      terms: ['DP-SGD', 'Per-Sample Clipping', 'Noise Multiplier', 'Poisson Subsampling', 'RDP', 'PRV Accountant'],
      slides: [
        {
          id: 'ethics-5-1-2-pipeline',
          title: 'The Four Steps of DP-SGD (Abadi et al., 2016)',
          subtitle: 'Why standard mini-batch SGD breaks privacy, and the exact fix at step level',
          tag: 'Mechanism',
          visual: <DpsgdPipelineSvg />,
          notes: (
            <>
              <p>
                In standard SGD, PyTorch or JAX computes the <em>average</em> gradient over a mini-batch <MathFormula tex="B" /> directly in backward pass—meaning a single outlier sample with gradient norm <MathFormula tex="10{,}000" /> can yank the weights arbitrarily far, leaving an unbounded fingerprint!
              </p>
              <p>
                <strong>DP-SGD</strong> fixes this in four strict steps: (1) <strong>Poisson subsampling</strong> draws each training point independently with probability <MathFormula tex="q = B/N" /> (which gives privacy amplification by subsampling); (2) compute each sample&apos;s gradient <MathFormula tex="g_i" /> individually; (3) <strong>clip</strong> each <MathFormula tex="g_i" /> in <MathFormula tex="\ell_2" /> norm to at most <MathFormula tex="C" />, capping the sensitivity of adding or removing one person at <MathFormula tex="C" />; and (4) add Gaussian noise <MathFormula tex="\mathcal{N}(0, \sigma^2 C^2 I)" /> to the <em>sum</em> before dividing by <MathFormula tex="B" />.
              </p>
            </>
          ),
        },
        {
          id: 'ethics-5-1-2-worked',
          title: 'Hand-Worked Example: Clipping & Noise on a 3-Sample Mini-Batch',
          subtitle: 'Tracing exact numbers to see why clipping before averaging is mandatory',
          tag: 'Worked Example',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Step A: Per-Sample L2 Clipping with C = 5.0</div>
                  <p style={{ margin: '0 0 0.45rem', fontSize: '0.84rem' }}>
                    Suppose a 2-parameter model receives 3 per-sample gradients in a batch (<MathFormula tex="B=3" />):{' '}
                    <MathFormula tex="g_1 = (3, 4)" />, <MathFormula tex="g_2 = (0, 2)" />, and outlier <MathFormula tex="g_3 = (60, 80)" />.
                  </p>
                  <div className="kv-list" style={{ fontSize: '0.82rem' }}>
                    <div className="kv-row">
                      <span>Sample 1: ||g_1||_2 = sqrt(9+16) = 5.0 &le; C</span>
                      <strong className="mono">g_bar_1 = (3.0, 4.0) [unchanged]</strong>
                    </div>
                    <div className="kv-row">
                      <span>Sample 2: ||g_2||_2 = 2.0 &le; C</span>
                      <strong className="mono">g_bar_2 = (0.0, 2.0) [unchanged]</strong>
                    </div>
                    <div className="kv-row">
                      <span>Sample 3: ||g_3||_2 = 100.0 &gt; C (scale = 5/100 = 0.05)</span>
                      <strong className="mono" style={{ color: 'var(--warn)' }}>g_bar_3 = (3.0, 4.0) [clipped!]</strong>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box">
                  <div className="panel-box-title" style={{ textTransform: 'none' }}>
                    Step B: Sum Sensitivity &amp; Noise Calibration (σ = 1.2)
                  </div>
                  <MathFormula
                    tex="\tilde{g} = \frac{1}{3}\Big[\underbrace{(6.0, 10.0)}_{\text{clipped sum}} + \mathcal{N}\big(0, (1.2 \times 5.0)^2 I_2\big)\Big] = (2.0, 3.33) + \mathcal{N}(0, 2.0^2 I_2)"
                    display
                  />
                  <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                    Notice two crucial facts: (1) noise std <MathFormula tex="\sigma C = 6.0" /> is added to the <strong>sum</strong> (so dividing by larger <MathFormula tex="B" /> shrinks noise per coordinate to <MathFormula tex="\sigma C / B = 2.0" /> while keeping the same single-step SNR ratio <MathFormula tex="1/\sigma" />!), and (2) outlier <MathFormula tex="g_3" /> was prevented from injecting <MathFormula tex="(60, 80)" /> into the update.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Students often ask: <em>&quot;Why does increasing batch size B help DP-SGD accuracy if the noise standard deviation on the sum is still <MathFormula tex="\sigma C" />?&quot;</em> Look at Step B: the signal (sum of <MathFormula tex="B" /> clipped gradients) grows linearly with <MathFormula tex="B" />, while the noise added to the sum stays <MathFormula tex="\sigma C" /> regardless of <MathFormula tex="B" />! Once you divide by <MathFormula tex="B" />, the noise std on the average gradient shrinks as <MathFormula tex="\sigma C / B" />.
              </p>
              <p>
                Of course, larger <MathFormula tex="B" /> raises the subsampling rate <MathFormula tex="q = B/N" /> (which increases privacy loss per step), but reduces the total number of steps <MathFormula tex="T = E \cdot N / B" /> per epoch—making large batches (often <MathFormula tex="B = 1{,}024" /> to <MathFormula tex="16{,}384" /> via gradient accumulation) a cornerstone of high-utility DP-SGD!
              </p>
            </>
          ),
        },
        {
          id: 'ethics-5-1-2-accounting',
          title: 'Privacy Accounting: Why Naive Composition Fails vs. RDP & PRV',
          subtitle: 'Tightly composing 10,000+ subsampled Gaussian steps without wasting budget',
          tag: 'Formal Accounting',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={1}>
                <Derivation
                  title="From Per-Step Noise to Tight Cumulative (ε, δ)-DP"
                  steps={[
                    {
                      label: 'Single-step clipped update sensitivity',
                      tex: '\\Delta_2 = \\max_{D \\sim D\'} \\left\\|\\sum_{i \\in D} \\bar{g}_i - \\sum_{i \\in D\'} \\bar{g}_i\\right\\|_2 = C',
                      note: 'Under add/remove adjacency, one record adds or removes a single clipped vector g_bar_i of norm at most C.',
                    },
                    {
                      label: 'Rényi DP (RDP) composition across T steps',
                      tex: '\\varepsilon_{\\text{RDP}}(\\alpha)_{\\text{total}} = T \\cdot \\varepsilon_{\\text{step}}(\\alpha; q, \\sigma) \\approx T \\cdot \\frac{2 q^2 \\alpha}{\\sigma^2}',
                      note: 'In Rényi divergence of order α > 1, subsampled Gaussian steps compose linearly—and optimize over α at conversion.',
                    },
                    {
                      label: 'Convert RDP to (ε, δ)-DP and tighten via PRV',
                      tex: '\\varepsilon(\\delta) = \\min_{\\alpha > 1} \\left(\\varepsilon_{\\text{RDP}}(\\alpha)_{\\text{total}} + \\frac{\\ln(1/\\delta)}{\\alpha - 1}\\right) \\;\\ge\\; \\varepsilon_{\\text{PRV}}(\\delta)',
                      note: 'PRV (Privacy Loss Random Variables, Gopi et al. 2021) convolves the exact log-likelihood ratio PDF via FFT, cutting ~15–25% slack vs. RDP.',
                    },
                  ]}
                />
              </Fragment>

              <Fragment index={2}>
                <MetricChart
                  title="Cumulative ε after T = 5,000 steps (q = 0.01, σ = 1.1, δ = 10⁻⁵)"
                  defaultScale="linear"
                  items={[
                    { label: 'Basic Sequential Composition', sublabel: 'O(T) blow-up', value: 185, displayValue: 'ε ≈ 185.0', tone: 'danger' },
                    { label: 'Advanced Composition (DRV)', sublabel: 'O(sqrt(T)) bound', value: 14.8, displayValue: 'ε ≈ 14.8', tone: 'warn' },
                    { label: 'Rényi DP (Opacus RDP)', sublabel: 'Moments accountant', value: 4.1, displayValue: 'ε = 4.10', tone: 'accent' },
                    { label: 'PRV Accountant (FFT)', sublabel: 'Exact numerical convolution', value: 3.35, displayValue: 'ε = 3.35', tone: 'ok' },
                  ]}
                  footnote="Tighter accounting gives the exact same algorithm a smaller proven ε—or lets you train more epochs for free."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the massive gap in the chart: the <em>exact same training run</em> with <MathFormula tex="T=5{,}000" /> steps has a useless naive composition bound of <MathFormula tex="\varepsilon \approx 185" />, whereas <strong>Rényi DP (Mironov 2017)</strong> drops it to <MathFormula tex="4.10" />, and the <strong>PRV Accountant (Gopi, Lee, Wutschitz 2021)</strong> tightens it further to <MathFormula tex="3.35" /> without changing a single weight or noise sample!
              </p>
              <p>
                One critical subtlety for production audits: <strong>Poisson subsampling</strong> vs. standard shuffling! Most data loaders shuffle once per epoch and emit fixed-size batches, which does <em>not</em> strictly match the Poisson subsampling formula assumed by standard RDP/PRV accountants. High-assurance pipelines either implement true Poisson sampling or use recent shuffle-aware/random-check-in accountants (e.g., Chua et al. 2024) so the reported <MathFormula tex="\varepsilon" /> isn&apos;t overstated.
              </p>
            </>
          ),
        },
        {
          id: 'ethics-5-1-2-code',
          title: 'DP-SGD Training Loop Walkthrough & Production Pitfalls',
          subtitle: 'Inspecting per-sample clipping, BatchNorm traps, and PRV accounting in PyTorch',
          tag: 'Code & Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="DP-SGD Per-Sample Clipping & PRV Accounting Loop"
                filename="dpsgd_step.py"
                language="python"
                code={DPSGD_CODE}
                steps={[
                  {
                    title: 'Poisson Subsampling & Zero Grad',
                    lines: [4, 5, 6],
                    tag: 'Batching',
                    explanation: 'Draw each dataset item independently with probability q = B / N and allocate accumulators for clipped gradients.',
                  },
                  {
                    title: 'Per-Sample Autograd & L2 Norm',
                    lines: [8, 9, 10, 12],
                    tag: 'Sensitivity',
                    explanation: 'Compute loss_i and exact per-sample gradient g_i, then sum squared norms across every layer to get ||g_i||_2.',
                  },
                  {
                    title: 'Clip to Bound C Before Accumulating',
                    lines: [14, 15, 16],
                    tag: 'Clipping',
                    explanation: 'Scale g_i down if ||g_i||_2 > C so no single record contributes more than L2 norm C to the batch sum.',
                  },
                  {
                    title: 'Gaussian Noise Injection & PRV Query',
                    lines: [19, 20, 21, 23, 24],
                    tag: 'Mechanism',
                    explanation: 'Add N(0, (sigma * C)^2 I) to the summed clipped gradients before dividing by B, step optimizer, and query PRVAccountant.',
                  },
                ]}
              />

              <Callout kind="pitfall" title="BatchNorm Silently Breaks Per-Sample Privacy">
                Standard <code>BatchNorm</code> couples activations across all samples in a mini-batch, violating the assumption that sample <MathFormula tex="i" />&apos;s gradient depends only on <MathFormula tex="x_i" />! Always replace <code>BatchNorm</code> with <code>GroupNorm</code> or <code>LayerNorm</code> before enabling DP-SGD.
              </Callout>

              <CheckQuestion
                prompt="You increase the DP-SGD clipping threshold C from 1.0 to 4.0 while keeping noise multiplier sigma = 1.2, batch size B = 256, and step count T = 2000 fixed. What happens to the theoretical (epsilon, delta)-DP guarantee and actual gradient noise?"
                options={[
                  { id: 'a', label: 'epsilon becomes 4x larger and gradient noise shrinks 4x' },
                  { id: 'b', label: 'epsilon becomes 4x smaller because C scales down the noise ratio' },
                  { id: 'c', label: 'epsilon stays IDENTICAL (depends only on q, sigma, T), while absolute Gaussian noise std (sigma * C) increases 4x' },
                  { id: 'd', label: 'DP-SGD crashes unless C divides the number of model layers evenly' },
                ]}
                correctId="c"
                explanation="The privacy loss depends ONLY on the signal-to-noise ratio 1/sigma, subsampling rate q, and steps T—never on C directly, because the noise std is calibrated as sigma * C. Raising C from 1.0 to 4.0 keeps epsilon unchanged while injecting 4x larger absolute noise (which can destabilize optimization if unclipped gradients were already < 1)."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why line 21 adds noise proportional to <MathFormula tex="\sigma \cdot C" /> to the <em>sum</em> rather than the mean: if you added <MathFormula tex="\mathcal{N}(0, (\sigma C)^2 I)" /> <em>after</em> dividing by <MathFormula tex="B" />, you would inject <MathFormula tex="B" /> times too much noise! Conversely, adding <MathFormula tex="\mathcal{N}(0, (\sigma C/B)^2 I)" /> to the mean is mathematically equivalent to adding <MathFormula tex="\mathcal{N}(0, (\sigma C)^2 I)" /> to the sum and then dividing by <MathFormula tex="B" />.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'ghost-clipping-pareto-pate',
      number: '5.1.3',
      title: 'Ghost Clipping Memory Cliffs, Pareto Curves & PATE',
      depth: 'internals',
      summary:
        'Bypassing the O(B·P) per-sample memory wall via Ghost Clipping and DP-LoRA, optimizing utility–privacy Pareto frontiers, and training private student models with PATE.',
      terms: ['Ghost Clipping', 'Mixed Ghost Clipping', 'DP-LoRA', 'Utility-Privacy Pareto', 'PATE', 'GNMax'],
      slides: [
        {
          id: 'ethics-5-1-3-ghost',
          title: 'The Ghost Clipping Memory Cliff: O(B · P) vs. O(B · L)',
          subtitle: 'Computing exact per-sample gradient norms without ever allocating per-sample gradients',
          tag: 'Systems Internals',
          visual: <GhostVsNaiveSvg />,
          notes: (
            <>
              <p>
                In the simple Python loop from Section 5.1.2, calling <code>autograd.grad</code> in a for-loop over every sample is painfully slow (no GPU tensor-core parallelism), while vectorizing with <code>vmap</code> materializes a tensor of shape <MathFormula tex="[B, P]" />—allocating <strong>896 GB</strong> of VRAM for a 7B model at batch size 64!
              </p>
              <p>
                <strong>Ghost Clipping</strong> (Goodfellow 2015; Li et al. 2022; Bu et al. 2023 BK-MixGhost) exploits a linear-algebra identity for linear/conv layers <MathFormula tex="z_i = W a_i" />: the per-sample weight gradient is a rank-1 outer product <MathFormula tex="g_{i,W} = s_i a_i^\top" /> (where <MathFormula tex="a_i" /> is the layer input activation and <MathFormula tex="s_i = \partial L_i / \partial z_i" /> is the backpropagated output gradient). Therefore its squared Frobenius norm is simply <MathFormula tex="\|g_{i,W}\|_F^2 = \|a_i\|_2^2 \cdot \|s_i\|_2^2" />—computed from tensors already in memory during standard batched backprop!
              </p>
            </>
          ),
        },
        {
          id: 'ethics-5-1-3-pate',
          title: 'PATE: Private Aggregation of Teacher Ensembles',
          subtitle: 'Decoupling private training shards from a public student via noisy teacher voting',
          tag: 'Alternative Paradigm',
          visual: <PateArchitectureSvg />,
          notes: (
            <>
              <p>
                What if you cannot run DP-SGD directly inside a fragile legacy pipeline, or you already have <strong>unlabeled public data</strong> alongside sensitive labeled data? <strong>PATE (Papernot et al. 2017, 2018)</strong> splits the private dataset into <MathFormula tex="M" /> completely disjoint shards (say <MathFormula tex="M=250" /> hospitals) and trains an independent teacher model on each shard without any DP noise!
              </p>
              <p>
                To transfer knowledge to a deployable <strong>Student</strong> model, we query the teachers on unlabeled public examples <MathFormula tex="x_{\text{pub}}" /> and aggregate votes with <strong>Confident-GNMax</strong>: first check if the winning vote count clears a noisy threshold (skipping uncertain queries for nearly zero cost), then release only <MathFormula tex="\arg\max_j (n_j(x) + \mathcal{N}(0, \sigma_2^2))" />. Because changing one user changes at most <em>one</em> teacher&apos;s vote, high-consensus queries (e.g., 210 vs. 40) carry negligible data-dependent privacy cost!
              </p>
            </>
          ),
        },
        {
          id: 'ethics-5-1-3-pareto',
          title: 'Utility–Privacy Pareto Curves & DP-LoRA (2024–2026 SOTA)',
          subtitle: 'Pretraining on public data, large virtual batches, and LoRA low-rank adapters',
          tag: 'SOTA & Pareto',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Why Private Fine-Tuning Beats DP-From-Scratch</div>
                  <div className="lab-grid-3">
                    <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                      <div style={{ fontWeight: 700, fontSize: '0.82rem', color: 'var(--accent)' }}>1. Public Pretraining</div>
                      <p style={{ margin: '0.3rem 0 0', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                        Initialize from public weights (zero privacy budget spent!). DP-SGD only steers the last mile on sensitive domain data.
                      </p>
                    </div>
                    <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                      <div style={{ fontWeight: 700, fontSize: '0.82rem', color: 'var(--ok)' }}>2. DP-LoRA / PEFT</div>
                      <p style={{ margin: '0.3rem 0 0', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                        Noise variance grows with dimension <MathFormula tex="P" /> (<MathFormula tex="\mathbb{E}\|\xi\|_2^2 = P\sigma^2 C^2" />). Freezing 99.5% of weights via rank-8 LoRA slashes noise norm by ~14x!
                      </p>
                    </div>
                    <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                      <div style={{ fontWeight: 700, fontSize: '0.82rem', color: 'var(--purple)' }}>3. Virtual Large Batches</div>
                      <p style={{ margin: '0.3rem 0 0', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                        Accumulate clipped per-sample gradients across micro-batches to reach <MathFormula tex="B = 1024\text{--}8192" />, boosting SNR at fixed <MathFormula tex="\varepsilon" />.
                      </p>
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <CheckQuestion
                  prompt="A team fine-tuning a 7B-parameter medical LLM with DP-SGD (B=128) hits CUDA Out-Of-Memory using naive per-sample gradient clipping, and sees noisy updates even after lowering learning rate. Which pair of changes fixes BOTH the OOM cliff and SNR without weakening epsilon?"
                  options={[
                    { id: 'a', label: 'Switch to Ghost Clipping (or DP-LoRA) and accumulate clipped gradients into a larger virtual batch B' },
                    { id: 'b', label: 'Replace GroupNorm with BatchNorm and turn off Poisson subsampling' },
                    { id: 'c', label: 'Increase clipping bound C to 100 and set sigma = 0.01' },
                    { id: 'd', label: 'Clip only the averaged mini-batch gradient once per step instead of per-sample gradients' },
                  ]}
                  correctId="a"
                  explanation="Ghost Clipping avoids materializing B*P gradient tensors (eliminating OOM), DP-LoRA shrinks the noisy subspace P, and accumulating clipped gradients into a larger virtual batch B reduces the per-sample noise std (sigma*C/B) while preserving strong privacy accounting."
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why Option D in the check question is a classic catastrophic bug: clipping the <em>averaged</em> mini-batch gradient does not bound an individual sample&apos;s sensitivity unless you clip <em>before</em> summing! And Option C destroys privacy by shrinking <MathFormula tex="\sigma" /> to 0.01.
              </p>
              <p>
                On modern utility–privacy Pareto curves (De et al. 2022; Li et al. 2022; Yu et al. 2022), public pretraining + <strong>DP-LoRA</strong> + <strong>Ghost Clipping</strong> + large virtual batches routinely achieves within 1–3% of non-private fine-tuning accuracy at <MathFormula tex="\varepsilon \in [1, 4]" />.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
