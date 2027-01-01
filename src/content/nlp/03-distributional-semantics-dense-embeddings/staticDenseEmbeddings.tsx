import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula } from '@/primitives';

function AnisotropyConeSvg() {
  return (
    <svg
      viewBox="0 0 760 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Anisotropic narrow embedding cone where unrelated vectors point in a similar direction versus isotropic zero-mean sphere"
    >
      {/* Left: Anisotropic Cone */}
      <rect x="18" y="14" width="350" height="192" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="193" y="36" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">
        Anisotropic Cone (Uncentered Transformers / Raw Vectors)
      </text>
      <circle cx="90" cy="155" r="4" fill="var(--text)" />
      <text x="72" y="172" fontSize="9.5" fill="var(--text-muted)">Origin (0,0)</text>
      {/* Cone boundary */}
      <path d="M 90 155 L 300 58 A 140 140 0 0 1 325 112 Z" fill="var(--danger)" fillOpacity="0.14" stroke="var(--danger)" strokeDasharray="4 3" />
      <line x1="90" y1="155" x2="295" y2="68" stroke="var(--accent)" strokeWidth="2" />
      <line x1="90" y1="155" x2="312" y2="90" stroke="var(--purple)" strokeWidth="2" />
      <line x1="90" y1="155" x2="318" y2="108" stroke="var(--teal)" strokeWidth="2" />
      <text x="242" y="142" fontSize="10" fontWeight="650" fill="var(--danger)">
        Shared drift μ → cos(u,v) ≈ +0.75!
      </text>
      <text x="193" y="192" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        All words huddle in narrow positive cone; hubness spikes!
      </text>

      {/* Right: Isotropic Centered */}
      <rect x="392" y="14" width="350" height="192" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="567" y="36" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        Isotropic Space (Mean-Centered / All-but-the-Top)
      </text>
      <circle cx="567" cy="112" r="56" fill="none" stroke="var(--ok-border)" strokeWidth="1.5" strokeDasharray="4 3" />
      <circle cx="567" cy="112" r="3.5" fill="var(--text)" />
      <line x1="567" y1="112" x2="615" y2="76" stroke="var(--accent)" strokeWidth="2" />
      <line x1="567" y1="112" x2="518" y2="78" stroke="var(--purple)" strokeWidth="2" />
      <line x1="567" y1="112" x2="545" y2="162" stroke="var(--teal)" strokeWidth="2" />
      <text x="622" y="75" fontSize="9.5" fill="var(--accent)" fontWeight="650">king</text>
      <text x="488" y="78" fontSize="9.5" fill="var(--purple)" fontWeight="650">paris</text>
      <text x="552" y="170" fontSize="9.5" fill="var(--teal)" fontWeight="650">apple</text>
      <text x="567" y="192" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Unrelated vectors average cos ≈ 0.0; angular contrast restored!
      </text>
    </svg>
  );
}

