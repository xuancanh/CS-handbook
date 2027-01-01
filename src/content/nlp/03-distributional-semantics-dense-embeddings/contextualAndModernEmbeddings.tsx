import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MathFormula } from '@/primitives';
import { Word2VecMatryoshkaLab } from './labs/Word2VecMatryoshkaLab';

function EncoderArchitecturesSvg() {
  return (
    <svg
      viewBox="0 0 760 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Bi-Encoder single vector, Late Interaction ColBERT token vectors, and Cross-Encoder joint attention"
    >
      {/* Bi-Encoder */}
      <rect x="16" y="16" width="232" height="188" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="132" y="38" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">
        1. Bi-Encoder (SBERT / E5 / BGE)
      </text>
      <rect x="34" y="54" width="84" height="32" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="76" y="74" textAnchor="middle" fontSize="10" fill="var(--text)">Enc(Query)</text>
      <rect x="146" y="54" width="84" height="32" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="188" y="74" textAnchor="middle" fontSize="10" fill="var(--text)">Enc(Doc)</text>
      <text x="132" y="114" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        cos(u_q, v_d)
      </text>
      <text x="132" y="144" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        1 vector/text · Pre-computable!
      </text>
      <text x="132" y="162" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        O(1) query dot-product at scale,
      </text>
      <text x="132" y="178" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        information bottleneck in 1 vector.
      </text>

      {/* Late Interaction */}
      <rect x="264" y="16" width="232" height="188" rx="10" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.6" />
      <text x="380" y="38" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        2. Late Interaction (ColBERT)
      </text>
      <rect x="282" y="54" width="84" height="32" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="324" y="74" textAnchor="middle" fontSize="10" fill="var(--text)">[q₁, q₂, …]</text>
      <rect x="394" y="54" width="84" height="32" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="436" y="74" textAnchor="middle" fontSize="10" fill="var(--text)">[d₁, d₂, …]</text>
      <text x="380" y="114" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--accent)">
        ∑_i max_j (q_i · d_j)
      </text>
      <text x="380" y="144" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Multi-vector MaxSim!
      </text>
      <text x="380" y="162" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Pre-computes doc token matrices;
      </text>
      <text x="380" y="178" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        higher RAM, fine-grained lexical match.
      </text>

      {/* Cross-Encoder */}
      <rect x="512" y="16" width="232" height="188" rx="10" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.6" />
      <text x="628" y="38" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        3. Cross-Encoder (Reranker)
      </text>
      <rect x="538" y="54" width="180" height="32" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="628" y="74" textAnchor="middle" fontSize="10" fill="var(--purple)" fontWeight="650">
        Enc([CLS] Q [SEP] D)
      </text>
      <text x="628" y="114" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--purple)">
        MLP(h_[CLS]) → score
      </text>
      <text x="628" y="144" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        Full token-to-token cross-attn!
      </text>
      <text x="628" y="162" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Highest accuracy, CANNOT
      </text>
      <text x="628" y="178" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        pre-compute document embeddings.
      </text>
    </svg>
  );
}

function MrlNestedSvg() {
  return (
    <svg
      viewBox="0 0 760 190"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Matryoshka Representation Learning nested prefixes from 64 dimensions up to 1536 dimensions trained simultaneously"
    >
      <rect x="24" y="22" width="712" height="145" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="380" y="46" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        Matryoshka Representation Learning (MRL): Coarse-to-Fine Nested Vector Packing
      </text>

      {/* Nested prefix bars */}
      <rect x="44" y="66" width="672" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <rect x="44" y="66" width="448" height="36" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <rect x="44" y="66" width="224" height="36" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <rect x="44" y="66" width="112" height="36" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="2" />

      <text x="100" y="88" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">0..64d</text>
      <text x="212" y="88" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">..256d</text>
      <text x="380" y="88" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">..768d</text>
      <text x="604" y="88" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--text-muted)">..1536d (fine tail)</text>

      <text x="100" y="124" textAnchor="middle" fontSize="9.5" fill="var(--ok)">Coarse topic / fast scan</text>
      <text x="212" y="124" textAnchor="middle" fontSize="9.5" fill="var(--accent)">24× smaller index</text>
      <text x="380" y="124" textAnchor="middle" fontSize="9.5" fill="var(--purple)">98% full accuracy</text>
      <text x="604" y="124" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">Fine-grained nuance</text>

      <text x="380" y="152" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Total Loss = ∑_&#123;m ∈ &#123;64,128,256,512,768,1536&#125;&#125; c_m · InfoNCE( L2Norm(z_&#123;1:m&#125;) )
      </text>
    </svg>
  );
}

