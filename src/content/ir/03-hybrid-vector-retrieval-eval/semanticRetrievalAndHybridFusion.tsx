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

function VocabularyMismatchSvg() {
  return (
    <svg
      viewBox="0 0 840 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of lexical BM25 exact matching failing on synonyms versus dense semantic vectors missing exact identifier anchors"
    >
      <defs>
        <marker id="ir3-vm-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
        <marker id="ir3-vm-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Lexical BM25 */}
      <rect x="12" y="10" width="398" height="216" rx="10" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.6" />
      <text x="28" y="34" fontSize="11.8" fontWeight="700" fill="var(--warn)">
        A. Lexical Exact Match (Okapi BM25): Zero Recall on Synonyms
      </text>
      <text x="28" y="52" fontSize="10" fill="var(--text-muted)">
        Inverted indexes require identical stemmed tokens between Query and Document
      </text>

      <rect x="28" y="68" width="164" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="110" y="87" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Query: &quot;car battery&quot;
      </text>
      <text x="110" y="103" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        tokens: [car, batteri]
      </text>

      <rect x="228" y="68" width="166" height="44" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="311" y="87" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Doc: &quot;electric pack&quot;
      </text>
      <text x="311" y="103" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--danger)">
        BM25 = 0.00 (0 overlap!)
      </text>

      <line x1="194" y1="90" x2="224" y2="90" stroke="var(--warn)" strokeWidth="1.8" strokeDasharray="3 3" markerEnd="url(#ir3-vm-warn)" />

      <rect x="28" y="128" width="366" height="82" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="44" y="149" fontSize="10.4" fontWeight="700" fill="var(--ok)">
        Where Lexical Shines: Exact Codes &amp; Rare Tokens
      </text>
      <text x="44" y="168" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Query: &quot;ERR_503_TIMEOUT&quot; or &quot;SKU-9941B&quot;
      </text>
      <text x="44" y="186" fontSize="9.6" fill="var(--text-secondary)">
        Inverse Document Frequency (IDF) gives pin-point exact lookup!
      </text>

      {/* Right: Dense Semantic */}
      <rect x="430" y="10" width="398" height="216" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.6" />
      <text x="446" y="34" fontSize="11.8" fontWeight="700" fill="var(--accent)">
        B. Dense Embedding Space (R^768): Semantic Geometry
      </text>
      <text x="446" y="52" fontSize="10" fill="var(--text-muted)">
        Neural encoders map paraphrases onto nearby unit-hypersphere vectors
      </text>

      <rect x="446" y="68" width="166" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="529" y="87" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        q(&quot;car battery&quot;)
      </text>
      <text x="529" y="103" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        [-0.14, +0.82, ...]
      </text>

      <rect x="646" y="68" width="166" height="44" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="729" y="87" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        d(&quot;electric pack&quot;)
      </text>
      <text x="729" y="103" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">
        cos(q, d) = 0.87!
      </text>

      <line x1="614" y1="90" x2="642" y2="90" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#ir3-vm-ok)" />

      <rect x="446" y="128" width="366" height="82" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="462" y="149" fontSize="10.4" fontWeight="700" fill="var(--danger)">
        Where Dense Embeddings Fail: Unseen IDs &amp; Subwords
      </text>
      <text x="462" y="168" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        &quot;SKU-9941B&quot; vs &quot;SKU-9941C&quot; -&gt; Out-of-Vocabulary (OOV) blur!
      </text>
      <text x="462" y="186" fontSize="9.6" fill="var(--text-secondary)">
        Subword tokenizers collapse distinct serial numbers into close vectors
      </text>
    </svg>
  );
}

