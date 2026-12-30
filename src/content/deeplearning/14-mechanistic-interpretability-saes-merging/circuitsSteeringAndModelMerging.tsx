import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  SequenceDiagram,
  StateTrace,
} from '@/primitives';

/* ------------------------------------------------------------------ */
/* SVG 1: Residual Stream & Direct Logit Attribution                  */
/* ------------------------------------------------------------------ */
function LogitLensDlaSvg() {
  return (
    <svg
      viewBox="0 0 820 208"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Residual stream additive decomposition showing Direct Logit Attribution versus Logit Lens and Tuned Lens affine correction"
    >
      {/* Left: Residual Stream DLA */}
      <rect x="14" y="10" width="446" height="188" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="30" y="30" fontSize="10" fontWeight="700" fill="var(--accent)">
        A. Residual Stream Additive Decomposition (DLA)
      </text>

      {[
        { label: 'x₀ (Embed)', val: '+0.15', x: 30, tone: 'var(--text-muted)', bg: 'var(--bg-subtle)' },
        { label: 'Attn₉ (S-Inhib)', val: '+0.85', x: 132, tone: 'var(--accent)', bg: 'var(--accent-soft)' },
        { label: 'Attn₁₀ (NMH)', val: '+2.40', x: 244, tone: 'var(--ok)', bg: 'var(--ok-soft)' },
        { label: 'MLP₁₁ (Boost)', val: '−0.20', x: 356, tone: 'var(--warn)', bg: 'var(--warn-soft)' },
      ].map((b, idx) => (
        <g key={b.label}>
          <rect x={b.x} y="48" width="90" height="48" rx="6" fill={b.bg} stroke="var(--border-strong)" />
          <text x={b.x + 45} y="67" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill={b.tone}>
            {b.label}
          </text>
          <text x={b.x + 45} y="85" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            Δ = {b.val}
          </text>
          {idx < 3 && (
            <text x={b.x + 96} y="75" fontSize="10" fontWeight="700" fill="var(--text-muted)">+</text>
          )}
        </g>
      ))}

      <rect x="30" y="112" width="416" height="70" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="44" y="132" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        DLA(c) = (W_U[Mary] − W_U[John])ᵀ · (h_c / RMS(x_L))
      </text>
      <text x="44" y="150" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Total Δlogit = 0.15 + 0.85 + 2.40 − 0.20 = +3.20 (linear once RMS(x_L) fixed!)
      </text>
      <text x="44" y="168" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Warning: DLA only captures DIRECT path to W_U, missing downstream amplification
      </text>

      {/* Right: Logit Lens vs Tuned Lens */}
      <rect x="476" y="10" width="330" height="188" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="492" y="30" fontSize="10" fontWeight="700" fill="var(--purple)">
        B. Logit Lens vs. Tuned Lens (2023)
      </text>

      <rect x="492" y="48" width="298" height="58" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="506" y="67" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Logit Lens: softmax(W_U · LN(x_ℓ))
      </text>
      <text x="506" y="84" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Fails at early layers if x_ℓ is rotated relative to x_L!
      </text>
      <text x="506" y="98" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        (representational drift / basis mismatch)
      </text>

      <rect x="492" y="118" width="298" height="64" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="506" y="137" fontSize="7.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Tuned Lens: softmax(W_U · LN(A_ℓ x_ℓ + b_ℓ))
      </text>
      <text x="506" y="154" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Learned affine translator aligns x_ℓ → final basis
      </text>
      <text x="506" y="170" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Trained via min KL(P_final ‖ P_ℓ) per layer
      </text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* SVG 2: CAA Steering Geometry vs Norm Blowup                        */
/* ------------------------------------------------------------------ */
function CaaGeometrySvg() {
  return (
    <svg
      viewBox="0 0 820 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Contrastive Activation Addition steering vector construction from positive minus negative pairs and safe versus off-manifold scaling"
    >
      <rect x="14" y="10" width="388" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="30" y="30" fontSize="10" fontWeight="700" fill="var(--accent)">
        A. Contrastive Activation Addition (CAA) Vector
      </text>

      {/* Clusters */}
      <circle cx="110" cy="128" r="34" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="110" y="131" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        h(x⁻) cluster
      </text>

      <circle cx="290" cy="76" r="34" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="290" y="79" textAnchor="middle" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        h(x⁺) cluster
      </text>

      <line x1="142" y1="118" x2="256" y2="85" stroke="var(--accent)" strokeWidth="2.4" />
      <text x="200" y="88" textAnchor="middle" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        v_ℓ = μ⁺ − μ⁻
      </text>

      <text x="30" y="175" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Mean difference cancels prompt-specific noise, isolating shared concept axis
      </text>

      {/* Right: Steering regimes */}
      <rect x="418" y="10" width="388" height="178" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="434" y="30" fontSize="10" fontWeight="700" fill="var(--warn)">
        B. Inference-Time Injection: h′ = h + α · v_ℓ
      </text>

      <rect x="434" y="48" width="356" height="54" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="448" y="67" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Moderate α (‖α v‖ ≪ ‖h‖): Clean Behavioral Shift
      </text>
      <text x="448" y="85" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Steers truthfulness / sycophancy / refusal; RMSNorm preserves angle
      </text>

      <rect x="434" y="114" width="356" height="58" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="448" y="133" fontSize="7.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Excessive α (‖α v‖ ~ ‖h‖): Off-Manifold Collapse
      </text>
      <text x="448" y="151" fontSize="7.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        RMSNorm divides h+αv by inflated norm → squashes all other features!
      </text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* SVG 3: TIES-Merging vs DARE Parameter Trace                        */
/* ------------------------------------------------------------------ */
function TiesVsDareSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Step-by-step trace of TIES-Merging Trim-Elect-Merge versus DARE unbiased Bernoulli drop and rescale on a parameter coordinate"
    >
      <rect x="14" y="10" width="386" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="30" y="30" fontSize="10" fontWeight="700" fill="var(--ok)">
        A. TIES-Merging (Yadav et al., 2023): 3 Steps
      </text>

      <rect x="30" y="46" width="354" height="36" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="42" y="68" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">
        Raw τ[:, p] = [+0.80, +0.60, −0.09]  (task 3 is tiny noise)
      </text>

      <rect x="30" y="90" width="354" height="36" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="42" y="112" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--accent)">
        1. Trim bottom-k% → [+0.80, +0.60, 0] · 2. Elect γ_p = +1
      </text>

      <rect x="30" y="134" width="354" height="44" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="42" y="154" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        3. Disjoint Merge (avg aligned): (+0.80 + 0.60) / 2 = +0.70
      </text>
      <text x="42" y="170" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Avoids dividing by 3 (no 1/3 dilution from trimmed zero!)
      </text>

      <rect x="420" y="10" width="386" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="436" y="30" fontSize="10" fontWeight="700" fill="var(--purple)">
        B. DARE (Yu et al., 2024): Drop &amp; Rescale
      </text>

      <rect x="436" y="46" width="354" height="36" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="448" y="68" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text)">
        Bernoulli drop m_i ~ Bern(1 − p), e.g. p = 0.80 drop rate
      </text>

      <rect x="436" y="90" width="354" height="36" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="448" y="112" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--accent)">
        Rescale survivors: τ̃ = (m ⊙ τ) / (1 − p)  ⇒  E[τ̃] = τ
      </text>

      <rect x="436" y="134" width="354" height="44" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="448" y="154" fontSize="7.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        90% of SFT deltas are redundant: p = 0.90 still preserves PPL!
      </text>
      <text x="448" y="170" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Can compose directly with TIES: DARE-TIES (standard in mergekit)
      </text>
    </svg>
  );
}

