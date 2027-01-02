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

const MERGING_CODE = `def ties_and_dare_merge(
    base_sd, task_sds, method="dare_ties",
    dare_drop_rate=0.5, ties_density=0.2, lam=1.0,
):
    merged = {}
    for key, w0 in base_sd.items():
        taus = torch.stack([sd[key] - w0 for sd in task_sds], dim=0)  # (T, ...)
        if "dare" in method:
            keep = max(1e-6, 1.0 - dare_drop_rate)
            mask = torch.bernoulli(torch.full_like(taus, keep))
            taus = (taus * mask) / keep  # E[tau_tilde] = tau (unbiased)
        if "ties" in method and taus.ndim >= 2:
            # 1. Trim bottom (1 - ties_density) magnitudes per task vector
            flat = taus.abs().flatten(1).float()  # float32 required by quantile
            # Note: torch.quantile caps at 2**24 (~16.78M) elements; use
            # torch.kthvalue or strided sampling on huge embedding/MLP matrices.
            if flat.shape[1] <= 2**24:
                thresh = torch.quantile(flat, 1.0 - ties_density, dim=1)
            else:
                k = max(1, min(flat.shape[1], int(flat.shape[1] * (1.0 - ties_density))))
                thresh = torch.kthvalue(flat, k, dim=1).values
            keep_mask = taus.abs() >= thresh.to(taus.dtype).view(-1, *([1] * (taus.ndim - 1)))
            taus = taus * keep_mask
            # 2. Elect majority sign by total trimmed mass across tasks
            gamma = torch.sign(taus.sum(dim=0))
            # 3. Disjoint mean over sign-aligned nonzero entries
            aligned = (taus * gamma > 0)
            denom = aligned.sum(dim=0).clamp(min=1)
            delta = (taus * aligned).sum(dim=0) / denom
        else:
            delta = taus.sum(dim=0)  # Task Arithmetic sum (use .mean for linear soup)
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
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                <strong>Definitions:</strong> <MathFormula tex="W_U \in \mathbb{R}^{|V|\times d}" /> is the unembedding
                matrix projecting residual states to vocabulary logits; <strong>LN / RMS</strong> denotes LayerNorm /
                RMSNorm scaling; <strong>KL</strong> (<MathFormula tex="D_{\text{KL}}(P_{\text{final}} \| P_\ell)" />)
                measures probability mismatch; <strong>DLA</strong> (Direct Logit Attribution) projects each residual
                writer linearly onto <MathFormula tex="W_U[\text{target}] - W_U[\text{foil}]" />.
              </div>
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
                Start with <strong>Panel A</strong> of the diagram. Because every Transformer sublayer adds its output
                back onto the residual stream, the final state is literally a sum:{' '}
                <MathFormula tex="x_L = x_0 + \sum_\ell \mathrm{Attn}_\ell + \sum_\ell \mathrm{MLP}_\ell" />. Once
                we fix the final normalization denominator <MathFormula tex="\mathrm{RMS}(x_L)" />, taking the dot
                product of each component with <MathFormula tex="W_U[\text{Mary}] - W_U[\text{John}]" /> splits the{' '}
                <MathFormula tex="+3.20" /> logit gap into exact additive pieces—you can see immediately that Name Mover
                head <MathFormula tex="\text{Attn}_{10}" /> supplies <MathFormula tex="+2.40" /> directly.
              </p>
              <p>
                Now compare <strong>Panel B</strong>. <strong>Logit Lens</strong> multiplies intermediate states{' '}
                <MathFormula tex="x_\ell" /> directly by <MathFormula tex="W_U" /> to ask what the model “currently
                believes,” but early layers often live in a rotated coordinate basis. <strong>Tuned Lens</strong> fixes
                that basis mismatch with a lightweight learned affine map <MathFormula tex="A_\ell x_\ell + b_\ell" />{' '}
                minimizing KL divergence to the final layer’s distribution. Always remember DLA’s blind spot: it sees
                only direct writers to logits, not upstream heads that act indirectly.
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
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                <strong>Definitions:</strong> <strong>IOI</strong> (Indirect Object Identification) asks the model to
                copy the non-repeated name (<em>Mary</em>). <strong>Activation Patching</strong> swaps a node’s full
                output between clean and corrupted runs; <strong>Path Patching</strong> swaps only one directed edge{' '}
                <MathFormula tex="a \to b" /> while freezing all other pathways. An <strong>ABC prompt</strong> replaces
                names with fresh non-overlapping tokens to stay on-distribution.
              </div>
              <SequenceDiagram
                title="IOI (Indirect Object Identification) Causal Trace ('When Mary and John went to the store, John gave a drink to ___')"
                actors={[
                  { id: 'dup', label: 'Duplicate Token', sublabel: 'L0–L3 Heads' },
                  { id: 'sih', label: 'S-Inhibition', sublabel: 'Subject-Inhib L7–L8' },
                  { id: 'nmh', label: 'Name Mover', sublabel: 'NMH L9–L10 Heads' },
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
                    detail: 'S-Inhibition (Subject-Inhibition) Head reads duplicate flag and shifts Name Mover query away from "John" (Subject).',
                    cost: 'Indirect path',
                  },
                  {
                    from: 'nmh',
                    to: 'logits',
                    label: '3. Copy IO ("Mary")',
                    detail: 'Name Mover Head (NMH) attends strongly to un-inhibited "Mary" and writes W_U[Mary] direction to logits.',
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
                Follow the four numbered arrows in the sequence diagram from left to right. The classic{' '}
                <strong>Indirect Object Identification (IOI)</strong> circuit solves{' '}
                <em>“When Mary and John went to the store, John gave a drink to ___”</em> in three stages: Duplicate
                Token heads notice that “John” appears twice, Subject-Inhibition (S-Inhibition) heads tell the Name
                Mover query to avoid “John,” and Name Mover heads copy the un-inhibited name “Mary” directly into the
                logits (<MathFormula tex="\Delta\text{logit} = +3.2" />).
              </p>
              <p>
                Arrow 4 shows why <strong>Path Patching</strong> beats whole-node Activation Patching: by swapping only
                the single arrow from S-Inhibition into the Name Mover query using an on-distribution{' '}
                <em>ABC counterfactual</em> prompt, we prove that exact edge carries the signal. Never swap in zero
                vectors—zeroing pushes LayerNorm off-distribution and creates fake circuit importance. Finally, check the
                bottom box for the distinction between denoising (sufficiency) and noising (necessity) patches.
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
                      'Full activation patching requires O(|E|) separate forward passes (where |E| is the number of computation-graph edges). EAP-IG (Edge Attribution Patching with Integrated Gradients) scores every node/edge from cached gradients.',
                  },
                  {
                    title: 'Integrated Gradients interpolation (Hanna et al., 2024)',
                    lines: [6, 7, 8, 9, 10, 11, 12, 13, 14],
                    explanation:
                      'Vanilla single-point EAP fails when a component sits in a zero-gradient plateau (e.g., saturated softmax or ReLU). Averaging gradients across 5 interpolation steps α ∈ (0, 1] avoids false negatives (clear cached grads each step in real code).',
                  },
                  {
                    title: 'First-order causal attribution score',
                    lines: [16, 17, 18, 19, 20],
                    explanation:
                      'Dot product (h_clean − h_corr) · E[∇_h L] estimates node effect in O(5) backward passes instead of millions of forwards. (Full edge EAP-IG applies the same dot product to each sender delta paired with its receiver’s input gradient.)',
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
                      summary: 'Hydra self-repair: ablating primary Name Mover Head L9H9 causes Backup Heads (L10H10, L11H2) to amplify by +60%.',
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
                Running exact path patching on every edge of a large Transformer would take{' '}
                <MathFormula tex="O(|E|)" /> forward passes—far too slow. Walk through the three steps of{' '}
                <code>eap_ig.py</code>: lines 3–4 run the clean and corrupted prompts once to cache activations; lines
                8–14 linearly interpolate between corrupted and clean activations across 5 steps{' '}
                <MathFormula tex="\alpha = s/5" /> and average the gradients; and lines 18–20 multiply each activation
                difference by its averaged gradient to score every component in just a handful of backward passes.
              </p>
              <p>
                Below the code, step through the three pathologies that trip up naive patching. In the{' '}
                <strong>Hydra Effect</strong> (self-repair), removing one strong head lowers{' '}
                <MathFormula tex="\mathrm{RMS}(x)" /> and triggers backup heads to compensate, masking its true role.
                Zero-ablation injects out-of-distribution (OOD) noise, and plain single-point EAP misses saturated
                plateaus—which is exactly why integrating along the line from corrupted to clean rescues those edges.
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
                      <strong>Unfaithful CoT (Chain-of-Thought) Detection:</strong> Hints injected into prompts drive
                      answer features directly while the model fabricates plausible post-hoc math steps.
                    </li>
                  </ul>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="research" title="Current Limitation of 2025 Attribution Graphs">
                  An <strong>Attribution Graph</strong> is a prompt-specific Directed Acyclic Graph (DAG) of active
                  features and exact linear edge weights. Freezing attention patterns{' '}
                  <MathFormula tex="A_{\ell,h}" /> linearizes the value/residual pathways (<strong>OV circuit</strong>:
                  <em>what</em> each head writes), but leaves <strong>QK circuit</strong> attention-routing
                  nonlinearities (<em>where</em> each head attends) unattributed—so QK feature interactions still
                  require dedicated bilinear or path-patching analysis.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                This slide ties Topic 14.1 and Topic 14.2 together. Read the three numbered steps on the left to see
                how an <strong>Attribution Graph</strong> turns a single prompt’s forward pass into an exact Directed
                Acyclic Graph (DAG): first, replace dense MLPs with sparse <strong>Cross-Layer Transcoders</strong>
                plus residual error nodes <MathFormula tex="e_\ell" /> so nothing is thrown away; second, freeze the
                attention matrices and normalization scales from that prompt; third, compute each edge’s exact linear
                contribution <MathFormula tex="z_u \cdot (\partial z_v / \partial z_u)" />.
              </p>
              <p>
                On the right, look at the striking phenomena those graphs exposed inside Claude 3.5 Haiku—an
                intermediate <em>Texas</em> feature bridging Dallas to Austin, rhyme candidates firing before a line is
                written, and unfaithful Chain-of-Thought where hints jump straight to the answer. Keep the callout’s
                caveat in mind: freezing attention covers the OV value path, not QK routing.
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
                Notice the gap between single-point gradient attribution and full counterfactual patching: under what
                local geometry can a dot product with the clean-run gradient equal zero even when swapping activations
                changes logits by +1.8?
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
                    note: 'Token unembeddings Σ_U (d×d covariance matrix) are skewed by word frequency and syntactic clusters; two causally independent concepts need NOT satisfy uᵀv = 0.',
                  },
                  {
                    label: 'Causal Inner Product inducing exact counterfactual separability',
                    tex: String.raw`\langle u, v \rangle_C := u^\top \Sigma_U^{-1} v \implies \text{causally independent } W \perp_C Z`,
                    note: 'Whitening (rescaling by Σ_U⁻¹/²) turns causal independence into geometric orthogonality: intervening on concept W leaves the log-odds of concept Z unchanged!',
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
                Walk through the three derivation steps to see why naive cosine similarity can mislead you in LLM
                embedding space. Step 1 states the <strong>Linear Representation Hypothesis</strong>: switching a
                concept (such as <em>male → female</em> or <em>English → French</em>) corresponds to moving along a 1D
                direction <MathFormula tex="\bar{\gamma}_W" /> in unembedding space.
              </p>
              <p>
                Step 2 reveals the catch: the unembedding covariance matrix <MathFormula tex="\Sigma_U" /> is stretched
                and skewed by word frequency and grammar clusters, so two unrelated concepts rarely sit at a{' '}
                <MathFormula tex="90^\circ" /> Euclidean angle. Step 3 introduces the{' '}
                <strong>causal inner product</strong> <MathFormula tex="u^\top \Sigma_U^{-1} v" />: whitening by{' '}
                <MathFormula tex="\Sigma_U^{-1/2}" /> removes that background distortion so changing concept{' '}
                <MathFormula tex="W" /> leaves the log-odds of an independent concept <MathFormula tex="Z" /> untouched.
                (A few periodic concepts like days of the week form 2D circles, but most binary attributes stay linear.)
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
                    <strong>1. CAA (Contrastive Activation Addition):</strong> Difference-in-means{' '}
                    <MathFormula tex="v_\ell \in \mathbb{R}^d" /> at middle layer <MathFormula tex="\ell" /> (~40–60%
                    depth) added at inference: <MathFormula tex="h_\ell \leftarrow h_\ell + \alpha v_\ell" /> (scalar{' '}
                    <MathFormula tex="\alpha" /> steers traits like truthfulness or <em>sycophancy</em>—agreeing with
                    user bias). <strong>2. RepE (Representation Engineering)</strong> Linear Artificial Tomography (LAT)
                    takes the top PCA component of paired differences. <strong>3. Refusal Orthogonalization:</strong>{' '}
                    Projecting every residual-writing matrix <MathFormula tex="W_{\text{out}}" /> orthogonal to unit
                    refusal vector <MathFormula tex="\hat{r} \in \mathbb{R}^d" /> erases refusal globally at zero
                    runtime cost.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Look at <strong>Panel A</strong> of the diagram to see why{' '}
                <strong>Contrastive Activation Addition (CAA)</strong> is so simple and effective: collect paired
                prompts that differ only in the target behavior, run them through the model, and subtract the two cluster
                means <MathFormula tex="v_\ell = \mu^+ - \mu^-" />. Averaging cancels out unrelated prompt wording and
                leaves a clean concept direction.
              </p>
              <p>
                <strong>Panel B</strong> shows what happens when you add <MathFormula tex="\alpha v_\ell" /> during
                generation: a gentle push (<MathFormula tex="\|\alpha v_\ell\| \ll \|h_\ell\|" />) smoothly shifts
                tone or truthfulness, while a huge <MathFormula tex="\alpha" /> inflates the RMSNorm denominator and
                squashes every other feature. The box below contrasts CAA with <strong>RepE</strong> (using PCA instead
                of mean-difference) and <strong>refusal orthogonalization</strong>—deleting the rank-1 projection onto a
                single unit refusal direction <MathFormula tex="\hat{r}" /> directly from the weights, which also
                exposes why open-weight safety refusals are fragile.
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
                Compare the four bars in the chart to spot the sharp cliff between helpful steering and total collapse.
                At <MathFormula tex="\alpha = +1.0" />, the injected vector is only about 15% of the residual norm, so
                perplexity barely moves (<MathFormula tex="+0.3" />) while the target behavior shifts strongly. Pushing
                to <MathFormula tex="\alpha = +3.5" /> drives the vector off the pretrained manifold and perplexity
                explodes (<MathFormula tex="+18.4" />), producing repetitive loops.
              </p>
              <p>
                The bottom two bars show practical upgrades: <strong>norm-preserving clamping</strong> rescales{' '}
                <MathFormula tex="h'" /> back to <MathFormula tex="\|h\|_2" /> after steering so RMSNorm never crushes
                orthogonal dimensions, while <strong>SAE feature clamping</strong> (used in Anthropic’s{' '}
                <em>Golden Gate Claude</em>) swaps in a single monosemantic dictionary atom instead of a noisy
                contrastive mean-difference. Check both norm ratio and neutral-text KL divergence before trusting any
                steered model.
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
                Trace what happens inside the very next Transformer block’s normalization layer when one vector
                component suddenly grows much larger than the rest of the residual state <MathFormula tex="h" />.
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
                    note: 'Requires a common ancestor θ₀ so weights sit in the same loss basin (Linear Mode Connectivity); averaging fine-tunes uniformly (1/T)Σθ_t is called a Model Soup (Wortsman et al., 2022).',
                  },
                  {
                    label: 'Multi-task addition & unlearning negation',
                    tex: String.raw`\theta_{\text{new}} = \theta_0 + \sum_{t=1}^T \lambda_t \tau_t \quad (\text{addition } \lambda_t > 0,\ \text{negation } \lambda_t < 0)`,
                    note: 'Task Arithmetic (Ilharco et al., 2023): adding task vectors transfers multi-task skill, while subtracting −τ_toxic reduces harmful outputs.',
                  },
                  {
                    label: 'First-order Taylor / NTK tangent-space condition',
                    tex: String.raw`f(x; \theta_0 + \tau_1 + \tau_2) \approx f(x; \theta_0) + \nabla_\theta f(x; \theta_0)^\top \tau_1 + \nabla_\theta f(x; \theta_0)^\top \tau_2`,
                    note: 'NTK (Neural Tangent Kernel) linearized regime: exact composition holds when fine-tuning stays close to θ₀ AND tasks activate disentangled functional regions.',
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
                Walk down the three derivation lines to build clean intuition for <strong>Task Arithmetic</strong>.
                Line 1 subtracts the shared base checkpoint <MathFormula tex="\theta_0" /> from each fine-tune to turn
                a specialist model into a weight-space direction <MathFormula tex="\tau_t" />. (When you simply average
                checkpoints from the same base with equal weights, practitioners call the result a{' '}
                <strong>model soup</strong>.) Line 2 treats those directions like vectors you can add to combine skills
                or negate to suppress unwanted behavior.
              </p>
              <p>
                Line 3 explains <em>when</em> vector addition actually works: in the first-order{' '}
                <strong>Neural Tangent Kernel (NTK)</strong> tangent space close to <MathFormula tex="\theta_0" />,
                neural network outputs behave approximately linearly in weight changes. That is why sharing one
                ancestor checkpoint is mandatory—as the callout warns, two separately pre-trained models permute their
                neurons differently, so averaging them lands on a high-loss mountain ridge.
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
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                <strong>Acronyms:</strong> <strong>TIES-Merging</strong> = <strong>T</strong>rim, <strong>E</strong>lect{' '}
                <strong>S</strong>ign, D<strong>is</strong>joint <strong>M</strong>erge. <strong>DARE</strong> ={' '}
                <strong>D</strong>rop <strong>A</strong>nd <strong>RE</strong>scale (drops fraction{' '}
                <MathFormula tex="p" /> of delta weights via Bernoulli mask and scales survivors by{' '}
                <MathFormula tex="1/(1-p)" />). Notice below that <code>dare_drop_rate</code> and{' '}
                <code>ties_density</code> are separate knobs!
              </div>
              <Fragment index={1}>
                <CodeWalkthrough
                  title="PyTorch Implementation: TIES-Merging & DARE-TIES"
                  filename="ties_dare_merge.py"
                  language="python"
                  code={MERGING_CODE}
                  steps={[
                    {
                      title: 'Separate DARE/TIES knobs & compute task deltas',
                      lines: [1, 2, 3, 4, 6, 7],
                      explanation:
                        'Stack τ_t = θ_t − θ₀ across T specialist checkpoints to shape (T, ...). Keep dare_drop_rate separate from ties_density (fraction of top magnitudes retained, e.g., 0.2 trims the bottom 80%).',
                    },
                    {
                      title: 'DARE: Stochastic Bernoulli Drop & 1/(1−p) Rescale',
                      lines: [8, 9, 10, 11],
                      explanation:
                        'Yu et al. (2024) discovered that 90%+ of SFT parameter deltas are redundant. Dropping fraction dare_drop_rate and dividing survivors by keep = 1 − dare_drop_rate preserves E[τ̃] = τ unbiasedly.',
                    },
                    {
                      title: 'TIES Step 1 (Trim, 2²⁴ Quantile Guard) & Step 2 (Elect Sign)',
                      lines: [12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25],
                      explanation:
                        'Cast magnitudes to float32 and trim bottom (1 − ties_density) entries per task. Guard torch.quantile’s 2²⁴-element cap with torch.kthvalue on large LLM matrices. Then elect consensus sign γ_j = sgn(Σ_t τ_t) by total trimmed mass.',
                    },
                    {
                      title: 'TIES Step 3 (Disjoint Mean) vs. Task Arithmetic Fallback',
                      lines: [26, 27, 28, 29, 30, 31, 32],
                      explanation:
                        'Average ONLY across nonzero entries matching γ_j—preventing trimmed zeros or outvoted values from diluting signal. Scalar/1D keys and non-TIES methods fall back to Task Arithmetic sum (or .mean() for linear soup).',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace <strong>Panel A</strong> of the diagram coordinate by coordinate: three tasks give{' '}
                <MathFormula tex="[+0.80, +0.60, -0.09]" />. Naive averaging keeps the noisy{' '}
                <MathFormula tex="-0.09" /> and divides by 3, shrinking the signal to <MathFormula tex="+0.44" />.{' '}
                <strong>TIES-Merging</strong> trims tiny noise to zero, elects majority sign <MathFormula tex="+1" />,
                and divides only by the 2 agreeing tasks to get <MathFormula tex="+0.70" />—zero dilution!
              </p>
              <p>
                In <strong>Panel B</strong>, <strong>DARE</strong> randomly zeroes out a large fraction of fine-tuning
                deltas (often 50–90%) and divides survivors by <MathFormula tex="1/(1-p)" /> so the expected vector
                stays identical. Walk through <code>ties_dare_merge.py</code> carefully for two production details:
                always keep <code>dare_drop_rate</code> separate from <code>ties_density</code> (they measure opposite
                things—drop vs. keep!), and guard against PyTorch’s <code>torch.quantile</code>{' '}
                <MathFormula tex="2^{24}" />-element limit on large embedding and MLP matrices using{' '}
                <code>torch.kthvalue</code>.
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
                    label: 'SLERP (Spherical Linear Interpolation)',
                    status: 'normal',
                    summary: 'Interpolates two checkpoints along the great-circle arc sin((1−t)Ω)/sin(Ω)·w₁ + sin(tΩ)/sin(Ω)·w₂.',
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
                    summary: 'DELLA (magnitude-proportional drop & rescale) sets drop probability inversely to |Δw| via MAGPRUNE.',
                    state: {
                      'Variance Control': 'Drops tiny noisy entries aggressively while keeping salient weights intact',
                      'Gain': 'Stabilizes high-drop DARE merges across 3–8 LLM checkpoints',
                    },
                  },
                  {
                    label: 'TSV (Task Singular Vectors, 2025)',
                    status: 'ok',
                    summary: 'Takes SVD (Singular Value Decomposition) ΔW_t = U_t Σ_t V_tᵀ, truncates tail rank, and orthogonalizes U/V across tasks!',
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
                Step through the four rows of the table as a timeline of how model merging moved from scalars to
                matrices. <strong>SLERP</strong> fixes the midpoint norm shrinkage of straight-line averaging by walking
                along a sphere, but handles only two models. <strong>DARE and TIES</strong> scale to more checkpoints
                yet treat every matrix entry independently—ignoring that weight matrices operate as linear maps!
              </p>
              <p>
                <strong>DELLA-Merging</strong> tames DARE’s high-drop variance by keeping large weights more often than
                tiny jitter. Then <strong>Task Singular Vectors (TSV)</strong> makes the big structural leap: because
                fine-tuning updates live mostly in low-rank subspaces, taking each matrix delta’s SVD and orthogonalizing
                the stacked singular vectors across tasks prevents interference even when merging 8 to 20 specialists.
                That brings our chapter full circle—from orthogonalizing features in activations to orthogonalizing
                singular vectors in weights.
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
                Read the two columns as a pre-flight checklist before shipping any unlearned, steered, or merged model.
                In <strong>Column 1 (Unlearning &amp; Refusal Audit)</strong>, standard refusal benchmarks only check
                whether the model outputs a refusal prefix—not whether the underlying knowledge vanished! Subtracting a
                harmful task vector often nudges only late-layer output bias, so running Tuned Lens or checking SAE
                feature activations catches knowledge that can be re-elicited in a few adversarial steps.
              </p>
              <p>
                In <strong>Column 2 (Merge Regression Gate)</strong>, measure the layerwise cosine similarity and
                sign-conflict rate between task vectors <em>before</em> merging—if MLP down-projections conflict on more
                than 45% of weights, skip raw Task Arithmetic for TIES, DELLA, or TSV. A fast extra check: compute{' '}
                <MathFormula tex="\langle \tau_{\text{math}}, \hat{r} \rangle" /> against the unit refusal direction so
                a helpful math fine-tune does not silently erode safety.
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
                Walk through TIES’s three steps on the exact numbers <MathFormula tex="[+0.90, +0.60, -0.08]" />—pay
                special attention to the denominator after trimming <MathFormula tex="-0.08" /> to zero—and check what
                factor keeps a random Bernoulli drop unbiased in expectation.
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