function BiVsCrossEncoderSvg() {
  return (
    <svg
      viewBox="0 0 840 246"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Architectural contrast between Bi-Encoder independent vector encoding with O(1) HNSW ANN lookup and Cross-Encoder joint attention requiring O(N) forward passes"
    >
      <defs>
        <marker id="ir3-bc-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="ir3-bc-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Left: Bi-Encoder */}
      <rect x="12" y="10" width="398" height="226" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="28" y="34" fontSize="11.8" fontWeight="700" fill="var(--ok)">
        A. Bi-Encoder (Siamese): O(1) ANN Lookup
      </text>
      <text x="28" y="52" fontSize="10" fill="var(--text-muted)">
        Encodes Query Q and Document D independently into single vectors
      </text>

      <rect x="28" y="68" width="144" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="100" y="87" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        BERT_q(Q) -&gt; q
      </text>
      <text x="100" y="103" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        1 forward pass / query
      </text>

      <rect x="28" y="124" width="144" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="100" y="143" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        BERT_d(D) -&gt; d
      </text>
      <text x="100" y="159" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Precomputed offline!
      </text>

      <line x1="174" y1="90" x2="216" y2="112" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#ir3-bc-ok)" />
      <line x1="174" y1="146" x2="216" y2="122" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#ir3-bc-ok)" />

      <rect x="222" y="86" width="172" height="64" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="308" y="108" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        cos(q, d) via HNSW
      </text>
      <text x="308" y="126" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        ~4-8 ms for 10M docs
      </text>
      <text x="308" y="141" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Sub-linear graph hops
      </text>

      <rect x="28" y="180" width="366" height="42" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="211" y="205" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--warn)">
        Bottleneck: 768 floats must summarize entire doc before seeing Q
      </text>

      {/* Right: Cross-Encoder */}
      <rect x="430" y="10" width="398" height="226" rx="10" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.6" />
      <text x="446" y="34" fontSize="11.8" fontWeight="700" fill="var(--warn)">
        B. Cross-Encoder: O(N) Joint Cross-Attention
      </text>
      <text x="446" y="52" fontSize="10" fill="var(--text-muted)">
        Concatenates Q and D together inside all 12 Transformer layers
      </text>

      <rect x="446" y="68" width="366" height="36" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="629" y="90" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Input: [CLS] Q tokens [SEP] D tokens [SEP]
      </text>

      <line x1="629" y1="104" x2="629" y2="122" stroke="var(--warn)" strokeWidth="1.8" markerEnd="url(#ir3-bc-warn)" />

      <rect x="446" y="126" width="366" height="42" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="629" y="145" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        All-to-All Self-Attention (q_i attends to d_j)
      </text>
      <text x="629" y="160" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Cannot precompute D! Must re-run full Transformer per (Q, D) pair
      </text>

      <rect x="446" y="180" width="366" height="42" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="629" y="205" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--danger)">
        Cost: 10M docs x 0.35 ms = ~3,500 seconds per query!
      </text>
    </svg>
  );
}

function ScoreScaleMismatchSvg() {
  return (
    <svg
      viewBox="0 0 840 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Illustration of score scale mismatch where unbounded Okapi BM25 scores overwhelm narrow dense cosine similarities and per-query Min-Max normalization amplifies noise"
    >
      <rect x="12" y="10" width="816" height="216" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="34" fontSize="11.8" fontWeight="700" fill="var(--text)">
        Why Raw Score Addition &amp; Per-Query Min-Max Normalization Break Hybrid Search
      </text>

      {/* Left: Scale gap */}
      <rect x="28" y="50" width="382" height="160" rx="8" fill="var(--bg-subtle)" stroke="var(--danger-border)" />
      <text x="44" y="72" fontSize="11" fontWeight="700" fill="var(--danger)">
        1. Uncalibrated Magnitude Gap (30x-50x Ratio)
      </text>
      <text x="44" y="96" fontSize="10" fontFamily="var(--font-mono)" fill="var(--warn)">
        BM25 range: [0.0, 42.8] (skewed IDF tail)
      </text>
      <rect x="44" y="104" width="340" height="14" rx="3" fill="var(--warn)" />
      <text x="44" y="140" fontSize="10" fontFamily="var(--font-mono)" fill="var(--accent)">
        HNSW cosine: [0.72, 0.89] (spread = 0.17!)
      </text>
      <rect x="44" y="148" width="24" height="14" rx="3" fill="var(--accent)" />
      <text x="44" y="184" fontSize="9.8" fill="var(--text-secondary)">
        0.5*BM25 + 0.5*Cosine degenerates into pure BM25!
      </text>
      <text x="44" y="200" fontSize="9.6" fill="var(--text-muted)">
        Cosine deltas (+/-0.05) vanish beneath BM25 jumps (+/-12.0)
      </text>

      {/* Right: Min-Max noise trap */}
      <rect x="430" y="50" width="382" height="160" rx="8" fill="var(--bg-subtle)" stroke="var(--warn-border)" />
      <text x="446" y="72" fontSize="11" fontWeight="700" fill="var(--warn)">
        2. Per-Query Min-Max Amplification Trap
      </text>
      <text x="446" y="96" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Query has 0 lexical hits -&gt; BM25 returns junk [0.11 .. 0.14]
      </text>
      <rect x="446" y="108" width="350" height="30" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="621" y="127" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Min-Max(0.14) stretches noise -&gt; 1.000!
      </text>
      <text x="446" y="162" fontSize="9.8" fill="var(--text-secondary)">
        Stretching tiny irrelevant scores to [0, 1] injects random
      </text>
      <text x="446" y="178" fontSize="9.8" fill="var(--text-secondary)">
        noise at full weight into the fused top-K heap!
      </text>
      <text x="446" y="198" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        Fix: Rank-based Reciprocal Rank Fusion (RRF)!
      </text>
    </svg>
  );
}