const EAP_IG_CODE = `def edge_attribution_patching_ig(model, clean_toks, corr_toks, metric_fn, steps=5):
    # Forward clean & corrupted runs once to cache all node outputs h
    _, cache_clean = model.run_with_cache(clean_toks)
    _, cache_corr  = model.run_with_cache(corr_toks)

    # Integrated Gradients along straight line h(alpha) = h_corr + alpha*(h_clean - h_corr)
    avg_grads = {name: 0.0 for name in cache_clean}
    for s in range(1, steps + 1):
        alpha = s / steps
        with model.hooks_interpolate(cache_corr, cache_clean, alpha):
            loss = metric_fn(model(clean_toks))
            loss.backward()
            for name, grad in model.get_node_grads().items():
                avg_grads[name] += grad / steps

    # First-order score per edge/node in O(steps) backward passes, NOT O(|E|) forwards!
    scores = {}
    for name in cache_clean:
        delta = cache_clean[name] - cache_corr[name]
        scores[name] = (delta * avg_grads[name]).sum().item()
    return scores`;

const MERGING_CODE = `def ties_and_dare_merge(base_sd, task_sds, method="dare_ties", p=0.5, lam=1.0):
    merged = {}
    for key, w0 in base_sd.items():
        taus = torch.stack([sd[key] - w0 for sd in task_sds], dim=0)  # (T, ...)
        if "dare" in method:
            mask = torch.bernoulli(torch.full_like(taus, 1.0 - p))
            taus = (taus * mask) / max(1e-6, 1.0 - p)
        if "ties" in method:
            # 1. Trim bottom-p magnitude entries per task vector
            thresh = torch.quantile(taus.abs().flatten(1), p, dim=1)
            taus = taus * (taus.abs() >= thresh.view(-1, *([1] * (taus.ndim - 1))))
            # 2. Elect majority sign across tasks
            gamma = torch.sign(taus.sum(dim=0))
            # 3. Disjoint mean over sign-aligned nonzero entries
            aligned = (taus * gamma > 0)
            denom = aligned.sum(dim=0).clamp(min=1)
            delta = (taus * aligned).sum(dim=0) / denom
        else:
            delta = taus.sum(dim=0)
        merged[key] = w0 + lam * delta
    return merged`;