export const contextualAndModernEmbeddingsTopic: Topic = {
  id: 'contextual-and-matryoshka-embeddings',
  number: '3.3',
  title: 'Contextual Embeddings, Bi-Encoders & Matryoshka (MRL)',
  summary:
    'Resolve polysemy via ELMo and BERT contextual hidden states, contrast Bi-Encoder, Late-Interaction, and Cross-Encoder representations, and scale dense vectors via InfoNCE, E5/BGE prefixes, and Matryoshka truncation.',
  status: 'ready',
  sections: [
    {
      id: 'elmo-bert-biencoder',
      number: '3.3.1',
      title: 'From Static Vectors to ELMo, BERT & Sentence Bi-Encoders',
      depth: 'mechanism',
      summary:
        'Resolving polysemy dynamically per sentence, why raw BERT [CLS] fails without contrastive pooling, and how InfoNCE shapes isotropic sentence vectors.',
      terms: [
        'polysemy',
        'contextual embedding',
        'ELMo',
        'BERT mean pooling',
        'Bi-Encoder',
        'Late Interaction (MaxSim)',
        'InfoNCE contrastive loss',
      ],
      slides: [
        {
          id: 'ctx-motivating-vocab',
          title: 'The Polysemy Ceiling: One Static Vector Cannot Hold Two Meanings',
          subtitle: 'Why "bank" in "river bank" and "bank deposit" need different vectors at inference time.',
          tag: 'Motivation',
          fragments: 2,
          takeaway: 'Static tables give every word type a single compromised vector; contextual encoders compute a fresh token vector conditioned on the entire sentence.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--purple)' }}>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, marginBottom: '0.2rem' }}>
                  Motivating Problem: Averaging Opposite Senses
                </div>
                <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  In Word2Vec and GloVe, <span className="mono">&ldquo;bank&rdquo;</span> has one fixed row. If half its
                  corpus contexts are rivers and half are finance, its vector ends up sitting awkwardly halfway between{' '}
                  <em>mud</em> and <em>mortgage</em>—matching neither cleanly!
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      ELMo (2018) → BERT (2018)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      <li><strong>ELMo:</strong> Combines forward + backward 2-layer BiLSTM hidden states via task-learned layer weights (lower layers = syntax, upper = semantics).</li>
                      <li><strong>BERT:</strong> Deep bidirectional self-attention masked LM; every token attends jointly across left and right context at every layer.</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Sentence Pooling &amp; SBERT (2019)
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      <li><strong>Raw BERT Trap:</strong> Un-tuned BERT <span className="mono">[CLS]</span> or mean-pooled vectors are severely anisotropic and score <em>worse</em> than averaged GloVe on STS!</li>
                      <li><strong>SBERT / SimCSE:</strong> Contrastive fine-tuning + mean pooling aligns sentence cosine directly with semantic similarity.</li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Why did raw BERT perform worse than averaged GloVe on sentence similarity before Sentence-BERT (Reimers
              &amp; Gurevych, 2019)? Because Masked Language Modeling only forces BERT&apos;s output representations to be
              linearly separable for missing-word prediction—it never optimizes cosine distance between two sentences!
            </p>
          ),
        },
        {
          id: 'encoder-family-diagram',
          title: 'Three Dense Interaction Paradigms: Bi-Encoder, Late Interaction, Cross-Encoder',
          subtitle: 'Trading off representation expressiveness against pre-computability.',
          tag: 'Architecture',
          takeaway: 'Bi-Encoders compress a whole passage into 1 vector; ColBERT keeps per-token vectors for MaxSim; Cross-Encoders fuse query+passage via full attention.',
          visual: <EncoderArchitecturesSvg />,
          notes: (
            <p>
              Notice how this complements Information Retrieval (Book #33): here our focus is the{' '}
              <em>representation geometry</em>—how compressing 500 tokens into 1 vector (<span className="mono">Bi-Encoder</span>)
              loses fine-grained entity matching compared to keeping <span className="mono">N × 128</span> token vectors
              (<span className="mono">ColBERT MaxSim</span>), while <span className="mono">Cross-Encoder</span> avoids
              the vector bottleneck entirely at quadratic attention cost.
            </p>
          ),
        },
        {
          id: 'infonce-worked',
          title: 'Contrastive Training: InfoNCE Loss & Temperature τ',
          subtitle: 'How modern bi-encoders push positive pairs together and spread negatives isotropically across the hypersphere.',
          tag: 'Worked Example',
          takeaway: 'InfoNCE pulls positive query-passage cosine up while simultaneously repelling all N-1 in-batch negatives—fixing anisotropy automatically!',
          visual: (
            <div className="panel-box">
              <div className="panel-box-title" style={{ textTransform: 'none', color: 'var(--accent)' }}>
                InfoNCE Contrastive Objective with In-Batch Negatives &amp; Temperature τ
              </div>
              <MathFormula
                display
                tex="\mathcal{L}_{\text{InfoNCE}} = -\log \frac{\exp\big(\cos(\mathbf{q}_i, \mathbf{d}_i^+) / \tau\big)}{\exp\big(\cos(\mathbf{q}_i, \mathbf{d}_i^+) / \tau\big) + \sum_{j \ne i} \exp\big(\cos(\mathbf{q}_i, \mathbf{d}_j^-) / \tau\big)}"
              />
              <div className="lab-grid-2" style={{ marginTop: '0.45rem' }}>
                <div style={{ padding: '0.55rem', background: 'var(--bg-subtle)', borderRadius: 'var(--radius-sm)', fontSize: '0.78rem' }}>
                  <strong>Worked Numerics (τ = 0.05, Batch = 3):</strong>
                  <br />
                  Suppose <span className="mono">cos(q, d⁺) = 0.80</span> and two negatives have{' '}
                  <span className="mono">cos(q, d⁻) = 0.20, 0.10</span>.
                  <br />
                  Scaled logits (<span className="mono">/ 0.05</span>): <span className="mono">[16.0, 4.0, 2.0]</span>.
                  <br />
                  Softmax numerator <span className="mono">e^16 ≈ 8.89×10⁶</span> dominates{' '}
                  <span className="mono">e^4 + e^2 ≈ 62</span> → Loss ≈ <span className="mono">0.000007</span>!
                </div>
                <div style={{ padding: '0.55rem', background: 'var(--bg-subtle)', borderRadius: 'var(--radius-sm)', fontSize: '0.78rem' }}>
                  <strong>Why Temperature τ Matters (Wang &amp; Isola 2020):</strong>
                  <br />
                  Because cosine lies in <span className="mono">[-1, 1]</span>, without <span className="mono">τ ≈ 0.02–0.05</span>{' '}
                  softmax saturates around <span className="mono">e¹ / (e¹ + 100·e⁰) ≈ 2.6%</span>! Small{' '}
                  <span className="mono">τ</span> sharpens hard-negative gradients and enforces <strong>alignment</strong>{' '}
                  + <strong>uniformity</strong> on the hypersphere.
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              Wang &amp; Isola (2020) showed contrastive InfoNCE balances two geometric properties: <strong>alignment</strong>{' '}
              (positives map close together) and <strong>uniformity</strong> (all vectors spread evenly across the unit
              hypersphere, eliminating the anisotropic cone automatically!). Adding <em>hard negatives</em> mined from
              near-miss passages sharpens fine distinctions even further.
            </p>
          ),
        },
        {
          id: 'contextual-check',
          title: 'Retrieval Check: Raw BERT Pooling vs. InfoNCE Bi-Encoders',
          subtitle: 'Identify why contrastive fine-tuning transforms anisotropic hidden states into geometric embeddings.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Why does an off-the-shelf BERT model without contrastive fine-tuning perform poorly when you average its last-layer token vectors and compute cosine similarity?"
              scenario="Comparing pretrained MLM BERT against SimCSE / E5 / BGE on Semantic Textual Similarity (STS)."
              options={[
                {
                  id: 'a',
                  label: 'Because BERT uses WordPiece instead of Byte-Level BPE.',
                  detail: 'Subword algorithm is not the reason cosine collapses.',
                },
                {
                  id: 'b',
                  label: 'Pretrained BERT hidden states suffer from severe anisotropy (collapsing into a narrow cone) and MLM never explicitly trained sentence cosine alignment or hypersphere uniformity.',
                  detail: 'Exact: contrastive InfoNCE fine-tuning enforces alignment of positives and uniformity over negatives.',
                },
                {
                  id: 'c',
                  label: 'Because BERT hidden vectors have dimension 768 which cannot represent cosine angles.',
                  detail: '768 dimensions work great once trained with InfoNCE.',
                },
                {
                  id: 'd',
                  label: 'Because mean pooling always returns the zero vector for sentences over 10 words.',
                  detail: 'False.',
                },
              ]}
              correctId="b"
              explanation="Pretrained MLM BERT was trained to predict masked tokens via linear head logits, producing an anisotropic narrow cone where unrelated sentences still share high cosine similarity. Contrastive InfoNCE training (SBERT, SimCSE, E5, BGE) explicitly pulls positive pairs together while pushing all batch negatives apart across the unit hypersphere."
            />
          ),
          notes: (
            <p>
              Now let&apos;s explore the 2024–2026 standard for modern dense embeddings: instruction-prefixed encoders
              (E5, BGE, LLM-based encoders) and <strong>Matryoshka Representation Learning (MRL)</strong>.
            </p>
          ),
        },
      ],
    },
    {
      id: 'modern-e5-bge-matryoshka',
      number: '3.3.2',
      title: 'Modern Dense Embeddings (E5, BGE) & Matryoshka Representation Learning (MRL)',
      depth: 'sota',
      summary:
        'Asymmetric query/passage instruction prefixes, weakly-supervised + synthetic LLM contrastive training, and nested Matryoshka prefix truncation.',
      terms: [
        'E5 embeddings',
        'BGE / BGE-M3',
        'instruction prefix',
        'Matryoshka Representation Learning (MRL)',
        'two-stage funnel',
      ],
      slides: [
        {
          id: 'mrl-motivating-vocab',
          title: 'Scaling Dense Embeddings: Asymmetric Tasks & The 1536-d Memory Wall',
          subtitle: 'Why modern embedders require task prefixes AND elastic prefix dimensions.',
          tag: 'SOTA Foundations',
          fragments: 2,
          takeaway: 'Modern embedders handle asymmetric retrieval via task prefixes ("query: " vs "passage: ") and solve storage bottlenecks via nested Matryoshka dimensions.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ borderLeft: '4px solid var(--accent)' }}>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, marginBottom: '0.2rem' }}>
                  Two Production Bottlenecks in Dense Vectors
                </div>
                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  1) Symmetric similarity (<em>&ldquo;Are these two tweets duplicates?&rdquo;</em>) vs. asymmetric search
                  (<em>&ldquo;Match a 5-word question to a 300-word Wikipedia answer&rdquo;</em>) require different
                  geometric mappings inside one model.
                  <br />
                  2) Storing 100M vectors at 1536 FP32 dims consumes <strong>614 GB of RAM</strong>—yet truncating a
                  standard 1536-d vector down to 128-d destroys accuracy!
                </p>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      E5, BGE &amp; Instruction-Tuned Encoders
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      <li><strong>Asymmetric Prefixes (E5 / Nomic):</strong> Prepending <span className="mono">&ldquo;query: &rdquo;</span> vs. <span className="mono">&ldquo;passage: &rdquo;</span> (or task instructions like <span className="mono">&ldquo;Instruct: Retrieve...&rdquo;</span>) lets one shared Transformer project queries and documents into compatible subspaces.</li>
                      <li><strong>BGE-M3 &amp; LLM-Embedders:</strong> Unify dense, sparse lexical weights, and multi-vector scoring, or turn decoder LLMs (Mistral/Qwen) into bidirectional embedders via synthetic contrastive data.</li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ height: '100%' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Matryoshka Representation Learning (MRL)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Named after Russian nesting dolls (Kusupati et al., 2022; adopted by OpenAI{' '}
                      <span className="mono">text-embedding-3</span>, Nomic, Jina, BGE): trains every nested prefix{' '}
                      <span className="mono">z_&#123;1:64&#125;, z_&#123;1:128&#125;, …, z_&#123;1:d&#125;</span>{' '}
                      simultaneously so you can slice and re-normalize at inference time with zero retraining!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Without MRL, slicing the first 128 coordinates of a 1536-d vector drops ~90% of semantic signal because
              standard training spreads information uniformly across all 1536 coordinates. MRL packs coarse,
              high-information semantics into the earliest coordinates first!
            </p>
          ),
        },
        {
          id: 'mrl-diagram-loss',
          title: 'Inside Matryoshka Representation Learning (MRL)',
          subtitle: 'Summed multi-scale InfoNCE losses force coarse-to-fine coordinate ordering.',
          tag: 'Mechanism',
          takeaway: 'Always L2-normalize z_{1:m} AFTER slicing the prefix—not before—because a unit vector in 1536d does not have unit norm in its first 128d.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <MrlNestedSvg />
              <Callout kind="invariant" title="Critical Implementation Detail: Slice First, Then L2-Normalize">
                If <span className="mono">‖z_&#123;1:1536&#125;‖₂ = 1.0</span>, slicing <span className="mono">z_&#123;1:128&#125;</span>{' '}
                leaves norm <span className="mono">&lt; 1.0</span> varying across documents. Always run{' '}
                <span className="mono">v = z[:m] / np.linalg.norm(z[:m])</span> after slicing when using dot-product
                similarity!
              </Callout>
            </div>
          ),
          notes: (
            <p>
              Notice the training compute bonus of MRL: computing the extra losses at <span className="mono">m = 64, 128, 256, 512</span>{' '}
              costs almost nothing because the Transformer forward pass runs only <em>once</em> to produce{' '}
              <span className="mono">z</span>; only the cheap final dot-product head runs per nesting level!
            </p>
          ),
          references: [
            {
              label: 'Matryoshka Representation Learning',
              authors: 'Aditya Kusupati, Gantavya Bhatt, Aniket Rege, Matthew Wallingford, Ali Farhadi, et al.',
              venue: 'NeurIPS',
              year: 2022,
              note: 'Introduced nested multi-granularity prefix optimization for adaptive compute/storage.',
            },
          ],
        },
        {
          id: 'word2vec-mrl-lab-slide',
          title: 'Interactive Lab: Anisotropy Cone & Matryoshka Prefix Slicing',
          subtitle: 'Explore 3CosAdd vector analogies, cosine cone drift, and MRL dimension truncation tradeoffs.',
          tag: 'Interactive Lab',
          takeaway: 'Observe how mean drift inflates unrelated cosines while MRL preserves ~95%+ NDCG@10 at 6× smaller vector dimensions.',
          visual: <Word2VecMatryoshkaLab />,
          notes: (
            <p>
              Test both tabs: in Tab 1, slide the mean drift <span className="mono">μ</span> from <span className="mono">0</span>{' '}
              to <span className="mono">3.0</span> and watch <span className="mono">cos(king, apple)</span> jump while
              the true analogy <span className="mono">queen</span> gets drowned out. In Tab 2, compare MRL vs. standard
              slicing at <span className="mono">128d</span> and <span className="mono">64d</span>.
            </p>
          ),
        },
        {
          id: 'mrl-production-triage',
          title: 'Staff Production Triage: 2-Stage Funnels & Prefix Drift Bugs',
          subtitle: 'Deploying dense embeddings safely in high-throughput production pipelines.',
          tag: 'Production',
          takeaway: 'Pair 64d/128d MRL coarse candidate scanning in RAM with 768d/1536d exact rescoring, and pin exact model+prefix versions in vector metadata.',
          visual: (
            <div className="lab-grid-2">
              <Callout kind="production" title="2-Stage Adaptive Matryoshka Funnel">
                <p style={{ margin: 0, fontSize: '0.8rem', lineHeight: 1.55 }}>
                  Instead of storing 614 GB of 1536-d vectors in RAM, store only <strong>128-d (or binary-quantized 64-d)</strong>{' '}
                  MRL prefixes in memory (~25–50 GB) for fast approximate top-500 shortlist generation, then fetch the
                  full 1536-d vectors from NVMe/SSD to rescore the top-500 to exact full-dimension precision!
                </p>
              </Callout>
              <Callout kind="pitfall" title="Silent Prefix Mismatch &amp; Model-Version Mixing">
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', lineHeight: 1.55 }}>
                  <li>
                    <strong>Missing Prefix:</strong> Forgetting <span className="mono">&ldquo;query: &rdquo;</span> on E5
                    queries while documents were indexed with <span className="mono">&ldquo;passage: &rdquo;</span>{' '}
                    quietly drops recall by 8–15 points with zero runtime error!
                  </li>
                  <li>
                    <strong>Cross-Version Mixing:</strong> Never compare <span className="mono">e5-v1</span> queries
                    against <span className="mono">e5-v2</span> vectors—embedding coordinate rotations are incompatible!
                  </li>
                </ul>
              </Callout>
            </div>
          ),
          notes: (
            <p>
              Chapter 3 turned tokens into rich dense vectors. Chapter 4 tackles explicit grammatical structure and
              discrete sequence decisions: <strong>Context-Free Grammars (CKY)</strong>, <strong>Dependency Parsing</strong>,{' '}
              <strong>Viterbi &amp; Linear-Chain CRFs</strong>, and <strong>Coreference / SRL</strong>.
            </p>
          ),
        },
      ],
    },
  ],
};