export const staticDenseEmbeddingsTopic: Topic = {
  id: 'word2vec-glove-embedding-geometry',
  number: '3.2',
  title: 'Word2Vec (SGNS), GloVe & Embedding Geometry',
  summary:
    'Train dense embeddings at scale via Skip-Gram Negative Sampling and GloVe weighted regression, and diagnose cosine anisotropy, hubness, and bias subspace geometry.',
  status: 'ready',
  sections: [
    {
      id: 'word2vec-sgns-glove',
      number: '3.2.1',
      title: 'Word2Vec Skip-Gram with Negative Sampling (SGNS) & GloVe',
      depth: 'mechanism',
      summary:
        'Replacing expensive full-softmax over |V| with binary noise-contrastive logistic classification (SGNS) and global log-bilinear matrix regression (GloVe).',
      terms: [
        'Skip-Gram',
        'CBOW',
        'Negative Sampling (SGNS)',
        'noise distribution',
        'GloVe',
        '3CosAdd analogy',
      ],
      slides: [
        {
          id: 'sgns-primer',
          title: 'Why Full Softmax Word Prediction Was Too Slow (And How SGNS Fixed It)',
          subtitle: 'Turning a 100,000-way softmax into K + 1 cheap binary logistic dot products.',
          tag: 'Mechanism',
          fragments: 2,
          takeaway: 'Instead of computing partition sums over the entire vocabulary for every word pair, SGNS trains a binary classifier to distinguish true context words from K random noise words.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--accent)' }}>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, marginBottom: '0.2rem' }}>
                  Motivating Bottleneck: Streaming Over 100 Billion Tokens
                </div>
                <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Computing SVD on a <span className="mono">1M × 1M</span> matrix exhausts RAM. Predicting surrounding
                  words with a neural network solves memory, <em>but</em> computing the softmax denominator{' '}
                  <span className="mono">∑_&#123;v∈V&#125; exp(c_v · v_w)</span> for every single word in a 100B-token
                  corpus takes <span className="mono">O(|V|)</span> per step—100,000× slower!
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Skip-Gram vs. CBOW (Mikolov et al. 2013)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      <li><strong>CBOW:</strong> Averages surrounding context vectors to predict the center word (faster, smooths frequent words).</li>
                      <li><strong>Skip-Gram:</strong> Uses center word <span className="mono">w_c</span> to predict each surrounding context word <span className="mono">w_o</span> separately (sharper rare-word embeddings).</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Negative Sampling (SGNS) Key Ingredients
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      <li><strong>Two Matrices:</strong> Target matrix <span className="mono">W ∈ ℝ^(|V|×d)</span> and context matrix <span className="mono">C ∈ ℝ^(|V|×d)</span> (prevents <span className="mono">v_w · v_w</span> trivial self-dot collapse).</li>
                      <li><strong>Smoothed Noise <span className="mono">P_n(w) ∝ U(w)^&#123;3/4&#125;</span>:</strong> Samples <span className="mono">K = 5–20</span> negatives while boosting rare words into negative contrast!</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Also remember <strong>subsampling of frequent words</strong> in Word2Vec: words like{' '}
              <span className="mono">&ldquo;the&rdquo;</span> are randomly dropped during training with probability{' '}
              <span className="mono">1 - √(t / f(w))</span> (<span className="mono">t ≈ 10⁻⁵</span>). That both speeds up
              training 2×–5× and stops stop-words from dominating every context window.
            </p>
          ),
        },
        {
          id: 'sgns-derivation',
          title: 'Derivation: The SGNS Objective & Implicit Shifted-PMI Factorization',
          subtitle: 'From binary logistic log-likelihood to Levy & Goldberg’s shifted PMI equivalence.',
          tag: 'Derivation',
          takeaway: 'Minimizing SGNS loss implicitly factorizes log(P(w,c)/(P(w)P(c))) - log K — unifying neural predictive embeddings and count-based PMI!',
          visual: (
            <Derivation
              title="Skip-Gram Negative Sampling (SGNS) Objective & Optimum"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Probability that pair (w, c) came from real corpus (not noise)',
                  tex: String.raw`P(D = 1 \mid w, c) = \sigma(\mathbf{c}_c^\top \mathbf{v}_w) = \frac{1}{1 + \exp(-\mathbf{c}_c^\top \mathbf{v}_w)}`,
                  note: 'Here v_w is the target word vector (row of W) and c_c is the context word vector (row of C).',
                },
                {
                  label: '2. Binary log-likelihood with K negative samples per positive pair',
                  tex: String.raw`\mathcal{L}_{\text{SGNS}}(w, c) = \log \sigma(\mathbf{c}_c^\top \mathbf{v}_w) + \sum_{k=1}^{K} \mathbb{E}_{w_k \sim P_n}\!\left[\log \sigma(-\mathbf{c}_{w_k}^\top \mathbf{v}_w)\right]`,
                  note: 'Notice σ(-x) = 1 - σ(x): pushes observed pairs together (dot product > 0) and K random noise pairs apart (dot product < 0). Complexity drops from O(|V|) to O(K)!',
                },
                {
                  label: '3. Differentiate w.r.t. dot product x = c_c^T v_w and set to zero',
                  tex: String.raw`\frac{\partial \mathcal{L}}{\partial x} = \#(w,c)\,\sigma(-x) - K\cdot \frac{\#(w)\,\#(c)^{3/4}}{\sum \#(\cdot)^{3/4}}\,\sigma(x) = 0`,
                  note: 'At the unconstrained optimum across all pairs (Levy & Goldberg 2014):',
                },
                {
                  label: '4. Closed-form optimal dot product = Shifted PMI!',
                  tex: String.raw`\mathbf{c}_c^\top \mathbf{v}_w = \text{PMI}_{3/4}(w, c) - \log K`,
                  note: 'SGNS implicitly factorizes the exact 3/4-smoothed PMI matrix shifted down by log K! Negative values are pulled toward -inf only up to the K noise penalty.',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Levy &amp; Goldberg&apos;s (2014) proof is one of the most illuminating theorems in NLP: Word2Vec did not
              invent a fundamentally different statistical signal from distributional co-occurrence—it invented an{' '}
              <em>online, O(K)-per-pair stochastic optimizer</em> that implicitly factorizes a smoothed PMI matrix without
              ever materializing <span className="mono">|V| × |V|</span> in memory!
            </p>
          ),
        },
        {
          id: 'glove-and-analogies',
          title: 'GloVe Weighted Regression & Vector Analogy Arithmetic',
          subtitle: 'Fitting dot products directly to log co-occurrence counts and reading linear offsets.',
          tag: 'Comparison',
          takeaway: 'GloVe fits global count ratios directly via weighted least squares, while both SGNS and GloVe support linear semantic offsets (king - man + woman ≈ queen).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div className="panel-box">
                <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--purple)' }}>
                  GloVe Objective (Pennington, Socher &amp; Manning 2014)
                </div>
                <MathFormula
                  display
                  tex="J = \sum_{i,j=1}^{|V|} f(X_{ij}) \left( \mathbf{w}_i^\top \tilde{\mathbf{w}}_j + b_i + \tilde{b}_j - \log X_{ij} \right)^2, \qquad f(x) = \min\!\left(1,\; (x/x_{\max})^{3/4}\right)"
                />
                <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                  <strong>X_ij</strong> = corpus co-occurrence count (only non-zero entries summed!);{' '}
                  <strong>f(X_ij)</strong> caps ultra-frequent pairs at <span className="mono">x_max = 100</span>;{' '}
                  <strong>b_i, b̃_j</strong> absorb log-frequency offsets analogous to <span className="mono">log P(w) + log P(c)</span> in PMI!
                </div>
              </div>

              <div className="panel-box">
                <div className="panel-box-title">Worked Analogy Arithmetic (3CosAdd)</div>
                <div className="mono" style={{ fontSize: '0.8rem', lineHeight: 1.65 }}>
                  Suppose: v_king = [1.4, 1.2],  v_man = [0.3, 1.15],  v_woman = [0.3, -1.15]
                  <br />
                  Offset (royalty - male + female): v_query = v_king - v_man + v_woman
                  <br />
                  = [1.4 - 0.3 + 0.3,  1.2 - 1.15 + (-1.15)] = <strong style={{ color: 'var(--ok)' }}>[1.4, -1.10] ≈ v_queen</strong>
                </div>
                <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>
                  Why do linear analogies emerge? Because co-occurrence probability ratios{' '}
                  <span className="mono">P(k | queen) / P(k | king) ≈ P(k | woman) / P(k | man)</span> translate to{' '}
                  <em>differences in log-probabilities</em>, and dot products live in log-probability space!
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              Note one subtlety on analogies: when evaluating <span className="mono">arg max_&#123;w&#125; cos(w, king - man + woman)</span>,
              standard code explicitly excludes the three input words (<span className="mono">king, man, woman</span>)
              from the search candidates—otherwise <span className="mono">king</span> itself often wins when the gender
              offset is small!
            </p>
          ),
        },
        {
          id: 'sgns-check',
          title: 'Retrieval Check: Word2Vec SGNS & GloVe',
          subtitle: 'Verify why SGNS uses smoothed 3/4 noise and separate target/context matrices.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="In Word2Vec SGNS, why are target word vectors W and context word vectors C maintained as two distinct |V| × d matrices during training?"
              scenario="Consider what happens to dot product v_w^T v_w if W and C were tied into a single shared matrix."
              options={[
                {
                  id: 'a',
                  label: 'Because cosine similarity cannot be computed on a single matrix.',
                  detail: 'Cosine works on any vector pair.',
                },
                {
                  id: 'b',
                  label: 'Because GloVe requires W + C to have rank 1.',
                  detail: 'False: both matrices are full rank d.',
                },
                {
                  id: 'c',
                  label: 'Because Python NumPy cannot update slices of the same array.',
                  detail: 'False.',
                },
                {
                  id: 'd',
                  label: 'Words rarely co-occur with themselves in a local window, so tying W = C forces high self-similarity ||v_w||² to conflict with negative sampling, whereas separate W and C cleanly represent asymmetric co-occurrence.',
                  detail: 'Correct: a word is usually NOT in its own context window, and W+C (or W alone) cleanly captures distributional neighbors.',
                },
              ]}
              correctId="d"
              explanation="Words rarely appear right next to themselves ('dog dog'), so (w, w) should not be forced to have maximal dot product—indeed, tying W = C forces every word to push away from itself or artificially inflate norms. Separate W and C allow (w, c) and (c, w) symmetry without self-dot distortion (and averaging W + C at the end often boosts GloVe/SGNS quality)."
            />
          ),
          notes: (
            <p>
              Next, let&apos;s inspect what happens geometrically when high-dimensional embeddings cluster inside a
              narrow positive cone—breaking naive cosine similarity!
            </p>
          ),
        },
      ],
    },
    {
      id: 'cosine-anisotropy-bias-geometry',
      number: '3.2.2',
      title: 'Cosine Anisotropy, Hubness & Bias Geometry',
      depth: 'internals',
      summary:
        'Why pretrained embeddings collapse into narrow cones, how shared mean shifts corrupt cosine similarity, and why naive linear bias projection fails.',
      terms: [
        'anisotropy',
        'isotropy',
        'All-but-the-Top',
        'hubness',
        'bias subspace',
        'Lipstick on a Pig',
      ],
      slides: [
        {
          id: 'anisotropy-primer',
          title: 'Why Two Random Words Can Have Cosine Similarity +0.70',
          subtitle: 'The representation degeneration problem (Ethayarajh 2019; Gao et al. 2019).',
          tag: 'Geometry',
          fragments: 2,
          takeaway: 'Untrained or uncentered neural embeddings collapse into a narrow cone (anisotropy), inflating cosine similarity between completely unrelated tokens.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--danger)' }}>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, marginBottom: '0.2rem' }}>
                  Motivating Anomaly: Random Tokens Are Not Orthogonal!
                </div>
                <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  In a healthy isotropic embedding space, two random unrelated words like{' '}
                  <span className="mono">&ldquo;king&rdquo;</span> and <span className="mono">&ldquo;apple&rdquo;</span>{' '}
                  should have cosine similarity near <span className="mono">0.0</span>. Yet if you extract raw final-layer
                  embeddings from GPT-2 or early BERT without contrastive pooling, random word pairs routinely score{' '}
                  <span className="mono">0.60–0.90</span>!
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Anisotropy &amp; Hubness
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      <li><strong>Anisotropy:</strong> Vectors occupy a narrow cone instead of spreading uniformly across all directions on the hypersphere.</li>
                      <li><strong>Hubness:</strong> In high <span className="mono">d</span>, vectors near the cone&apos;s mean direction become universal &ldquo;hubs&rdquo; appearing in everyone&apos;s top-k nearest neighbors!</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Fixes: Centering &amp; All-but-the-Top
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      <li><strong>Mean Centering:</strong> Subtract corpus mean <span className="mono">v ← v - μ</span> before cosine normalization.</li>
                      <li><strong>All-but-the-Top (Mu &amp; Viswanath 2018):</strong> Also project out the top <span className="mono">k ≈ 1–3</span> principal components encoding frequency/cone drift!</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Why does softmax training create anisotropy in language models? Rare tokens rarely appear as targets, so
              gradient descent pushes nearly all rare/unused rows in the LM head <em>away</em> from common directions in
              a shared negative half-space—leaving active tokens crammed inside the opposite narrow cone!
            </p>
          ),
        },
        {
          id: 'anisotropy-cone-svg',
          title: 'Visualizing the Anisotropic Cone vs. Centered Sphere',
          subtitle: 'Subtracting the shared mean vector μ restores angular separation.',
          tag: 'Visual',
          takeaway: 'Cosine similarity is scale-invariant (cos(αu, βv) = cos(u,v)), NOT translation-invariant (cos(u+μ, v+μ) ≠ cos(u,v)).',
          visual: <AnisotropyConeSvg />,
          notes: (
            <p>
              That invariance distinction is worth memorizing: multiplying all embeddings by 10 leaves cosine unchanged,
              but shifting all embeddings by a constant offset vector <span className="mono">μ</span> rotates every vector
              toward <span className="mono">μ</span> and destroys cosine contrast!
            </p>
          ),
        },
        {
          id: 'anisotropy-worked-numbers',
          title: 'Worked Numerical Proof: How Shift μ Inflates Cosine 0.0 → 0.92',
          subtitle: 'Hand-calculating how two perfectly orthogonal vectors collapse under a constant shift.',
          tag: 'Worked Example',
          takeaway: 'Adding μ = [2, 2, 2] to orthogonal unit vectors e₁ and e₂ spikes their cosine similarity from 0.00 to 0.923.',
          visual: (
            <div className="panel-box">
              <div className="panel-box-title" style={{ textTransform: 'none' }}>
                Let u = [1, 0, 0] and v = [0, 1, 0] (Exact Orthogonal Vectors)
              </div>
              <div className="lab-grid-2" style={{ marginTop: '0.4rem' }}>
                <div style={{ padding: '0.6rem', background: 'var(--ok-soft)', borderRadius: 'var(--radius-sm)', fontSize: '0.8rem' }}>
                  <strong>Before Mean Drift (Centered):</strong>
                  <div className="mono" style={{ marginTop: '0.25rem', lineHeight: 1.6 }}>
                    u · v = 1·0 + 0·1 + 0·0 = 0
                    <br />
                    cos(u, v) = 0 / (1 · 1) = <strong>0.000</strong>
                  </div>
                </div>
                <div style={{ padding: '0.6rem', background: 'var(--danger-soft)', borderRadius: 'var(--radius-sm)', fontSize: '0.8rem' }}>
                  <strong>After Adding Shared Drift μ = [2, 2, 2]:</strong>
                  <div className="mono" style={{ marginTop: '0.25rem', lineHeight: 1.6 }}>
                    u&apos; = [3, 2, 2] (‖u&apos;‖² = 17)
                    <br />
                    v&apos; = [2, 3, 2] (‖v&apos;‖² = 17)
                    <br />
                    u&apos; · v&apos; = 6 + 6 + 4 = 16
                    <br />
                    cos(u&apos;, v&apos;) = 16 / 17 = <strong style={{ color: 'var(--danger)' }}>+0.941!</strong>
                  </div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              Verify that math: <span className="mono">3×2 + 2×3 + 2×2 = 16</span>, and <span className="mono">√17 · √17 = 17</span>,
              so <span className="mono">cos = 16/17 = 0.941</span>! Two completely orthogonal concepts now look 94%
              identical to a cosine search engine simply because of a shared mean offset <span className="mono">μ</span>.
            </p>
          ),
        },
        {
          id: 'bias-and-cosine-pitfalls',
          title: 'Bias Subspaces & Modern Cosine Caveats',
          subtitle: 'Why removing a 1D gender direction ("Lipstick on a Pig") does not erase clustered stereotypes.',
          tag: 'Research & Triage',
          takeaway: 'Projecting out a single linear bias direction leaves stereotype neighbors clustered together in the remaining dimensions.',
          visual: (
            <div className="lab-grid-2">
              <Callout kind="research" title="Bias Geometry: Bolukbasi (2016) vs. Gonen & Goldberg (2019)">
                <p style={{ margin: 0, fontSize: '0.8rem', lineHeight: 1.55 }}>
                  Bolukbasi et al. noticed occupational bias (<span className="mono">programmer - man + woman ≈ homemaker</span>)
                  and proposed neutralizing along a 1D gender subspace <span className="mono">g = mean(he - she, …)</span>.
                  However, Gonen &amp; Goldberg (&ldquo;Lipstick on a Pig&rdquo;, 2019) proved that even after exact 1D
                  projection, historically gendered words (e.g., <em>nurse</em>, <em>receptionist</em> vs.{' '}
                  <em>engineer</em>, <em>captain</em>) still cluster together by stereotype in the orthogonal space—a
                  simple classifier recovers the hidden bias with &gt;95% accuracy!
                </p>
              </Callout>
              <Callout kind="pitfall" title="Steck et al. (2024): Cosine Similarity Is Arbitrary Under Regularization">
                <p style={{ margin: 0, fontSize: '0.8rem', lineHeight: 1.55 }}>
                  In regularized bilinear/matrix-factorization models, scaling latent axes differently during
                  optimization changes cosine similarities arbitrarily even when all dot products <span className="mono">uᵀv</span>{' '}
                  are identical! Always validate whether a model was trained with <strong>L2-normalized cosine loss</strong>{' '}
                  (like SimCSE / E5 / BGE) before assuming cosine reflects true calibrated similarity.
                </p>
              </Callout>
            </div>
          ),
          notes: (
            <p>
              This bridges directly into Topic 3.3: modern embedding models explicitly optimize normalized cosine
              InfoNCE objectives over contextual Transformer encoders, eliminating both static polysemy blindness and
              arbitrary unnormalized scale drift.
            </p>
          ),
        },
      ],
    },
  ],
};