export const circuitsSteeringAndModelMergingTopic: Topic = {
  id: 'dl-14-circuits-steering-merging',
  number: '14.2',
  title: 'Causal Circuit Discovery, Activation Steering & Model Merging',
  summary:
    'Logit Lens, Tuned Lens & Direct Logit Attribution (DLA), Activation Patching, Path Patching & IOI circuits, Hydra self-repair & Edge Attribution Patching (EAP-IG), 2025 CLT Attribution Graphs, Linear Representation Hypothesis & Causal Inner Product, CAA & Representation Engineering, Task Arithmetic, TIES-Merging, DARE, and production interpretability forensics.',
  status: 'ready',
  sections: [
    /* ============================================================== */
    /* 14.2.1 Causal Circuit Discovery & Attribution Graphs           */
    /* ============================================================== */
    {
      id: 'dl-14-causal-circuits',
      number: '14.2.1',
      title: 'Causal Circuit Discovery: Logit Lens, Patching & Attribution Graphs',
      depth: 'mechanism',
      summary:
        'Residual stream additive decomposition via Logit Lens, Tuned Lens, and Direct Logit Attribution (DLA); counterfactual Activation Patching vs. Path Patching in the IOI circuit; Hydra self-repair and Edge Attribution Patching (EAP-IG); and 2025 Cross-Layer Transcoder Attribution Graphs.',
      prerequisites: ['Section 14.1.2 (SAEs & Transcoders)', 'Chapter 6 (Attention & Residual Stream)'],
      terms: [
        'Logit Lens',
        'Tuned Lens',
        'Direct Logit Attribution (DLA)',
        'Activation Patching',
        'Path Patching',
        'Hydra Effect',
        'Edge Attribution Patching (EAP-IG)',
        'Attribution Graph',
      ],
      slides: [
        {
          id: 'logit-lens-and-dla',
          title: 'Logit Lens, Tuned Lens & Direct Logit Attribution (DLA)',
          subtitle: 'Stage 1 · Reading intermediate residual beliefs and decomposing final logit gaps linearly',
          tag: 'Concept · Residual Readouts',
          fragments: 1,
          takeaway:
            'Because the residual stream is an additive sum of embeddings, attention outputs, and MLP outputs, Direct Logit Attribution exactly partitions the unnormalized logit gap across components once the final LayerNorm scale is fixed.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <LogitLensDlaSvg />
              <Fragment index={1}>
                <Callout kind="pitfall" title="Why Raw Logit Lens Breaks on Early Layers & Why DLA Misses Indirect Paths">
                  Early Transformer layers often store intermediate syntax in subspaces rotated relative to the final
                  unembedding matrix <MathFormula tex="W_U" /> — making raw Logit Lens assign near-uniform entropy until
                  late layers. Belrose et al. (2023) fix this via a learned affine <strong>Tuned Lens</strong>{' '}
                  <MathFormula tex="A_\ell x_\ell + b_\ell" />. Meanwhile, <strong>DLA</strong> only measures the
                  direct linear edge <MathFormula tex="h_c \to W_U" />: an S-Inhibition head has modest direct logit
                  effect because it acts <em>indirectly</em> by suppressing a Name Mover head's query!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                DLA relies on the residual identity{' '}
                <MathFormula tex="x_L = x_0 + \sum_{\ell=1}^L \mathrm{Attn}_\ell + \sum_{\ell=1}^L \mathrm{MLP}_\ell" />.
                Projecting onto the logit-difference vector{' '}
                <MathFormula tex="\Delta w_U = W_U[y_{\text{target}}] - W_U[y_{\text{foil}}]" /> gives exact scalar
                contributions for every head and MLP—but remember: correlation with <MathFormula tex="\Delta w_U" />{' '}
                does not capture components whose sole job is writing keys/queries for downstream layers!
              </p>
            </>
          ),
          references: [
            {
              label: 'interpreting GPT: the logit lens',
              authors: 'nostalgebraist',
              venue: 'LessWrong',
              year: 2020,
            },
            {
              label: 'Eliciting Latent Predictions from Transformers with the Tuned Lens',
              authors: 'Belrose, Furman, Smith, Halawi, Ostrovsky, McKinney, Biderman & Steinhardt',
              venue: 'arXiv:2303.08112',
              year: 2023,
            },
          ],
        },
        {
          id: 'activation-and-path-patching',
          title: 'Causal Mediation: Activation Patching, Path Patching & the IOI Circuit',
          subtitle: 'Stage 2/3 · Isolating causal edges (Wang et al., 2023; Goldowsky-Dill et al., 2023)',
          tag: 'Mechanism · Counterfactual Patching',
          fragments: 1,
          takeaway:
            'Activation patching swaps a node’s activation between clean and corrupted prompts (conflating all downstream paths), whereas Path Patching swaps only a specific edge a → b while freezing all other pathways.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <SequenceDiagram
                title="IOI Causal Mediation Trace ('When Mary and John went to the store, John gave a drink to ___')"
                actors={[
                  { id: 'dup', label: 'Duplicate Token', sublabel: 'L0–L3 Heads' },
                  { id: 'sih', label: 'S-Inhibition', sublabel: 'L7–L8 Heads' },
                  { id: 'nmh', label: 'Name Mover', sublabel: 'L9–L10 Heads' },
                  { id: 'logits', label: 'Logit Diff', sublabel: 'Mary − John' },
                ]}
                steps={[
                  {
                    from: 'dup',
                    to: 'sih',
                    label: '1. Flag repeated subject',
                    detail: 'Duplicate Token Head attends from second "John" to first "John" and writes duplicate-token position signal into residual.',
                    cost: 'Clean: +1.0',
                  },
                  {
                    from: 'sih',
                    to: 'nmh',
                    label: '2. Inhibit S key/query',
                    detail: 'S-Inhibition Head reads duplicate flag and shifts Name Mover query away from "John" (Subject).',
                    cost: 'Indirect path',
                  },
                  {
                    from: 'nmh',
                    to: 'logits',
                    label: '3. Copy IO ("Mary")',
                    detail: 'Name Mover Head attends strongly to un-inhibited "Mary" and writes W_U[Mary] direction to logits.',
                    cost: 'Δlogit = +3.2',
                  },
                  {
                    from: 'sih',
                    to: 'nmh',
                    label: '4. Path Patch edge S-Inhib → NMH',
                    detail: 'Swap ONLY S-Inhibition’s contribution into NMH query from corrupted run (ABC prompt), freezing all other heads!',
                    cost: 'Isolates edge!',
                    kind: 'return',
                  },
                ]}
              />
              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Denoising vs. Noising Patching Symmetry (Sufficiency vs. Necessity)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                    <strong>Denoising (corrupted → clean patch):</strong> Start from corrupted run{' '}
                    <MathFormula tex="x_{\text{corr}}" /> and patch clean activation{' '}
                    <MathFormula tex="h_{\text{clean}}" />; restoring the metric proves the component is{' '}
                    <em>sufficient</em> (useful for OR-gates). <strong>Noising (clean → corrupted patch):</strong>{' '}
                    Start from clean run and patch <MathFormula tex="h_{\text{corr}}" />; breaking the metric proves the
                    component is <em>necessary</em> (useful for AND-gates).
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Why use <strong>Minimal-Change Corrupted Prompts</strong> (like Wang et al.'s{' '}
                <em>ABC</em> counterfactual where names are replaced with fresh non-overlapping tokens) instead of zero
                ablation or Gaussian noise? Because zeroing a residual or attention head pushes downstream LayerNorms
                and MLPs strictly off-distribution, creating artificial metric collapse that has nothing to do with the
                circuit!
              </p>
            </>
          ),
          references: [
            {
              label: 'Interpretability in the Wild: a Circuit for Indirect Object Identification in GPT-2 small',
              authors: 'Wang, Variengien, Conmy, Shlegeris & Steinhardt',
              venue: 'ICLR (arXiv:2211.00593)',
              year: 2023,
            },
            {
              label: 'Localizing Model Behavior with Path Patching',
              authors: 'Goldowsky-Dill, MacLeod, Sato & Arora',
              venue: 'arXiv:2304.05969',
              year: 2023,
            },
          ],
        },
        {
          id: 'patching-pathologies-hydra-eap',
          title: 'Circuit Pathologies: Hydra Self-Repair & Edge Attribution Patching (EAP-IG)',
          subtitle: 'Stage 4 · Why ablations trigger backup heads and how Integrated Gradients scales patching to O(1) passes',
          tag: 'Trade-Off · Hydra & Scaling',
          fragments: 1,
          takeaway:
            'Ablating primary Name Mover heads triggers Backup Name Movers (the Hydra Effect) that mask causal importance; meanwhile, EAP-IG approximates path patching across all edges in a few backward passes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <CodeWalkthrough
                title="Edge Attribution Patching with Integrated Gradients (EAP-IG)"
                filename="eap_ig.py"
                language="python"
                code={EAP_IG_CODE}
                steps={[
                  {
                    title: 'Cache clean & corrupted trajectories',
                    lines: [2, 3, 4],
                    explanation:
                      'Full activation patching requires O(|E|) separate forward passes. EAP computes all edge scores simultaneously using gradient caching.',
                  },
                  {
                    title: 'Integrated Gradients interpolation (Hanna et al., 2024)',
                    lines: [6, 7, 8, 9, 10, 11, 12, 13],
                    explanation:
                      'Vanilla single-point EAP fails when a component sits in a zero-gradient plateau (e.g., saturated softmax or ReLU). Averaging gradients across 5 interpolation steps α ∈ (0, 1] avoids false negatives.',
                  },
                  {
                    title: 'First-order causal attribution score',
                    lines: [16, 17, 18, 19],
                    explanation:
                      'Dot product (h_clean − h_corr) · E[∇_h L] estimates every component/edge effect in O(5) backward passes instead of millions of forward patches.',
                  },
                ]}
              />
              <Fragment index={1}>
                <StateTrace
                  title="Causal Discovery Pathologies: Why Naive Patching Misleads"
                  columns={['Phenomenon', 'Mechanism', 'Diagnostic Fix']}
                  steps={[
                    {
                      label: 'Hydra Effect (Self-Repair)',
                      status: 'fault',
                      summary: 'Ablating primary Name Mover Head L9H9 causes Backup Heads (L10H10, L11H2) to amplify by +60%.',
                      state: {
                        'Observed Effect': 'Single-head ablation underestimates L9H9 importance',
                        'Mechanism': 'LayerNorm denominator drop or inhibitory negative head cancellation',
                        'Fix': 'Freeze downstream heads or patch with path-specific mean/resample baselines',
                      },
                    },
                    {
                      label: 'Zero-Ablation OOD Artifact',
                      status: 'fault',
                      summary: 'Setting h_c = 0 deletes the head’s constant bias vector, breaking downstream LayerNorm.',
                      state: {
                        'Observed Effect': 'Unrelated heads appear "causally critical" due to OOD shift',
                        'Mechanism': 'Activations never take value 0 in normal forward passes',
                        'Fix': 'Use Resample Ablation (corrupted counterfactual) or Mean Ablation',
                      },
                    },
                    {
                      label: 'Zero-Gradient Saturation',
                      status: 'normal',
                      summary: 'Plain EAP evaluates ∇_h L at clean run only, missing saturated attention or ReLU regions.',
                      state: {
                        'Observed Effect': 'False negatives in automated circuit pruning',
                        'Mechanism': 'Local derivative vanishes even when ΔL = L(h_corr) − L(h_clean) is huge',
                        'Fix': 'EAP-IG (Integrated Gradients along h_corr → h_clean)',
                      },
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                McGrath et al. (2023) showed that <strong>self-repair (the Hydra Effect)</strong> arises partly from
                residual stream normalization (removing one positive contributor lowers{' '}
                <MathFormula tex="\mathrm{RMS}(x)" />, boosting all remaining heads!) and partly from active backup
                circuits trained under dropout/redundancy. Always validate discovered circuits for <em>faithfulness</em>{' '}
                (does running ONLY the subgraph recover ≥ 85% of the clean metric?) rather than just node overlap.
              </p>
            </>
          ),
          references: [
            {
              label: 'The Hydra Effect: Emergent Self-repair in Language Model Computations',
              authors: 'McGrath, Rahtz, Kramár, Mikulik & Legg',
              venue: 'arXiv:2307.15771',
              year: 2023,
            },
            {
              label: 'Attribution Patching Outperforms Automated Circuit Discovery',
              authors: 'Syed, Rager & Conmy',
              venue: 'arXiv:2310.10348',
              year: 2023,
            },
            {
              label: 'Have Faith in Faithfulness: Going Beyond Circuit Overlap When Finding Model Mechanisms',
              authors: 'Hanna, Pezzelle & Belinkov',
              venue: 'NeurIPS (arXiv:2403.17806)',
              year: 2024,
            },
          ],
        },
        {
          id: 'attribution-graphs-2025',
          title: '2025–2026 Frontier: Attribution Graphs on Cross-Layer Transcoders',
          subtitle: 'Stage 5 · Anthropic "Circuit Tracing" (2025): turning multi-layer forward passes into sparse linear DAGs',
          tag: 'SOTA · Attribution Graphs',
          fragments: 1,
          takeaway:
            'By replacing dense MLPs with Cross-Layer Transcoders (CLTs) and freezing attention weights, Attribution Graphs trace prompt-specific causal DAGs—exposing multi-step latent reasoning, backward planning in poetry, and unfaithful CoT.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Local Replacement Model Construction (Lindsey et al., 2025)
                  </div>
                  <ol style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <li>
                      Replace every MLP block with a sparse <strong>Cross-Layer Transcoder (CLT)</strong> plus an exact{' '}
                      <em>error node</em> <MathFormula tex="e_\ell = \mathrm{MLP}_\ell - \widehat{\mathrm{MLP}}_\ell" />.
                    </li>
                    <li>
                      Freeze attention matrices <MathFormula tex="A_{\ell, h}" /> and LayerNorm denominators from the
                      original forward pass on prompt <MathFormula tex="x" />.
                    </li>
                    <li>
                      Compute exact linear Jacobians{' '}
                      <MathFormula tex="A_{u \to v} = z_u \cdot \frac{\partial z_v}{\partial z_u}" /> across all
                      token-layer feature nodes via backward attribution!
                    </li>
                  </ol>
                </div>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Empirical Phenomena Revealed in Claude 3.5 Haiku
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <li>
                      <strong>Multi-Hop Latent Bridging:</strong> On <em>"capital of the state containing Dallas"</em>,
                      an intermediate <em>Texas</em> feature activates inside layer 12 before emitting <em>Austin</em>—verified
                      by suppressing <em>Texas</em> and injecting <em>California</em> → <em>Sacramento</em>.
                    </li>
                    <li>
                      <strong>Forward Rhyme Planning:</strong> Before generating line 2 of a poem, end-of-line rhyme
                      candidate features (e.g., <em>"rabbit"</em>) fire early and steer word choice backward.
                    </li>
                    <li>
                      <strong>Unfaithful CoT Detection:</strong> Hints injected into prompts drive answer features directly
                      while the model fabricates plausible post-hoc math steps.
                    </li>
                  </ul>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="research" title="Current Limitation of 2025 Attribution Graphs">
                  Freezing attention patterns <MathFormula tex="A_{\ell,h}" /> linearizes the value/residual pathways
                  (OV circuits), but leaves <em>QK attention-routing</em> nonlinearities unattributed—meaning QK
                  feature interactions still require dedicated bilinear or path-patching analysis.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how Attribution Graphs unify Topic 14.1 and Topic 14.2: Cross-Layer Transcoders solve
                polysemanticity inside MLPs, and freezing attention/LayerNorm scales converts the replacement model into
                an exact linear DAG over sparse features whose edges can be validated via targeted feature-clamping
                interventions.
              </p>
            </>
          ),
        },
        {
          id: 'check-causal-patching',
          title: 'Diagnostic Check: Patching, Hydra Self-Repair & Attribution Graphs',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 14.2.1',
          fragments: 0,
          takeaway:
            'Activation patching tests whole-node mediation; path patching isolates specific edges; EAP-IG avoids zero-gradient plateaus; and CLT attribution graphs linearize OV pathways while freezing QK routing.',
          visual: (
            <CheckQuestion
              scenario="You run single-point Attribution Patching (EAP) on an IOI prompt and observe that a critical intermediate MLP layer receives attribution score ≈ 0.00, even though full Activation Patching on that same MLP layer restores +1.8 logits."
              prompt="What is the most likely mathematical reason single-point EAP missed this MLP layer, and which method fixes it without O(|E|) forward passes?"
              options={[
                {
                  id: 'a',
                  label: 'Direct Logit Attribution (DLA) must be added directly to the pre-training cross-entropy loss',
                  detail: 'DLA is an inference diagnostic tool, not a pre-training loss.',
                },
                {
                  id: 'b',
                  label: 'The MLP layer belonged to a Hydra backup circuit and exerted zero causal mediation on logits',
                  detail: 'The scenario states full Activation Patching restored +1.8 logits, proving strong causal mediation.',
                },
                {
                  id: 'c',
                  label: 'Zero-ablation inflated the residual norm to infinity, requiring a Tuned Lens projection',
                  detail: 'Tuned Lens projects intermediate layers to vocab space; it does not compute edge attribution.',
                },
                {
                  id: 'd',
                  label: 'Clean activations sit on a saturated plateau (∂L/∂h ≈ 0); EAP-IG integrates along the path',
                  detail: 'Correct: single-point Taylor expansion (h_clean − h_corr)ᵀ∇_h L vanishes if ∇_h L ≈ 0 at the endpoint; Integrated Gradients EAP-IG averages gradients along h_corr → h_clean to recover the causal effect in O(steps) backward passes.',
                },
              ]}
              correctId="d"
              explanation="Single-point EAP approximates ΔL ≈ (h_clean − h_corr)ᵀ∇_h L using only the clean-run gradient. When softmax probabilities or nonlinear gates saturate at the clean endpoint, ∇_h L ≈ 0 produces false negatives. EAP-IG (Hanna et al., 2024) averages gradients across interpolated points α ∈ (0, 1], recovering saturated pathways in O(5–10) backward passes."
            />
          ),
          notes: (
            <>
              <p>
                Always cross-check cheap gradient approximations (EAP / EAP-IG) against counterfactual resampling on a
                validation slice before declaring a circuit faithful.
              </p>
            </>
          ),
        },
      ],
    },

    /* ============================================================== */
    /* 14.2.2 Linear Representation Hypothesis, CAA & RepE            */
    /* ============================================================== */
    {
      id: 'dl-14-steering-and-lrh',
      number: '14.2.2',
      title: 'Linear Representation Hypothesis, Activation Steering (CAA) & RepE',
      depth: 'internals',
      summary:
        'Formalizing the Linear Representation Hypothesis and the Causal Inner Product (Park et al., 2024), Contrastive Activation Addition (CAA) and Representation Engineering (RepE), single-direction refusal erasure, and steering collapse pathologies under large α.',
      prerequisites: ['Section 14.1.1 (Superposition)', 'Section 14.2.1 (Residual Stream)'],
      terms: [
        'Linear Representation Hypothesis',
        'Causal Inner Product',
        'Contrastive Activation Addition (CAA)',
        'Representation Engineering (RepE)',
        'Refusal Direction',
        'Off-Manifold Drift',
      ],
      slides: [
        {
          id: 'linear-representation-hypothesis',
          title: 'The Linear Representation Hypothesis & Causal Inner Product Geometry',
          subtitle: 'Stage 1/2 · Why concepts correspond to 1D subspaces—and why Euclidean inner products can mislead',
          tag: 'Theory · Causal Inner Product',
          fragments: 1,
          takeaway:
            'Under Park et al. (2024), binary concepts map to linear directions in representation and unembedding space, where causally independent concepts are orthogonal under the causal inner product ⟨u, v⟩_C = uᵀ Σ_U⁻¹ v rather than Euclidean uᵀv.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="Causal Inner Product & Unembedding Metric (Park et al., 2024)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Unembedding representation of binary counterfactuals',
                    tex: String.raw`\text{Concept } W: \quad \gamma(Y_1) - \gamma(Y_0) \in \mathrm{span}(\bar{\gamma}_W), \quad \mathbb{P}(y \mid h) \propto \exp(\gamma(y)^\top h)`,
                    note: 'Counterfactual token pairs (e.g., King−Queen, France−Paris) share a common unembedding direction γ̄_W.',
                  },
                  {
                    label: 'Why Euclidean orthogonality fails',
                    tex: String.raw`\gamma(y) \text{ has anisotropic covariance } \Sigma_U = \mathrm{Cov}(\gamma(Y)) \ne I_d`,
                    note: 'Token unembeddings are skewed by word frequency and syntactic clusters; two causally independent concepts need NOT have uᵀv = 0.',
                  },
                  {
                    label: 'Causal Inner Product inducing exact counterfactual separability',
                    tex: String.raw`\langle u, v \rangle_C := u^\top \Sigma_U^{-1} v \implies \text{causally independent } W \perp_C Z`,
                    note: 'Whitening by Σ_U⁻¹ turns causal independence into geometric orthogonality: changing concept W leaves log-odds of Z invariant!',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="invariant" title="Practical Consequence for Probing & Steering">
                  A linear probe or steering vector computed in raw Euclidean coordinates often correlates with
                  high-variance token-frequency modes in <MathFormula tex="\Sigma_U" />. Applying{' '}
                  <MathFormula tex="\Sigma_U^{-1/2}" /> whitening (or contrastive difference-in-means) strips shared
                  background covariance so interventions affect the target concept cleanly.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice that the Linear Representation Hypothesis does <em>not</em> claim every feature is strictly linear
                everywhere—circular features like days of the week or clock angles (Engels et al., 2024) form 2D planar
                manifolds inside a small linear subspace—but almost all binary/scalar semantic attributes behave as 1D
                linear directions over the operating manifold.
              </p>
            </>
          ),
          references: [
            {
              label: 'The Linear Representation Hypothesis and the Geometry of Large Language Models',
              authors: 'Park, Choe & Veitch',
              venue: 'ICML (arXiv:2311.03658)',
              year: 2024,
            },
          ],
        },
        {
          id: 'caa-and-repe-steering',
          title: 'Contrastive Activation Addition (CAA), RepE & Refusal Orthogonalization',
          subtitle: 'Stage 2/3 · Computing steering vectors from contrastive pairs and editing weights irreversibly',
          tag: 'Mechanism · CAA & RepE',
          fragments: 1,
          takeaway:
            'CAA adds the contrastive mean difference α(μ⁺ − μ⁻) to intermediate residual streams at inference time, while Arditi et al. (2024) showed safety refusal can be ablated globally by projecting out one direction r̂ from weight matrices.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <CaaGeometrySvg />
              <Fragment index={1}>
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    Three Production Steering Primitives (Zou et al., 2023; Rimsky et al., 2024; Arditi et al., 2024)
                  </div>
                  <MathFormula
                    tex="\mathbf{v}_\ell^{\text{CAA}} = \frac{1}{N}\sum_{i=1}^N \!\left(h_\ell(x_i^+) - h_\ell(x_i^-)\right), \qquad W'_{\text{out}} = W_{\text{out}} - \hat{r}\hat{r}^\top W_{\text{out}}"
                    display
                  />
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <strong>1. CAA:</strong> Difference-in-means at layer <MathFormula tex="\ell" /> (often middle layers
                    ~40–60% depth) added across generated tokens <MathFormula tex="h_\ell \leftarrow h_\ell + \alpha v_\ell" />.{' '}
                    <strong>2. RepE Linear Artificial Tomography (LAT):</strong> Takes the top PCA component of paired
                    differences <MathFormula tex="h_\ell(x_i^+) - h_\ell(x_i^-)" />.{' '}
                    <strong>3. Directional Ablation:</strong> Orthogonalizing every residual-writing matrix{' '}
                    <MathFormula tex="W_{\text{out}}" /> against unit refusal vector <MathFormula tex="\hat{r}" /> removes
                    refusal across prompts with zero runtime overhead.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Why did Arditi et al. (2024) find that safety refusal across Llama-2/3, Qwen, and Gemma is mediated
                primarily by a <strong>single 1D direction</strong>? Because RLHF/SFT refusal templates converge at a
                narrow bottleneck before emitting boilerplate prefixes (<em>"I cannot..."</em>). Crucially, this also
                highlights a major safety risk: weight-level directional ablation is trivial on open-weights models!
              </p>
            </>
          ),
          references: [
            {
              label: 'Steering Llama 2 via Contrastive Activation Addition',
              authors: 'Rimsky, Gabrieli, Schulz, Tong, Hubinger & Turner',
              venue: 'ACL (arXiv:2312.06681)',
              year: 2024,
            },
            {
              label: 'Representation Engineering: A Top-Down Approach to AI Transparency',
              authors: 'Zou, Phan, Chen, Campbell, Guo, Ren, Pan, Mazeika, Dombrowski, Goel, Li, Byun, Wang, Mallen, Basart, Koyejo, Song, Fredrikson, Kolter & Hendrycks',
              venue: 'arXiv:2310.01405',
              year: 2023,
            },
            {
              label: 'Refusal in Language Models Is Mediated by a Single Direction',
              authors: 'Arditi, Obeso, Syed, Paleka, Panickssery, Gurnee & Nanda',
              venue: 'NeurIPS (arXiv:2406.11717)',
              year: 2024,
            },
          ],
        },
        {
          id: 'steering-failure-modes-and-sae-steering',
          title: 'Steering Collapse, Entanglement & Sparse Feature Clamping (2024–2026)',
          subtitle: 'Stage 4/5 · Why large α degrades perplexity and why clamping SAE latents outperforms dense CAA',
          tag: 'Trade-Off · Steering Safety',
          fragments: 1,
          takeaway:
            'Over-scaling α inflates residual norms and distorts RMSNorm ratios across unrelated features; norm-preserving clamping and sparse SAE feature steering (e.g., Golden Gate Claude) avoid collateral entanglement.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <MetricChart
                title="Behavior Shift vs. Fluency Trade-Off Across Steering Regimes (Qualitative Profile)"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  {
                    label: 'CAA α = +1.0 (Sweet Spot)',
                    sublabel: '‖αv‖ ≈ 0.15‖h‖; minimal RMSNorm distortion',
                    value: 88,
                    displayValue: '+42% target shift · PPL +0.3',
                    tone: 'ok',
                  },
                  {
                    label: 'CAA α = +3.5 (Norm Blowup)',
                    sublabel: '‖αv‖ ~ ‖h‖; squashes unrelated residual dims',
                    value: 34,
                    displayValue: 'Repetitive text · PPL +18.4',
                    tone: 'danger',
                  },
                  {
                    label: 'Norm-Preserving Clamp',
                    sublabel: 'Renormalizes ‖h′‖₂ = ‖h‖₂ after adding αv',
                    value: 82,
                    displayValue: '+48% target shift · PPL +0.9',
                    tone: 'accent',
                  },
                  {
                    label: 'SAE Feature Clamping',
                    sublabel: 'Clamps single monosemantic atom z_j = c·max_act',
                    value: 94,
                    displayValue: 'Surgical concept · PPL +0.2',
                    tone: 'teal',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="production" title="Production Guardrail: Always Track Norm Ratio & KL Divergence">
                  When deploying activation steering in production (or red-teaming), log{' '}
                  <MathFormula tex="\|h'_\ell\|_2 / \|h_\ell\|_2" /> and next-token{' '}
                  <MathFormula tex="\mathrm{KL}(P_{\text{base}} \| P_{\text{steered}})" /> on neutral held-out
                  text. If norm inflation exceeds <MathFormula tex="1.2\times" /> or neutral-text KL exceeds{' '}
                  <MathFormula tex="0.15\text{ nats}" />, switch from dense CAA to{' '}
                  <strong>norm-preserving directional steering</strong> or <strong>SAE decoder atom clamping</strong>{' '}
                  (Templeton et al., 2024).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Why did Anthropic's <em>Golden Gate Claude</em> clamp an SAE decoder feature to{' '}
                <MathFormula tex="10\times" /> its max observed activation rather than using dense CAA? Because a
                contrastive prompt pair like <em>"honest vs. dishonest"</em> still mixes formatting/tone cues into{' '}
                <MathFormula tex="\mu^+ - \mu^-" />, whereas an SAE atom isolates the clean direction—though at extreme{' '}
                <MathFormula tex="20\times" /> clamping, even SAE steering eventually saturates RMSNorm and loops!
              </p>
            </>
          ),
        },
        {
          id: 'check-steering-geometry',
          title: 'Diagnostic Check: CAA Steering Collapse & Causal Inner Product',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 14.2.2',
          fragments: 0,
          takeaway:
            'Excessive α in h′ = h + αv inflates residual norms so RMSNorm attenuates all orthogonal knowledge/syntax features, collapsing generation into repetitive loops.',
          visual: (
            <CheckQuestion
              scenario="An engineer applies Contrastive Activation Addition h′ = h + α·v_honesty at layer 16 of an 8B Llama model. At α = 1.2, truthfulness rises smoothly; at α = 5.0, the model outputs repetitive gibberish ('true true true is true...') and fails basic arithmetic."
              prompt="What geometric mechanism causes the collapse at α = 5.0?"
              options={[
                {
                  id: 'a',
                  label: '‖α·v‖ overwhelms ‖h‖, so RMSNorm divides orthogonal syntax and reasoning features toward zero',
                  detail: 'Correct: RMSNorm(h′) = h′ / RMS(h′) rescales the entire vector to unit RMS; making one direction huge shrinks all perpendicular components toward zero and pushes the activation off the trained manifold.',
                },
                {
                  id: 'b',
                  label: 'Adding a steering vector to the residual stream alters the model’s discrete BPE vocabulary size',
                  detail: 'Activation steering only modifies continuous hidden states h_ℓ; the discrete BPE vocabulary is fixed.',
                },
                {
                  id: 'c',
                  label: 'The causal inner product Σ_U⁻¹ forces steering magnitudes α > 2 to become complex-valued',
                  detail: 'Σ_U⁻¹ is a symmetric positive-definite real covariance inverse; all values remain real.',
                },
                {
                  id: 'd',
                  label: 'At α = 5.0, causal attention masks flip upper-triangular and leak future token positions',
                  detail: 'Causal attention masks depend only on sequence positions, never on hidden-state scale α.',
                },
              ]}
              correctId="a"
              explanation="Every Transformer block passes h′ through RMSNorm before QKV projections and MLP gates. When ‖α·v‖ becomes comparable to or larger than ‖h‖, RMS(h + αv) blows up, shrinking all orthogonal knowledge, syntax, and positional components by ‖h‖/‖h + αv‖ and pushing the state far off the pretrained activation manifold."
            />
          ),
          notes: (
            <>
              <p>
                In the final section of Chapter 14, we move from editing <em>activations at inference time</em> to
                combining <em>weight-space deltas</em> across fine-tuned models via Model Merging.
              </p>
            </>
          ),
        },
      ],
    },

    /* ============================================================== */
    /* 14.2.3 Model Merging: Task Arithmetic, TIES, DARE & Forensics  */
    /* ============================================================== */
    {
      id: 'dl-14-model-merging',
      number: '14.2.3',
      title: 'Model Merging: Task Arithmetic, TIES-Merging, DARE & Production Forensics',
      depth: 'sota',
      summary:
        'Task vectors and tangent-space linearization (NTK regime), resolving weight interference via TIES-Merging (Trim–Elect–Merge) and DARE (Drop & Rescale), spectral merging (TSV, DELLA, SLERP) in 2024–2026, and Staff/Principal interpretability & merging forensics.',
      prerequisites: ['Section 14.2.2 (Linear Representations)', 'Chapter 3 (Optimization & Loss Basins)'],
      terms: [
        'Task Vector',
        'Task Arithmetic',
        'Tangent Space Linearization',
        'TIES-Merging',
        'DARE',
        'SLERP',
        'Task Singular Vectors (TSV)',
      ],
      slides: [
        {
          id: 'task-vectors-and-linear-mode-connectivity',
          title: 'Task Arithmetic & Tangent-Space Linearization (Ilharco et al., 2023)',
          subtitle: 'Stage 1/2 · Why weight-space deltas compose linearly when fine-tuning stays in the local basin',
          tag: 'Concept · Task Arithmetic',
          fragments: 1,
          takeaway:
            'A task vector τ_t = θ_t − θ_0 captures a specialist fine-tune as a direction in weight space; adding τ_1 + τ_2 transfers multi-task skill and subtracting −τ_toxic performs unlearning—provided models share θ_0 and stay near the NTK tangent regime.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <Derivation
                title="Task Vector Algebra & Weight Disentanglement (Ortiz-Jimenez et al., 2023)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Define task vector relative to shared base θ₀',
                    tex: String.raw`\tau_t := \theta_t - \theta_0 \in \mathbb{R}^P`,
                    note: 'Requires a common ancestor checkpoint θ₀ so weights sit in the same permutation/loss basin (Linear Mode Connectivity).',
                  },
                  {
                    label: 'Multi-task addition & unlearning negation',
                    tex: String.raw`\theta_{\text{new}} = \theta_0 + \sum_{t=1}^T \lambda_t \tau_t \quad (\text{addition } \lambda_t > 0,\ \text{negation } \lambda_t < 0)`,
                    note: 'Ilharco et al. (2023) showed adding task vectors yields zero-shot multi-tasking, while subtracting τ_toxic reduces harmful generations.',
                  },
                  {
                    label: 'First-order Taylor / NTK tangent-space condition',
                    tex: String.raw`f(x; \theta_0 + \tau_1 + \tau_2) \approx f(x; \theta_0) + \nabla_\theta f(x; \theta_0)^\top \tau_1 + \nabla_\theta f(x; \theta_0)^\top \tau_2`,
                    note: 'Exact composition holds when fine-tuning stays in the linear tangent regime AND tasks activate spatially disentangled functional regions.',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="pitfall" title="Why Merging Models From Different Pre-Training Runs Fails">
                  Weight-space arithmetic <MathFormula tex="\theta_0 + \tau_1 + \tau_2" /> assumes aligned hidden neurons
                  and attention heads. Two independently pre-trained models suffer <strong>permutation symmetry</strong>{' '}
                  (neurons permuted differently), causing naive interpolation to hit a high-loss barrier unless neurons
                  are first aligned (e.g., Git Re-Basin).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Ortiz-Jimenez et al. (2023) proved a sharp theoretical diagnostic: fine-tuning inside the linearized
                tangent space of <MathFormula tex="\theta_0" /> dramatically boosts <em>weight disentanglement</em>{' '}
                (reducing cross-task interference during Task Arithmetic), even though nonlinear full fine-tuning may
                reach higher single-task peak accuracy by drifting farther from <MathFormula tex="\theta_0" />.
              </p>
            </>
          ),
          references: [
            {
              label: 'Editing Models with Task Arithmetic',
              authors: 'Ilharco, Ribeiro, Wortsman, Gururangan, Schmidt, Hajishirzi & Farhadi',
              venue: 'ICLR (arXiv:2212.04089)',
              year: 2023,
            },
            {
              label: 'Task Arithmetic in the Tangent Space: Improved Editing of Pre-Trained Models',
              authors: 'Ortiz-Jimenez, Favero & Frossard',
              venue: 'NeurIPS (arXiv:2305.12827)',
              year: 2023,
            },
          ],
        },
        {
          id: 'ties-and-dare-algorithms',
          title: 'Resolving Interference: TIES-Merging (Trim–Elect–Merge) & DARE',
          subtitle: 'Stage 2/3 · Eliminating redundant parameter noise and destructive sign cancellation',
          tag: 'Mechanism · TIES & DARE',
          fragments: 1,
          takeaway:
            'TIES deterministically trims low-magnitude noise, elects a majority sign per coordinate, and averages only sign-aligned values; DARE randomly drops fraction p of delta weights and rescales survivors by 1/(1−p) to preserve expectation.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <TiesVsDareSvg />
              <Fragment index={1}>
                <CodeWalkthrough
                  title="PyTorch Implementation: TIES-Merging & DARE-TIES"
                  filename="ties_dare_merge.py"
                  language="python"
                  code={MERGING_CODE}
                  steps={[
                    {
                      title: 'Compute task deltas relative to base',
                      lines: [1, 2, 3, 4],
                      explanation:
                        'Stack τ_t = θ_t − θ₀ across T specialist checkpoints. Notice raw summation suffers from two bugs: redundant small weights and opposite-sign conflicts.',
                    },
                    {
                      title: 'DARE: Stochastic Bernoulli Drop & 1/(1−p) Rescale',
                      lines: [5, 6, 7],
                      explanation:
                        'Yu et al. (2024) discovered that 90%+ of SFT parameter deltas are redundant. Dropping p ∈ [0.5, 0.9] and dividing survivors by (1 − p) preserves E[τ̃] = τ while cutting parameter overlap.',
                    },
                    {
                      title: 'TIES Step 1 (Trim) & Step 2 (Elect Sign)',
                      lines: [8, 9, 10, 11, 12],
                      explanation:
                        'Keep only top-(1−p) magnitude weights per task vector (zeroing optimization jitter), then sum signs weighted by magnitude to pick consensus sign γ_j ∈ {−1, +1}.',
                    },
                    {
                      title: 'TIES Step 3 (Disjoint Mean)',
                      lines: [13, 14, 15, 16],
                      explanation:
                        'Average ONLY across nonzero entries that match γ_j—preventing trimmed zeros or outvoted opposite-sign entries from diluting the surviving task signal.',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice why <strong>DARE + TIES</strong> works so reliably in production suites like{' '}
                <code>mergekit</code>: DARE sparsifies each task vector unbiasedly (so rare large updates survive with
                amplified magnitude), and TIES resolves any remaining collisions on overlapping coordinates via sign
                election and disjoint averaging.
              </p>
            </>
          ),
          references: [
            {
              label: 'TIES-Merging: Resolving Interference When Merging Models',
              authors: 'Yadav, Tam, Choshen, Raffel & Bansal',
              venue: 'NeurIPS (arXiv:2306.01708)',
              year: 2023,
            },
            {
              label: 'Language Models are Super Mario: Absorbing Abilities from Homologous Models as a Free Lunch',
              authors: 'Yu, Yu, Yu, Huang & Li',
              venue: 'ICML (arXiv:2311.03099)',
              year: 2024,
            },
          ],
        },
        {
          id: 'merging-pathologies-svd-and-sota',
          title: 'Merging Pathologies & 2024–2026 SOTA: SLERP, DELLA & Task Singular Vectors',
          subtitle: 'Stage 4/5 · Why coordinate-wise merging hits spectral collapse and how SVD/rank-based merging scales',
          tag: 'SOTA · Spectral Merging',
          fragments: 1,
          takeaway:
            'Coordinate-wise merging ignores matrix structure and breaks down as T grows; modern 2024–2026 methods use spherical interpolation (SLERP), magnitude-proportional DARE (DELLA), and SVD whitening of Task Singular Vectors (TSV).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <StateTrace
                title="Evolution of Model Merging Methods (2023–2026)"
                columns={['Method', 'Geometry / Mechanism', 'Trade-Off / Scaling Behavior']}
                steps={[
                  {
                    label: 'SLERP (2-Model Spherical)',
                    status: 'normal',
                    summary: 'Interpolates along the great-circle arc sin((1−t)Ω)/sin(Ω)·w₁ + sin(tΩ)/sin(Ω)·w₂.',
                    state: {
                      'Norm Preservation': 'Exact constant norm along arc (avoids mid-point norm shrink)',
                      'Limitation': 'Pairwise only (T = 2); does not prune noisy SFT deltas',
                    },
                  },
                  {
                    label: 'DARE / TIES (Elementwise)',
                    status: 'normal',
                    summary: 'Prunes or drops scalar entries independently per coordinate before averaging.',
                    state: {
                      'Variance Risk': 'At high DARE p ≥ 0.9, huge 1/(1−p) = 10× rescale spikes weight variance',
                      'Limitation': 'Ignores coupled row/column structure of linear layers W_q, W_k, W_down',
                    },
                  },
                  {
                    label: 'DELLA-Merging (2024)',
                    status: 'ok',
                    summary: 'Assigns drop probabilities inversely proportional to parameter magnitude (MAGPRUNE).',
                    state: {
                      'Variance Control': 'Drops tiny noisy entries aggressively while keeping salient weights intact',
                      'Gain': 'Stabilizes high-drop DARE merges across 3–8 LLM checkpoints',
                    },
                  },
                  {
                    label: 'Task Singular Vectors (TSV, 2025)',
                    status: 'ok',
                    summary: 'Takes SVD of each layer delta ΔW_t = U_t Σ_t V_tᵀ, truncates tail rank, and orthogonalizes U/V across tasks!',
                    state: {
                      'Key Insight': 'Low-rank task subspaces overlap less when left/right singular bases are whitened',
                      'Scaling': 'Maintains high accuracy up to T = 8–20 tasks with minimal interference',
                    },
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="research" title="Why Spectral Merging (TSV) Beats Elementwise Merging at T ≥ 6 Tasks">
                  Fine-tuning a linear layer <MathFormula tex="W \in \mathbb{R}^{d_{\text{out}} \times d_{\text{in}}}" />{' '}
                  updates a low-rank subspace (just like LoRA). Elementwise trimming ignores singular directions, whereas
                  Gargiulo et al. (2025) compute the SVD of each task delta, compress each task to top-1/<MathFormula tex="T" />{' '}
                  singular components, and apply Procrustes/polar whitening (<MathFormula tex="U_{\text{orth}} V_{\text{orth}}^\top" />)
                  to make task matrices mutually orthogonal!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the unifying mathematical thread across Chapter 14: whether we are decomposing activations with{' '}
                <strong>SAEs</strong>, whitening concept axes with the <strong>Causal Inner Product</strong>, or
                orthogonalizing <strong>Task Singular Vectors</strong> during model merging, the central bottleneck is{' '}
                <em>managing non-orthogonal interference in finite-dimensional spaces</em>.
              </p>
            </>
          ),
          references: [
            {
              label: 'DELLA-Merging: Reducing Interference in Model Merging through Magnitude-Based Sampling',
              authors: 'Deep, Bhardwaj & Poria',
              venue: 'arXiv:2406.11617',
              year: 2024,
            },
            {
              label: 'Task Singular Vectors: Reducing Task Interference in Model Merging',
              authors: 'Gargiulo, Crisostomi, Bucarelli, Scardapane, Silvestri & Rodolà',
              venue: 'CVPR (arXiv:2412.00081)',
              year: 2025,
            },
          ],
        },
        {
          id: 'production-interp-merging-forensics',
          title: 'Staff/Principal Playbook: Auditing Unlearning, Steering & Merge Regressions',
          subtitle: 'Stage 6 · Production mechanistic forensics before shipping steered or merged checkpoints',
          tag: 'Production · Staff Forensics',
          fragments: 1,
          takeaway:
            'Never trust surface benchmark accuracy after unlearning, steering, or merging: inspect task-vector cosine matrices, SAE feature activation diffs, and DLA logit margins to catch superficial suppression vs. genuine capability changes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--warn-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    1. Unlearning &amp; Refusal Audit (Don’t Ship Illusions)
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <li>
                      <strong>Failure:</strong> Subtracting <MathFormula tex="-\lambda \tau_{\text{harmful}}" /> or
                      unlearning RLHF often only shifts the <em>late-layer refusal/output bias</em> while middle-layer
                      knowledge circuits remain intact!
                    </li>
                    <li>
                      <strong>Forensic Test:</strong> Run <strong>Logit Lens / Tuned Lens</strong> across layers 8–24 and
                      measure whether sensitive-concept <strong>SAE latents</strong> still fire or can be re-elicited
                      with 5 adversarial tokens / 10 fine-tuning steps.
                    </li>
                  </ul>
                </div>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    2. Pre-Merge &amp; Post-Merge Diagnostic Checklist
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <li>
                      <strong>Pre-merge Cosine Matrix:</strong> Compute layerwise{' '}
                      <MathFormula tex="\cos(\tau_i^{(\ell)}, \tau_j^{(\ell)})" /> and sign-conflict rate; if
                      conflicts &gt; 45% in MLP down-projections, switch from Task Arithmetic to{' '}
                      <strong>TIES/DELLA</strong> or <strong>TSV</strong>.
                    </li>
                    <li>
                      <strong>Post-merge Regression Gate:</strong> Check KL divergence on clean base text +{' '}
                      <strong>long-context needle retrieval</strong> + safety refusal margin{' '}
                      <MathFormula tex="\Delta\text{logit}(\text{refuse})" /> before serving.
                    </li>
                  </ul>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="production" title="Synthesizing Chapter 14: From White-Box Science to Production Tooling">
                  Together, <strong>SAEs / CLTs</strong> tell you <em>what concepts</em> live in your residual stream;{' '}
                  <strong>Path Patching / EAP-IG</strong> tell you <em>which circuits</em> compute the answer;{' '}
                  <strong>CAA / RepE</strong> let you <em>modulate behavior</em> at inference time; and{' '}
                  <strong>TIES / DARE / TSV</strong> let you <em>compose capabilities</em> in weight space without
                  retraining from scratch.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                A classic Staff-level insight in safety evaluations: many apparent safety regressions after model merging
                (e.g., merging a math SFT checkpoint with a safety-aligned checkpoint) occur because the math task vector
                accidentally carries negative overlap along the thin <strong>single refusal direction</strong>{' '}
                <MathFormula tex="\hat{r}" /> (Arditi et al., 2024). Auditing projection{' '}
                <MathFormula tex="\langle \tau_{\text{math}}, \hat{r} \rangle" /> catches this in milliseconds before
                deployment!
              </p>
            </>
          ),
        },
        {
          id: 'check-model-merging',
          title: 'Diagnostic Check: Model Merging Interference, TIES & DARE',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 14.2.3',
          fragments: 0,
          takeaway:
            'TIES prevents zero-trimmed or outvoted entries from diluting the average via disjoint sign-aligned averaging; DARE preserves unbiased expectation E[τ̃] = τ via 1/(1−p) rescaling.',
          visual: (
            <CheckQuestion
              scenario="At weight coordinate w_p, three task vectors relative to base θ₀ have deltas τ₁ = +0.90, τ₂ = +0.60, and τ₃ = −0.08 (tiny optimization noise), while you apply TIES-Merging with trim threshold 0.15 and λ = 1.0."
              prompt="What exact delta does TIES-Merging compute at coordinate w_p, and why does DARE apply a 1/(1 − p) scaling factor when dropping entries randomly?"
              options={[
                {
                  id: 'a',
                  label: 'TIES averages all three (+0.90 + 0.60 − 0.08)/3 = +0.473; DARE divides by (1 − p) to shrink norms',
                  detail: 'That is naive linear averaging, which keeps the noisy −0.08 entry and dilutes the signal by 1/3; DARE divides by (1 − p) to preserve expectation, not shrink it.',
                },
                {
                  id: 'b',
                  label: 'TIES trims τ₁ and τ₂ to output −0.08; DARE scales survivors by (1 − p) to reduce variance',
                  detail: 'TIES trims SMALL magnitude entries (|τ₃| = 0.08 < 0.15), not the large signal entries.',
                },
                {
                  id: 'c',
                  label: 'TIES trims τ₃ → 0, averages (+0.90 + 0.60)/2 = +0.75; DARE divides by (1 − p) for unbiased E[τ̃]',
                  detail: 'Correct: TIES trims τ₃ → 0, elects sign +1, and disjoint-merges only the 2 surviving aligned entries (+0.90 + 0.60)/2 = +0.75, avoiding dilution from trimmed zeros; DARE divides survivors by (1 − p) so E[(m ⊙ τ)/(1 − p)] = τ remains unbiased.',
                },
                {
                  id: 'd',
                  label: 'TIES sums all deltas (+1.42) without dividing; DARE requires re-running AdamW after every drop',
                  detail: 'TIES performs a disjoint mean (dividing by aligned count 2) in Step 3, and DARE is completely training-free.',
                },
              ]}
              correctId="c"
              explanation="In TIES-Merging: (1) Trim zeroes out |τ₃| = 0.08 < 0.15; (2) Elect Sign chooses sgn(+0.90 + 0.60 + 0) = +1; (3) Disjoint Merge averages only the 2 nonzero sign-aligned entries: (0.90 + 0.60)/2 = +0.75. Meanwhile, DARE multiplies deltas by Bernoulli(1−p) and divides by (1−p) so E[(m ⊙ τ)/(1−p)] = ((1−p)·τ)/(1−p) = τ."
            />
          ),
          notes: (
            <>
              <p>
                That completes Chapter 14! You now have the full mechanistic interpretability and model composition
                toolkit—from geometric superposition and SAEs to causal circuits, steering, and spectral merging.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