const RRF_PYTHON_CODE = `from collections import defaultdict

def reciprocal_rank_fusion(
    ranked_lists: list[list[str]],
    k: int = 60,
    top_k: int = 10,
) -> list[tuple[str, float]]:
    """Merge multiple ranked docID lists using Cormack et al. (2009) RRF."""
    scores: dict[str, float] = defaultdict(float)

    for doc_list in ranked_lists:
        for rank_idx, doc_id in enumerate(doc_list):
            rank = rank_idx + 1  # 1-indexed rank: #1 -> 1/(k+1)
            scores[doc_id] += 1.0 / (k + rank)

    # Sort descending by fused RRF score; tie-break deterministically by doc_id
    fused = sorted(scores.items(), key=lambda item: (-item[1], item[0]))
    return fused[:top_k]`;

export const semanticRetrievalAndHybridFusionTopic: Topic = {
  id: 'semantic-retrieval-and-hybrid-fusion',
  number: '8.1',
  title: 'Semantic Embeddings, Reranking Funnels & Hybrid Fusion',
  summary:
    'Bridge vocabulary mismatch with dense Bi-Encoders and Hierarchical Navigable Small World (HNSW) Approximate Nearest Neighbor (ANN) search, bound tail latency via multi-stage Cross-Encoder funnels, and fuse lexical BM25 + dense lists cleanly using Reciprocal Rank Fusion (RRF).',
  status: 'ready',
  sections: [
    {
      id: 'vocabulary-mismatch-and-reranking-funnels',
      number: '8.1.1',
      title: 'Vocabulary Mismatch, Bi-Encoders & Cross-Encoders',
      depth: 'concept',
      summary:
        'Contrast exact-match lexical blind spots with dense embedding tradeoffs, dissect Bi-Encoder O(1) ANN vs. Cross-Encoder O(N) attention, and design multi-stage cascades.',
      prerequisites: [
        'ir-02-bm25-wand (Okapi BM25 scoring & Block-Max WAND exact pruning)',
        'ir-08-corpus-stats-ql (Chapter 4: Corpus Stats, Dirichlet Query Likelihood & RM3)',
        'ir-07-index-construction (Chapter 5: SPIMI, LSM Segments & Distributed Scatter–Gather)',
        'ir-05-crawling-pagerank & ir-06-query-ltr (Chapters 6–7: Link authority, Query Understanding & Multi-Stage LTR Funnels)',
      ],
      terms: [
        'Vocabulary Mismatch',
        'Bi-Encoder / Dense Retrieval',
        'Cross-Encoder',
        'Multi-Stage Retrieval Funnel',
      ],
      slides: [
        {
          id: 'vocabulary-mismatch-problem',
          title: 'Why Lexical Search Fails: Vocabulary Mismatch & Exact-Anchor Tradeoffs',
          subtitle:
            'Okapi Best Matching 25 (BM25) misses synonyms and Out-of-Vocabulary (OOV) paraphrases, while dense vectors blur exact codes',
          tag: 'Concept · Semantic Gap',
          fragments: 2,
          takeaway:
            'Lexical BM25 gives exact precision on rare codes and identifiers, whereas dense embeddings bridge synonymy and conceptual phrasing.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <VocabularyMismatchSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Synonymy &amp; Polysemy Limits</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Even with stemming, inverted indexes assign zero overlap between <code>&quot;car battery&quot;</code>{' '}
                      and <code>&quot;electric pack&quot;</code> (Furnas et al., 1987). Conversely, polysemous words like{' '}
                      <code>&quot;apple&quot;</code> collide across fruit and hardware contexts without contextualized
                      embeddings.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Dense Embeddings &amp; OOV Anchors
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Compressing a document into a single 768-dimensional vector captures intent—yet struggles on unseen
                      Stock Keeping Unit (<code>SKU</code>) codes (<code>SKU-9941B</code> vs. <code>SKU-9941C</code>)
                      and rare acronyms that subword tokenizers fragment into generic pieces.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Neither lexical nor dense retrieval dominates every query slice. Lexical <strong>Okapi BM25</strong>{' '}
                excels on navigational queries, exact error strings, part numbers, and rare entities; dense neural
                models excel on paraphrases, questions, and cross-lingual conceptual similarity.
              </p>
              <Callout kind="invariant" title="Complementary Failure Modes">
                Treat lexical and dense search as orthogonal signals: exact tokens anchor precision, while semantic
                embeddings rescue recall when query and document share zero surface words.
              </Callout>
            </>
          ),
          terms: ['Vocabulary Mismatch'],
          references: [
            {
              label: 'The Vocabulary Problem in Human-System Communication',
              authors: 'Furnas, G. W., Landauer, T. K., Gomez, L. M., & Dumais, S. T.',
              venue: 'Communications of the ACM, 30(11), pp. 964–971',
              year: 1987,
            },
            {
              label: 'Dense Passage Retrieval for Open-Domain Question Answering',
              authors: 'Karpukhin, V., Oguz, B., Min, S., Lewis, P., Wu, L., Edunov, S., Chen, D., & Yih, W.',
              venue: 'Proceedings of EMNLP, pp. 6769–6781',
              year: 2020,
            },
          ],
        },
        {
          id: 'bi-encoder-vs-cross-encoder',
          title: 'Bi-Encoders vs. Cross-Encoders: O(1) ANN vs. O(N) Interaction',
          subtitle:
            'Hierarchical Navigable Small World (HNSW) Approximate Nearest Neighbor (ANN) search scales sub-linearly, while Bidirectional Encoder Representations from Transformers (BERT) cross-attention catches fine semantics',
          tag: 'Concept · Neural Architectures',
          fragments: 2,
          takeaway:
            'Bi-Encoders decouple Q and D for O(1)-style HNSW retrieval at the cost of an information bottleneck; Cross-Encoders run full token cross-attention at prohibitive O(N) query cost.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <BiVsCrossEncoderSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Bi-Encoder Information Bottleneck</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Because document vectors <MathFormula tex="E_d(D)" /> are frozen offline, the model must pack every
                      possible future query nuance into 768 floats. Negation (<code>&quot;not a bug&quot;</code>) and
                      multi-hop constraints suffer without query-document token interaction.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Cross-Encoder Compute Wall
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Jointly encoding <code>[CLS] Q [SEP] D [SEP]</code> lets every query token attend to every document
                      token across all Transformer layers—delivering top accuracy, but requiring <MathFormula tex="O(N)" />{' '}
                      neural forward passes per query!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              In an <strong>HNSW</strong> index, querying a 10M-vector corpus visits only a tiny fraction of graph edges
              using precomputed dot products, achieving sub-10 ms 99th-percentile (<code>p99</code>) latency. By contrast,
              evaluating a Cross-Encoder on 10M documents takes hours per query—forcing systems to restrict Cross-Encoders
              to small candidate sets.
            </p>
          ),
          terms: ['Bi-Encoder / Dense Retrieval', 'Cross-Encoder'],
          references: [
            {
              label: 'Sentence-BERT: Sentence Embeddings using Siamese BERT-Networks',
              authors: 'Reimers, N., & Gurevych, I.',
              venue: 'Proceedings of EMNLP-IJCNLP, pp. 3982–3992',
              year: 2019,
            },
            {
              label: 'Passage Re-ranking with BERT',
              authors: 'Nogueira, R., & Cho, K.',
              venue: 'arXiv:1901.04085',
              year: 2019,
            },
          ],
        },
        {
          id: 'multi-stage-reranking-waterfall',
          title: 'Multi-Stage Retrieval Funnel: Composing Recall & Precision',
          subtitle:
            'Cascading lexical + ANN recall, lightweight reranking, and Graphics Processing Unit (GPU) Cross-Encoder scoring under a 50 ms Service-Level Agreement (SLA)',
          tag: 'Concept · Cascade Architecture',
          fragments: 2,
          takeaway:
            'Multi-stage funnels compress 10M corpus candidates by 100,000x so expensive GPU Cross-Encoders only score the top 50–100 survivors.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Candidates Evaluated & Compute Budget Across a 10M-Doc Search Funnel (50 ms SLA)"
                defaultScale="log"
                items={[
                  {
                    label: 'Stage 0: Full Corpus',
                    sublabel: 'Exhaustive Cross-Encoder infeasible (~3,500 s)',
                    value: 10_000_000,
                    displayValue: '10,000,000 docs',
                    tone: 'danger',
                  },
                  {
                    label: 'Stage 1: BM25 + HNSW Recall',
                    sublabel: 'Inverted Block-Max WAND + HNSW ANN (~8 ms)',
                    value: 1_000,
                    displayValue: '1,000 candidates',
                    tone: 'accent',
                  },
                  {
                    label: 'Stage 2: Lightweight Rerank',
                    sublabel: 'Late Interaction or Gradient Boosted Decision Trees (GBDT) (~10 ms)',
                    value: 100,
                    displayValue: '100 candidates',
                    tone: 'purple',
                  },
                  {
                    label: 'Stage 3: Cross-Encoder GPU',
                    sublabel: 'Full Transformer cross-attention (~28 ms)',
                    value: 10,
                    displayValue: 'Top-10 Results',
                    tone: 'ok',
                  },
                ]}
                footnote="Log10 scale shows the 100,000x funnel reduction between raw corpus size and Stage-3 GPU reranking."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Recall Ceiling Invariant</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A Stage-3 Cross-Encoder can only reorder candidates surviving Stage 1. Missing a true hit in
                      Stage 1 caps final recall permanently—which is why combining sparse + dense Stage-1 retrieval
                      matters.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Batching &amp; Dynamic Depth
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Gradient Boosted Decision Trees (<code>GBDT</code>) or distilled Cross-Encoders batch 50–100{' '}
                      <code>(Q, D)</code> pairs on one GPU pass (~25–35 ms), fitting comfortably inside interactive{' '}
                      <code>50 ms</code> search SLAs.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <Callout kind="production" title="Truncated Stage-3 Budgets">
              Production search systems tune Stage-1 cutoff <MathFormula tex="K_1" /> (e.g., top-500 or top-1,000) against
              GPU batch latency: raising <MathFormula tex="K_1" /> improves recall ceiling smoothly while GPU batch cost
              scales linearly with reranked candidates and sequence length.
            </Callout>
          ),
          terms: ['Multi-Stage Retrieval Funnel'],
          references: [
            {
              label: 'High Accuracy Retrieval with Multiple Nested Ranker',
              authors: 'Matveeva, I., Burges, C., Burkard, T., Laucius, A., & Wong, L.',
              venue: 'Proceedings of ACM SIGIR, pp. 437–444',
              year: 2006,
            },
            {
              label: 'Pretrained Transformers for Text Ranking: BERT and Beyond',
              authors: 'Lin, J., Nogueira, R., & Yates, A.',
              venue: 'Synthesis Lectures on Human Language Technologies, Morgan & Claypool',
              year: 2021,
            },
          ],
        },
        {
          id: 'check-bi-vs-cross-encoder',
          title: 'Diagnostic Check: Bi-Encoder ANN vs. Cross-Encoder Funnels',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.1.1',
          fragments: 0,
          takeaway:
            'Bi-Encoders enable O(1)-style HNSW recall via precomputed vectors, while Cross-Encoders must be scoped to top-K funnel survivors due to O(N) joint attention.',
          visual: (
            <CheckQuestion
              scenario="A search platform indexes 20M technical docs with a 60 ms 99th-percentile (p99) latency SLA. Users report that dense Bi-Encoder search misses exact error codes ('ERR_TLS_13') and struggles with negation ('disable cache, do not purge'), while running a Cross-Encoder on 20M docs times out."
              prompt="Which architectural change resolves both exact-code recall and negation precision within the 60 ms SLA?"
              options={[
                {
                  id: 'a',
                  label: 'Fuse Stage-1 BM25 + HNSW ANN top-100, then rerank those 100 candidates with a GPU Cross-Encoder',
                  detail: 'Hybrid Stage 1 recovers exact codes + paraphrases, and Stage 2 applies joint attention cheaply.',
                },
                {
                  id: 'b',
                  label: 'Precompute Cross-Encoder document vectors offline so HNSW queries run in O(1) graph hops',
                  detail: 'Cross-Encoders concatenate Q and D jointly and cannot precompute document vectors offline.',
                },
                {
                  id: 'c',
                  label: 'Increase Bi-Encoder embedding dimension from 768 to 4,096 to capture full token attention',
                  detail: 'Larger single vectors still pool tokens independently without query-document cross-attention.',
                },
                {
                  id: 'd',
                  label: 'Replace HNSW with exhaustive linear Cross-Encoder scans batched across 8 CPUs per query',
                  detail: 'Running Transformer cross-attention over 20M documents remains orders of magnitude over 60 ms.',
                },
              ]}
              correctId="a"
              explanation="Combining Okapi BM25 with Bi-Encoder HNSW in Stage 1 captures both exact identifiers ('ERR_TLS_13') and paraphrases in ~8 ms. Reranking only the top-100 fused candidates on a GPU Cross-Encoder resolves fine negation ('disable' vs 'purge') in ~30 ms—staying safely inside the 60 ms SLA."
            />
          ),
          notes: (
            <p>
              Notice why option B is a classic architectural misconception: Cross-Encoders fuse query and document tokens
              at layer 1 via self-attention, so offline precomputation of <MathFormula tex="E_d(D)" /> is structurally
              impossible.
            </p>
          ),
        },
      ],
    },
    {
      id: 'hybrid-retrieval-and-rrf',
      number: '8.1.2',
      title: 'Hybrid Retrieval & Reciprocal Rank Fusion (RRF)',
      depth: 'mechanism',
      summary:
        'Diagnose score-scale incompatibility between unbounded BM25 and bounded cosine similarity, derive Cormack et al. (2009) Reciprocal Rank Fusion (RRF), and implement rank fusion cleanly.',
      prerequisites: ['Section 8.1.1 (Hybrid lexical + dense candidate generation)'],
      terms: [
        'Score-Scale Incompatibility',
        'Reciprocal Rank Fusion (RRF)',
        'Convex Combination (CC)',
      ],
      slides: [
        {
          id: 'score-scale-incompatibility-trap',
          title: 'Why Naive Score Blending Fails: Scale & Distribution Mismatch',
          subtitle:
            'Unbounded Okapi BM25 scores and narrow dense cosine distributions break weighted addition and Min-Max normalization',
          tag: 'Mechanism · Fusion Pitfalls',
          fragments: 2,
          takeaway:
            'Raw BM25 scores span [0, 40+] with heavy IDF tails while dense cosines sit inside [0.7, 0.9]; naive blending or per-query Min-Max amplification corrupts fused rankings.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ScoreScaleMismatchSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Heavy Tail vs. Concentrated Cosine</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Because Okapi BM25 sums unbounded <MathFormula tex="\text{IDF}(t)" /> weights across query terms,
                      scores vary widely across queries (e.g., <code>4.2</code> to <code>42.8</code>). Meanwhile,
                      high-dimensional cosine similarities cluster in a narrow band like <code>[0.72, 0.89]</code>.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Why Per-Query Min-Max Fails
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Normalizing each query&apos;s top-K to <code>[0, 1]</code> breaks when one retriever returns
                      zero relevant hits: stretching tiny noise <code>[0.11, 0.14]</code> to <code>[0, 1]</code> promotes
                      junk to score <code>1.0</code>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              Even if you tune a static linear weight <MathFormula tex="\alpha" /> on Monday&apos;s queries, swapping the
              embedding model or changing query length shifts both Cumulative Distribution Functions (<code>CDF</code>),
              silently invalidating <MathFormula tex="\alpha" />.
            </p>
          ),
          terms: ['Score-Scale Incompatibility'],
          references: [
            {
              label: 'Reciprocal Rank Fusion Outperforms Condorcet and Individual Rank Learning Methods',
              authors: 'Cormack, G. V., Clarke, C. L. A., & Buettcher, S.',
              venue: 'Proceedings of the 32nd ACM SIGIR, pp. 758–759',
              year: 2009,
            },
            {
              label: 'An Analysis of Fusion Functions for Hybrid Retrieval',
              authors: 'Bruch, S., Gai, S., & Ingber, A.',
              venue: 'ACM Transactions on Information Systems (TOIS), 42(1), Article 20',
              year: 2023,
            },
          ],
        },
        {
          id: 'rrf-derivation-and-invariance',
          title: 'Reciprocal Rank Fusion (RRF): Rank-Only Consensus & Scale Invariance',
          subtitle:
            'Transforming raw retriever scores into damped reciprocal ranks 1 / (k + r) with smoothing constant k = 60',
          tag: 'Mechanism · Formal Derivation',
          fragments: 2,
          takeaway:
            'RRF discards raw score magnitudes completely and rewards documents appearing consistently near the top of multiple retrievers, with k=60 preventing Rank-1 outliers from dominating.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Deriving Reciprocal Rank Fusion (RRF, Cormack et al., 2009)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Replace Raw Scores with Ordinal Ranks',
                    tex: 'r_i(d) = \\text{rank of } d \\text{ in retriever } i \\in \\{1, 2, \\dots, M\\}',
                    note: 'Any strictly monotonic rescaling of raw BM25 or cosine scores leaves r_i(d) unchanged -> 100% scale-invariant.',
                  },
                  {
                    label: 'Apply Damped Reciprocal Decay (k = 60)',
                    tex: '\\text{contrib}_i(d) = \\begin{cases} \\frac{1}{k + r_i(d)} & \\text{if } d \\in \\text{Top-}M_i \\\\ 0 & \\text{otherwise} \\end{cases}, \\quad k = 60',
                    note: 'Without k (i.e., k=0), rank #1 (1.0) is 2x rank #2 (0.5). Setting k=60 smooths #1 (0.01639) vs #2 (0.01613).',
                  },
                  {
                    label: 'Sum Across All Retrievers R',
                    tex: '\\text{RRF}(d) = \\sum_{i \\in \\mathcal{R}} \\frac{1}{60 + r_i(d)}',
                    note: 'Absent documents contribute 0 (no penalty imputation needed). Consensus across BM25 + HNSW doubles the numerator.',
                  },
                  {
                    label: 'Consensus Beats Single-List Rank-1',
                    tex: '\\text{RRF}(r_1{=}2, r_2{=}3) = \\frac{1}{62} + \\frac{1}{63} = 0.0320 \\;>\\; \\text{RRF}(r_1{=}1, \\varnothing) = \\frac{1}{61} = 0.0164',
                    note: 'A document ranked #2 in BM25 and #3 in HNSW nearly doubles any single-retriever Rank-1 hit!',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Why k = 60 Works Across Domains</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Cormack et al. (2009) showed <code>k = 60</code> dampens noisy rank-1 vs. rank-2 swaps while still
                      decisively separating top-10 matches from rank-100 tail candidates—without requiring any labeled
                      training data!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      When Convex Combination (CC) Beats RRF
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Bruch et al. (2023) proved that when you have in-domain validation data to calibrate corpus-wide
                      min/max bounds, tuned weighted <strong>Convex Combination (<code>CC</code>)</strong> preserves
                      confidence gaps that pure rank-only RRF discards.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <Callout kind="research" title="RRF vs. Calibrated Convex Combination">
              Use <strong>RRF</strong> as your zero-tuning default whenever launching hybrid search or combining
              uncalibrated retrievers; upgrade to calibrated <strong>Convex Combination</strong> once you have labeled
              in-domain queries to fit normalization quantiles and <MathFormula tex="\alpha" />.
            </Callout>
          ),
          terms: ['Reciprocal Rank Fusion (RRF)', 'Convex Combination (CC)'],
          references: [
            {
              label: 'Reciprocal Rank Fusion Outperforms Condorcet and Individual Rank Learning Methods',
              authors: 'Cormack, G. V., Clarke, C. L. A., & Buettcher, S.',
              venue: 'Proceedings of the 32nd ACM SIGIR, pp. 758–759',
              year: 2009,
            },
            {
              label: 'An Analysis of Fusion Functions for Hybrid Retrieval',
              authors: 'Bruch, S., Gai, S., & Ingber, A.',
              venue: 'ACM Transactions on Information Systems (TOIS), 42(1), Article 20',
              year: 2023,
            },
          ],
        },
        {
          id: 'rrf-python-code-walkthrough',
          title: 'Implementing Hybrid BM25 + HNSW Reciprocal Rank Fusion (RRF)',
          subtitle:
            'Merging sparse lexical and dense vector candidate lists in O(|R| · M) accumulation time with deterministic tie-breaking',
          tag: 'Mechanism · Code Walkthrough',
          fragments: 0,
          takeaway:
            'RRF runs in O(|R| · M) hash accumulation plus O(U log U) sorting over U unique candidates, ignoring missing docs cleanly.',
          visual: (
            <CodeWalkthrough
              title="Reciprocal Rank Fusion (RRF) Scorer"
              filename="hybrid_rrf.py"
              language="python"
              code={RRF_PYTHON_CODE}
              steps={[
                {
                  title: 'Initialize Sparse Accumulator Map',
                  lines: [3, 4, 5, 6, 7, 8],
                  tag: 'Input & State',
                  explanation:
                    'Accept any number of pre-sorted docID lists (e.g., BM25 top-500 and HNSW top-500) and accumulate floating-point RRF sums keyed by doc_id.',
                },
                {
                  title: 'Accumulate 1 / (k + rank) Per List',
                  lines: [10, 11, 12, 13],
                  tag: 'Scale-Invariant Sum',
                  explanation:
                    'Convert 0-based enumeration to 1-indexed rank (1, 2, ...). Documents absent from a list simply receive zero contribution from that retriever.',
                },
                {
                  title: 'Deterministic Sort & Top-K Truncation',
                  lines: [15, 16, 17],
                  tag: 'Tie-Breaking',
                  explanation:
                    'Sort descending by fused score and break exact ties (such as two single-list rank-1 docs both scoring 1/61) deterministically by doc_id.',
                },
              ]}
            />
          ),
          notes: (
            <p>
              In production pipelines (e.g., OpenSearch or PostgreSQL <code>pgvector</code> + full-text hybrid queries),
              over-fetch <MathFormula tex="M \ge 5 \cdot K" /> candidates per branch before applying RRF so dual-consensus
              items sitting around rank 15–40 in each branch still enter the intersection!
            </p>
          ),
          references: [
            {
              label: 'Reciprocal Rank Fusion Outperforms Condorcet and Individual Rank Learning Methods',
              authors: 'Cormack, G. V., Clarke, C. L. A., & Buettcher, S.',
              venue: 'Proceedings of the 32nd ACM SIGIR, pp. 758–759',
              year: 2009,
            },
          ],
        },
        {
          id: 'check-hybrid-rrf',
          title: 'Diagnostic Check: Hybrid Scale Bias & Reciprocal Rank Fusion',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.1.2',
          fragments: 0,
          takeaway:
            'RRF is invariant to affine score scaling and promotes documents ranked strongly by both BM25 and HNSW over single-retriever outliers.',
          visual: (
            <CheckQuestion
              scenario="A hybrid retriever runs Okapi BM25 and HNSW cosine search with RRF (k=60). Doc A is BM25 rank #1 (raw score 38.0) and outside HNSW top-100. Doc B is HNSW rank #1 (cosine 0.91) and outside BM25 top-100. Doc C is BM25 rank #4 (score 14.2) and HNSW rank #5 (cosine 0.83)."
              prompt="Which document ranks #1 after Reciprocal Rank Fusion (k=60), and what happens if all BM25 scores are multiplied by 10x?"
              options={[
                {
                  id: 'a',
                  label: 'Doc A ranks #1 at 0.0164; multiplying BM25 by 10x swaps Doc A and Doc B via score weight',
                  detail: 'Doc C combines two lists (1/64 + 1/65), which exceeds 1/61.',
                },
                {
                  id: 'b',
                  label: 'Doc B ranks #1 because 0.91 cosine is closer to 1.0; 10x BM25 scaling breaks RRF order',
                  detail: 'RRF inspects only ordinal ranks and ignores raw cosine or BM25 magnitudes.',
                },
                {
                  id: 'c',
                  label: 'Doc C ranks #1 (1/64 + 1/65 = 0.0310 > 0.0164); 10x BM25 scaling leaves RRF unchanged',
                  detail: 'Dual consensus doubles the reciprocal sum, and positive scaling preserves ordinal ranks.',
                },
                {
                  id: 'd',
                  label: 'Doc A and Doc B tie at #1 because Rank-1 contributes 1.0 before k=60 smoothing applies',
                  detail: 'RRF adds k=60 directly in the denominator (1/(60+1) = 0.0164), letting Doc C win.',
                },
              ]}
              correctId="c"
              explanation="Under RRF (k=60), Doc A and Doc B each score 1/(60+1) = 0.01639 because they appear in only one list. Doc C appears in both lists and scores 1/(60+4) + 1/(60+5) = 0.01563 + 0.01538 = 0.03101—almost 2x higher! Because multiplying BM25 scores by 10x preserves ordinal ordering, RRF output is 100% invariant."
            />
          ),
          notes: (
            <p>
              Always remember: if you want a branch to carry extra weight (e.g., 2x lexical weight), use weighted RRF{' '}
              <MathFormula tex="\sum_i w_i / (k + r_i(d))" /> rather than scaling raw scores!
            </p>
          ),
        },
      ],
    },
  ],
};
