import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MathFormula,
  MetricChart,
} from '@/primitives';

function SingleShotNeedleDilutionSvg() {
  return (
    <svg
      viewBox="0 0 840 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of naive top-k small retrieval missing recall versus top-50 context stuffing suffering Lost-in-the-Middle dilution"
    >
      <rect x="10" y="10" width="820" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="34" fontSize="10.8" fontWeight="700" fill="var(--text)">
        The RAG Goldilocks Trap: Recall Starvation (Top-3) vs. Context Needle Dilution (Top-50)
      </text>

      {/* Left: Too small k=3 */}
      <rect x="26" y="48" width="250" height="150" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="40" y="70" fontSize="9.6" fontWeight="700" fill="var(--danger)">
        1. Narrow Top-3 (Recall Bottleneck)
      </text>
      <text x="40" y="94" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
        Q: &quot;Compare Q3 GPU margin vs
      </text>
      <text x="40" y="110" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
        Q4 CapEx guidance&quot;
      </text>
      <text x="40" y="136" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--danger)" fontWeight="700">
        Top-3 returns 3 Q4 CapEx hits;
      </text>
      <text x="40" y="154" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--danger)" fontWeight="700">
        Q3 GPU table missed -&gt; Refusal!
      </text>

      {/* Middle: Stuff k=50 */}
      <rect x="294" y="48" width="252" height="150" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="308" y="70" fontSize="9.6" fontWeight="700" fill="var(--warn)">
        2. Stuff Top-50 (Lost in Middle)
      </text>
      <text x="308" y="94" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
        35K tokens fed into LLM context:
      </text>
      <text x="308" y="114" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--warn)" fontWeight="700">
        [Noise]...[Gold #22]...[Noise]
      </text>
      <text x="308" y="138" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        U-shaped attention curve ignores
      </text>
      <text x="308" y="156" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--danger)" fontWeight="700">
        middle facts + raises hallucination!
      </text>

      {/* Right: Multi-stage + Rerank */}
      <rect x="564" y="48" width="250" height="150" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="578" y="70" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        3. Decompose + Rerank Top-6
      </text>
      <text x="578" y="94" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
        Sub-queries fetch 2×50 candidates
      </text>
      <text x="578" y="114" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--ok)" fontWeight="700">
        Cross-Encoder / ColBERT -&gt; Top-6
      </text>
      <text x="578" y="138" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        High Context Recall + High Prec!
      </text>
      <text x="578" y="156" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--ok)" fontWeight="700">
        Strict [doc:chunk] citations
      </text>
    </svg>
  );
}

function ChunkingAndCompressionSvg() {
  return (
    <svg
      viewBox="0 0 840 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Late Chunking applying full-document attention before pooling versus Contextual Retrieval prepending cached LLM headers"
    >
      <rect x="10" y="10" width="820" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="34" fontSize="10.8" fontWeight="700" fill="var(--text)">
        Preserving Document Context Across Chunks: Late Chunking vs. Contextual Retrieval
      </text>

      {/* Left: Late Chunking */}
      <rect x="26" y="48" width="386" height="152" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="42" y="70" fontSize="10" fontWeight="700" fill="var(--accent)">
        Late Chunking (Günther et al., Jina AI 2024)
      </text>
      <text x="42" y="94" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
        Step 1: Encode FULL doc (up to 8K tok) -&gt; token embeddings
      </text>
      <text x="42" y="114" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--accent)" fontWeight="700">
        Step 2: Apply chunk boundaries AFTER self-attention
      </text>
      <text x="42" y="136" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Step 3: Mean-pool token vectors per span [s_i, e_i]
      </text>
      <text x="42" y="160" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--ok)" fontWeight="700">
        + Zero LLM cost; fixes dense pronoun/anaphora loss
      </text>
      <text x="42" y="178" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--warn)">
        - Raw text unchanged (BM25 still misses missing nouns)
      </text>

      {/* Right: Contextual Retrieval */}
      <rect x="428" y="48" width="386" height="152" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="444" y="70" fontSize="10" fontWeight="700" fill="var(--ok)">
        Contextual Retrieval (Anthropic, 2024)
      </text>
      <text x="444" y="94" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text)">
        Step 1: Cache full doc prefix in LLM KV cache once
      </text>
      <text x="444" y="114" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--ok)" fontWeight="700">
        Step 2: Generate 50-tok situational prefix per chunk
      </text>
      <text x="444" y="136" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Step 3: Index [Context Prefix + Chunk] in BOTH Dense &amp; BM25
      </text>
      <text x="444" y="160" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--ok)" fontWeight="700">
        + Fixes BOTH dense semantics AND BM25 exact lexical match
      </text>
      <text x="444" y="178" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        + Cuts failed-retrieval rate by ~49% (67% w/ reranker)
      </text>
    </svg>
  );
}

const MRL_BINARY_RESCORE_CODE = `import numpy as np

def mrl_binary_search_and_rescore(
    query_fp32: np.ndarray,       # shape (1024,) L2-normalized
    bin_db: np.ndarray,           # shape (N, 32) uint8 (packed 256-bit MRL prefix)
    fp16_nvme_reader,             # random-access reader for (N, 1024) float16
    oversample_k: int = 200,
    final_k: int = 10,
) -> list[tuple[int, float]]:
    """
    2-Stage Matryoshka (MRL-256) + 1-Bit Binary Scan + Exact fp16 Rescoring.
    Cuts hot RAM 128x (40.96 GB -> 0.32 GB for 10M docs) while keeping ~99% recall.
    """
    # 1. Truncate query to 256-d MRL prefix & pack 1-bit sign bits into 32 uint8 bytes
    q_mrl = query_fp32[:256]
    q_bits = np.packbits((q_mrl > 0).astype(np.uint8))

    # 2. Ultra-fast XOR + bitcount Hamming scan over all N vectors in RAM
    xor_bytes = np.bitwise_xor(bin_db, q_bits)
    hamming_dists = np.unpackbits(xor_bytes, axis=1).sum(axis=1)  # SIMD popcnt in C/Rust

    # 3. Fetch top-200 oversampled docIDs (only 400 KB random read from NVMe!)
    cand_ids = np.argpartition(hamming_dists, oversample_k)[:oversample_k]
    cand_fp16 = fp16_nvme_reader.read_batch(cand_ids)  # shape (200, 1024)

    # 4. Exact full-precision 1024-d cosine rescoring for final top-K
    exact_scores = cand_fp16.astype(np.float32) @ query_fp32
    top_order = np.argsort(-exact_scores)[:final_k]
    return [(int(cand_ids[i]), float(exact_scores[i])) for i in top_order]`;

export const ragChunkingAndLearnedSparseTopic: Topic = {
  id: 'rag-chunking-and-learned-sparse',
  number: '9.1',
  title: 'RAG Failure Modes, Chunking & Learned Sparse / Multi-Vector Compression',
  summary:
    'Diagnose why single-shot top-k passage retrieval fails complex LLM grounding, establish precision/recall vs. faithfulness invariants, master Late Chunking and Anthropic Contextual Retrieval, and compress retrieval stacks with SPLADE++, BGE-M3, PLAID, MUVERA, and Matryoshka binary rescoring.',
  status: 'ready',
  sections: [
    {
      id: 'single-shot-rag-failures-and-invariants',
      number: '9.1.1',
      title: 'Why Single-Shot Top-k Fails Grounding & Faithfulness Invariants',
      depth: 'concept',
      summary:
        'Trace multi-aspect recall collapse and Lost-in-the-Middle needle dilution, and formalize the retrieval-vs-generation invariants governing citation grounding.',
      prerequisites: [
        'ir-03-hybrid-eval (Chapter 8: Hybrid BM25+HNSW RRF, ColBERT MaxSim, Cross-Encoders & NDCG)',
      ],
      terms: [
        'Lost in the Middle',
        'Context Recall vs. Precision',
        'Faithfulness & Citation Grounding',
      ],
      slides: [
        {
          id: 'single-shot-recall-and-needle-dilution',
          title: 'Why Single-Shot Top-k Search Fails Complex LLM Grounding',
          subtitle:
            'Increasing k blindly to fix recall floods the LLM with distractors—triggering U-shaped Lost-in-the-Middle degradation',
          tag: 'Concept · Grounding Limits',
          fragments: 2,
          takeaway:
            'Single-shot top-k fails both multi-aspect/multi-hop queries (missing disjoint evidence) and brute-force large-k context stuffing (Lost-in-the-Middle attention dilution).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SingleShotNeedleDilutionSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Recall Collapse on Composite Queries</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Single-shot embedding search projects a two-part question (<em>&quot;Compare Q3 GPU margin vs. Q4
                      CapEx&quot;</em>) into one average vector—often filling top-5 with only Q4 CapEx paragraphs while
                      missing Q3 completely.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Needle Dilution (&quot;Lost in the Middle&quot;, Liu et al., 2024)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Even 128K–1M token LLMs exhibit a U-shaped attention curve: accuracy drops 20+ points when gold
                      evidence sits in positions 20–40 of a 50-chunk prompt, and unrelated distractors actively induce
                      <strong> confabulation</strong>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk across the three columns in the diagram above—this &quot;Goldilocks trap&quot; explains why simply
                plugging a naive vector database into an LLM with a 128K-token context window fails in production:
              </p>
              <ul>
                <li>
                  <strong>Column 1 (Top-3 Starvation):</strong> A composite question like <em>&quot;Compare Q3 GPU margin
                  vs. Q4 CapEx guidance&quot;</em> gets compressed into one average embedding vector. Top-3 retrieval
                  returns 3 similar Q4 CapEx chunks and misses Q3 completely—causing false refusals!
                </li>
                <li>
                  <strong>Column 2 (Top-50 Stuffing):</strong> Blindly raising <code>top_k = 50</code> (~35K tokens)
                  triggers Liu et al.&apos;s (2024) <strong>Lost-in-the-Middle</strong> U-shaped attention drop: models
                  focus on the very start and end of the prompt while ignoring gold facts at slots 20–40, and 45
                  distractor chunks drive hallucinations and higher Time-to-First-Token (TTFT) latency.
                </li>
                <li>
                  <strong>Column 3 (Decompose + Rerank):</strong> Sub-query decomposition rescues recall in Stage 1,
                  while Cross-Encoder / ColBERT reranking prunes back down to a tight, high-precision top-6 prompt!
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Lost in the Middle: How Language Models Use Long Contexts',
              authors: 'Liu, N. F., Lin, K., Hewitt, J., et al.',
              venue: 'Transactions of the Association for Computational Linguistics (TACL)',
              year: 2024,
            },
          ],
          terms: ['Lost in the Middle'],
        },
        {
          id: 'retrieval-vs-faithfulness-invariants',
          title: 'Retrieval Precision/Recall vs. Generation Faithfulness & Grounding',
          subtitle:
            'Decouple retriever failure from generator failure using strict entailment and inline claim-level citations',
          tag: 'Foundations · RAG Invariants',
          fragments: 2,
          takeaway:
            'Context Recall@k upper-bounds answer completeness, while Context Precision@k governs distractor hallucination; Faithfulness demands every generated claim be entailed by cited chunks.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Effect of Top-k Retrieved Chunks on RAG Accuracy & Faithfulness (10-K QA Benchmark)"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  {
                    label: 'Single-shot Top-3 (No Rerank)',
                    sublabel: 'Context Recall = 0.54 -> misses half of multi-doc facts',
                    value: 54,
                    displayValue: 'Answer Acc 54%',
                    tone: 'warn',
                  },
                  {
                    label: 'Single-shot Top-40 (No Rerank)',
                    sublabel: 'Recall = 0.91, but Precision = 0.12 -> distractor hallucination',
                    value: 63,
                    displayValue: 'Answer Acc 63%',
                    tone: 'danger',
                  },
                  {
                    label: 'Hybrid Top-50 -> Cross-Encoder Top-6',
                    sublabel: 'Recall = 0.89 AND Precision = 0.78 -> clean grounded prompt',
                    value: 86,
                    displayValue: 'Answer Acc 86%',
                    tone: 'ok',
                  },
                ]}
                footnote="High recall in Stage 1 + high precision after Stage-2 reranking yields the sweet spot before generation."
              />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Two Independent Failure Planes</div>
                    <div className="kv-list" style={{ fontSize: '0.79rem', gap: '0.3rem' }}>
                      <div>
                        <strong>Recall Deficit (<MathFormula tex="\text{Recall@}k < 1" />):</strong> Necessary evidence
                        never entered the prompt. No prompt engineering can fix missing retrieval!
                      </div>
                      <div>
                        <strong>Faithfulness Deficit:</strong> Evidence <em>was</em> present, yet the LLM contradicted
                        it or cited parametric memory instead of retrieved context <MathFormula tex="C" />.
                      </div>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Citation-Grounding Invariant
                    </div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Require structured inline citations <code>[doc_id:chunk_id]</code> per atomic claim, plus an
                      automated post-check or Natural Language Inference (NLI) verifier confirming{' '}
                      <MathFormula tex="P(\text{entailed} \mid C_{\text{cited}}, \text{claim}) > \tau" /> (where{' '}
                      <MathFormula tex="C_{\text{cited}}" /> = cited chunks and <MathFormula tex="\tau" /> = threshold)
                      —falling back to explicit abstention (<em>&quot;Not found in sources&quot;</em>) when recall fails.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Look at the three bars in the 10-K QA chart above—they prove why RAG teams must always measure{' '}
                <strong>Retrieval Recall</strong> separately from <strong>Generation Faithfulness</strong>:
              </p>
              <ul>
                <li>
                  <strong>Top-3 vs. Top-40 (Bars 1 &amp; 2):</strong> At <code>k = 3</code>, Context Recall is only{' '}
                  <code>0.54</code>—nearly half the facts never reach the LLM, capping accuracy at <code>54%</code>.
                  Jumping to <code>k = 40</code> lifts Recall to <code>0.91</code>, yet Context Precision crashes to{' '}
                  <code>0.12</code> (88% distractor noise!), capping accuracy at <code>63%</code>.
                </li>
                <li>
                  <strong>Hybrid Top-50 → Rerank Top-6 (Bar 3):</strong> Keeping high-recall Stage 1 (<code>0.89</code>)
                  followed by Stage-2 reranking restores Context Precision to <code>0.78</code>, pushing grounded answer
                  accuracy to <code>86%</code>! Never tune system prompts to mask a chunking or retrieval recall bug.
                </li>
              </ul>
            </>
          ),
          terms: ['Context Recall vs. Precision', 'Faithfulness & Citation Grounding'],
        },
        {
          id: 'check-rag-grounding-invariants',
          title: 'Diagnostic Check: Single-Shot RAG & Context Stuffing',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 9.1.1',
          fragments: 0,
          takeaway:
            'Stuffing 50 raw chunks without reranking trades recall starvation for Lost-in-the-Middle dilution and hallucination; high-recall Stage 1 + high-precision Stage 2 resolves both.',
          visual: (
            <CheckQuestion
              scenario="A legal RAG system sets top_k=3 from a dense bi-encoder and answers only 52% of multi-clause contract questions. To fix missing clauses, an engineer increases top_k to 60 and dumps all 60 raw chunks (42K tokens) straight into the LLM."
              prompt="Why does dumping 60 raw chunks often worsen faithfulness and fail to maximize accuracy—and what architecture fixes both?"
              options={[
                {
                  id: 'a',
                  label: 'Low precision@60 induces Lost-in-the-Middle dilution and distractor confabulation; retrieve top-60 then Cross-Encoder rerank to top-6',
                  detail: 'Separating Stage-1 recall (k=60) from Stage-2 precision (top-6) protects LLM attention.',
                },
                {
                  id: 'b',
                  label: 'LLMs treat chunk #1 and chunk #30 identically via flat attention, so top_k=60 fails only due to UTF-8 encoding',
                  detail: 'Autoregressive attention exhibits strong U-shaped primacy/recency bias (Liu et al., 2024).',
                },
                {
                  id: 'c',
                  label: 'Faithfulness measures whether retrieved chunks exist on disk; increasing top_k=60 guarantees 100% faithfulness',
                  detail: 'Faithfulness measures whether generated claims are strictly entailed by the cited chunks.',
                },
                {
                  id: 'd',
                  label: 'Dense bi-encoders cannot return more than 10 vectors in HNSW without corrupting IDF normalization',
                  detail: 'HNSW supports arbitrary efSearch/top-k; the bottleneck is LLM distractor sensitivity.',
                },
              ]}
              correctId="a"
              explanation="While raising top_k from 3 to 60 improves Context Recall, Context Precision collapses (~10% signal, 90% noise). Under Lost-in-the-Middle attention curves, middle gold chunks are skipped and distractors trigger hallucinated synthesis. Retrieving top-60 with Hybrid BM25+Dense and reranking down to top-6 with a Cross-Encoder or ColBERT preserves high recall while giving the LLM a clean, high-precision prompt."
            />
          ),
          notes: (
            <p>
              Next, Section 9.1.2 dissects how documents are parsed, chunked without losing context, and compressed
              10x–128x via <code>SPLADE++</code>, <code>BGE-M3</code>, <code>PLAID</code>, <code>MUVERA</code>, and
              Matryoshka binary rescoring.
            </p>
          ),
        },
      ],
    },
    {
      id: 'chunking-learned-sparse-and-compression',
      number: '9.1.2',
      title: 'Chunking (Late & Contextual), SPLADE++, BGE-M3, PLAID/MUVERA & MRL',
      depth: 'mechanism',
      summary:
        'Design layout-aware parsing and context-preserving chunking pipelines, compare learned sparse (SPLADE++, BGE-M3) encoders, and compress multi-vector & dense indexes via PLAID, MUVERA, and MRL binary rescoring.',
      prerequisites: ['Section 9.1.1 (RAG Recall vs. Precision)', 'Chapter 8 (HNSW, RRF & ColBERT MaxSim)'],
      terms: [
        'Late Chunking',
        'Contextual Retrieval',
        'SPLADE++',
        'BGE-M3',
        'PLAID & MUVERA',
        'Matryoshka Representation Learning (MRL)',
      ],
      slides: [
        {
          id: 'parsing-and-chunking-taxonomy',
          title: 'Document Parsing & Context-Preserving Chunking (Late & Contextual)',
          subtitle:
            'Never embed isolated pronouns or orphaned table rows—preserve parent structure and document-level context',
          tag: 'Mechanism · Chunking',
          fragments: 2,
          takeaway:
            'Fixed/recursive splitting severs headers and anaphora; Parent–Child decouples search vs. generation granularity, Late Chunking preserves dense context post-attention, and Contextual Retrieval fixes both dense & BM25.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ChunkingAndCompressionSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Parsing &amp; Structural Chunking</div>
                    <div className="kv-list" style={{ fontSize: '0.78rem', gap: '0.3rem' }}>
                      <div>
                        <strong>Layout-Aware Parsing:</strong> Preserve multi-column reading order, Markdown/HTML
                        tables (never split mid-row!), and AST code boundaries.
                      </div>
                      <div>
                        <strong>Fixed / Recursive:</strong> 256–512 tok windows with 10–15% overlap; fast baseline but
                        drops parent section titles &amp; pronoun referents.
                      </div>
                      <div>
                        <strong>Parent–Child (Small-to-Big):</strong> Index crisp 128-tok child chunks for high
                        retrieval precision, then hydrate the 1024-tok parent section for LLM context.
                      </div>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Late Chunking vs. Contextual Retrieval
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.78rem', gap: '0.3rem' }}>
                      <div>
                        <strong>Late Chunking (Jina AI, 2024):</strong> Pass full 8K-tok doc through long-context
                        transformer <em>before</em> pooling token embeddings per chunk span—resolving <em>&quot;it&quot;</em>{' '}
                        with zero LLM generation cost!
                      </div>
                      <div>
                        <strong>Contextual Retrieval (Anthropic, 2024):</strong> Prompt-cached LLM prepends a 50-tok
                        situational summary to every chunk before indexing—upgrading <strong>both BM25 and dense</strong>{' '}
                        (cutting failed retrievals by ~49%, or 67% with reranking).
                      </div>
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the two context-preserving chunking strategies side by side in the diagram above—both solve the
                classic bug where chunk #7 says <em>&quot;its Q3 revenue rose 14%&quot;</em> without mentioning the
                company name from chunk #1:
              </p>
              <ul>
                <li>
                  <strong>Left Panel (Late Chunking — Jina AI, 2024):</strong> Instead of embedding each 256-token
                  chunk in isolation, feed the entire 8K-token document through a long-context Transformer <em>first</em>{' '}
                  so self-attention links <em>&quot;its&quot;</em> back to <em>&quot;ACME Cloud&quot;</em>, and mean-pool
                  token vectors per span afterward. Zero LLM generation cost—though raw text stays unchanged for BM25!
                </li>
                <li>
                  <strong>Right Panel (Contextual Retrieval — Anthropic, 2024):</strong> Cache the full document in an
                  LLM&apos;s Key-Value (KV) prompt cache once, then generate a cheap 50-token header prepended to each
                  chunk (~$1–2/M tokens). That upgrades <em>both</em> dense vectors and BM25 lexical search (cutting
                  failed retrievals by ~49%, or ~67% with reranking)! Also pair with <strong>Parent–Child</strong>{' '}
                  hydration (search small 128-tok children, feed 1024-tok parents to the LLM).
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Late Chunking: Contextual Chunk Embeddings Using Long-Context Embedding Models',
              authors: 'Günther, M., Milliken, I., Geuter, J., et al. (Jina AI)',
              venue: 'arXiv:2409.04701',
              year: 2024,
            },
            {
              label: 'Introducing Contextual Retrieval',
              authors: 'Anthropic Engineering',
              venue: 'Anthropic Research Blog',
              year: 2024,
            },
          ],
          terms: ['Late Chunking', 'Contextual Retrieval'],
        },
        {
          id: 'splade-plus-and-bge-m3',
          title: 'Learned Sparse Retrieval (SPLADE++) & Unified Multi-Granularity (BGE-M3)',
          subtitle:
            'Bridge lexical synonym gaps inside standard inverted indexes—or emit Dense + Sparse + Multi-Vector from one forward pass',
          tag: 'Mechanism · Learned Sparse',
          fragments: 2,
          takeaway:
            'SPLADE++ outputs log-saturated sparse vocabulary weights regularized by FLOPS for fast WAND/inverted-index execution; BGE-M3 unifies Dense, Learned Sparse, and ColBERT Multi-Vector in 100+ languages.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. SPLADE++ (Formal et al., 2022)
                    </div>
                    <MathFormula
                      tex="w_j = \max_{i \in D} \log\!\big(1 + \mathrm{ReLU}(W_{\mathrm{MLM}}\, h_i)_j\big)"
                      display
                    />
                    <p style={{ margin: '0.35rem 0 0', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Where <MathFormula tex="w_j" /> = sparse weight for vocabulary token <MathFormula tex="j" />,{' '}
                      <MathFormula tex="h_i" /> = contextual embedding of doc token <MathFormula tex="i \in D" />,{' '}
                      <MathFormula tex="W_{\mathrm{MLM}}" /> = Masked Language Model projection matrix (30K WordPiece),
                      and <MathFormula tex="\bar{a}_j" /> = mean batch activation of token <MathFormula tex="j" /> in
                      FLOPS penalty <MathFormula tex="\sum_j \bar{a}_j^2" /> so vectors stay ~99% sparse inside inverted
                      indexes!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. BGE-M3 (Chen et al., 2024) — Three Modes, One Model
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.79rem', gap: '0.35rem' }}>
                      <div>
                        <strong>Multi-Linguality:</strong> 100+ languages with 8,192-token context window.
                      </div>
                      <div>
                        <strong>Multi-Functionality:</strong> Single backbone simultaneously produces{' '}
                        <strong>Dense</strong> (1024-d CLS), <strong>Sparse</strong> (token-linear lexical weights), and{' '}
                        <strong>Multi-Vector</strong> (ColBERT-style token matrix), trained via{' '}
                        <em>self-knowledge distillation</em>!
                      </div>
                      <div>
                        <strong>Ops Win:</strong> One GPU pass replaces separate dense + SPLADE encoders at ingest!
                      </div>
                    </div>
                  </div>
                </Fragment>
              </div>
              <Callout kind="pitfall" title="SPLADE Posting Density Hazard in Inverted Indexes">
                Unlike natural Zipf text, poorly regularized SPLADE vectors can emit hundreds of high-frequency expansion
                terms per document—inflating posting lists and slowing Block-Max WAND! Always inspect average non-zero
                terms/doc (target ~100–200) and quantize weights to <code>uint8</code> impacts.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare <code>SPLADE++</code> and <code>BGE-M3</code> in the two panels above—both bridge lexical and
                semantic search in complementary ways:
              </p>
              <ul>
                <li>
                  <strong>How <code>SPLADE++</code> Works:</strong> Instead of guessing synonyms manually, it projects
                  every BERT token state <MathFormula tex="h_i" /> onto the 30,000-token WordPiece vocabulary, takes{' '}
                  <MathFormula tex="\log(1 + \text{ReLU}(\cdot))" /> to mirror BM25 term saturation, and takes the max
                  across positions. Crucially, the quadratic FLOPS regularizer <MathFormula tex="\sum_j \bar{a}_j^2" />{' '}
                  penalizes activating common tokens across many docs—keeping posting lists Zipf-balanced for Chapter
                  3&apos;s Block-Max WAND pruning!
                </li>
                <li>
                  <strong>Why <code>BGE-M3</code> Simplifies Pipelines:</strong> Running one 8K-token GPU forward pass
                  emits Dense + Learned Sparse + Multi-Vector representations simultaneously across 100+ languages.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'From Distillation to Hard Negative Sampling: Making Sparse Neural IR Models More Effective (SPLADE++)',
              authors: 'Formal, T., Lassance, C., Piwowarski, B., & Clinchant, S.',
              venue: 'Proceedings of the 45th ACM SIGIR',
              year: 2022,
            },
            {
              label: 'M3-Embedding: Multi-Linguality, Multi-Functionality, Multi-Granularity Text Embeddings (BGE-M3)',
              authors: 'Chen, J., Xiao, S., Zhang, P., et al.',
              venue: 'Findings of ACL 2024',
              year: 2024,
            },
          ],
          terms: ['SPLADE++', 'BGE-M3'],
        },
        {
          id: 'plaid-muvera-and-mrl-binary',
          title: 'Scaling Vectors: PLAID, MUVERA & Matryoshka (MRL) + Binary Rescoring',
          subtitle:
            'Tame the 30x–128x memory cliff of multi-vector MaxSim and 1024-d float32 embeddings without losing top-10 recall',
          tag: 'Mechanism · Vector Compression',
          fragments: 2,
          takeaway:
            'PLAID accelerates ColBERT via centroid pruning + 1/2-bit residuals; MUVERA embeds multi-vector sets into single Fixed-Dimensional Encodings (FDE) for HNSW; MRL + 1-bit binary + fp16 rescoring cuts single-vector RAM up to 128x.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Multi-Vector Speedups: PLAID &amp; MUVERA</div>
                    <div className="kv-list" style={{ fontSize: '0.78rem', gap: '0.35rem' }}>
                      <div>
                        <strong>PLAID (Santhanam et al., 2022):</strong> Represents ColBERT token vectors as K-means
                        centroid IDs + 1/2-bit residual codes; uses centroid-only interaction to prune &gt;95% of docs
                        before decompressing residuals—cutting ColBERT latency 7x–45x!
                      </div>
                      <div>
                        <strong>MUVERA (Jayaram et al., Google 2024):</strong> Maps variable-size multi-vector sets into
                        a single <strong>Fixed Dimensional Encoding (FDE)</strong> whose dot product approximates
                        Chamfer/MaxSim—allowing standard HNSW/DiskANN single-vector MIPS retrieval + exact MaxSim
                        rescoring!
                      </div>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Matryoshka (MRL) + 1-Bit Binary Rescoring
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.78rem', gap: '0.35rem' }}>
                      <div>
                        <strong>MRL (Kusupati et al., 2022):</strong> Trains nested prefix losses so truncating
                        1024-d → 256-d keeps &gt;95% semantic ordering.
                      </div>
                      <div>
                        <strong>1-Bit Binary + Oversample Rescore:</strong> Pack sign bit{' '}
                        <MathFormula tex="\mathrm{sign}(x_i) \in \{0, 1\}" /> of each MRL coordinate{' '}
                        <MathFormula tex="x_i" /> into 32 bytes/doc (256 bits) for SIMD <code>popcnt</code> Hamming
                        scan in RAM (<strong>128x smaller</strong> than 1024-d <code>fp32</code>), fetch top-200
                        candidates, and rescore exact <code>fp16</code> from NVMe!
                      </div>
                    </div>
                  </div>
                </Fragment>
              </div>
              <Callout kind="invariant" title="Always Oversample Before Full-Precision Rescoring">
                1-bit binary quantization preserves coarse angular neighborhoods, not fine tie-breaks. Always oversample
                by <MathFormula tex="10\times\text{–}20\times" /> (e.g., fetch top-200 binary hits for final{' '}
                <MathFormula tex="K=10" />) before exact <code>fp16</code>/<code>fp32</code> or MaxSim rescoring.
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the two compression families above—both solve the giant RAM bill of neural vectors:
              </p>
              <ul>
                <li>
                  <strong>Panel 1 (Multi-Vector Compression: <code>PLAID</code> vs. <code>MUVERA</code>):</strong>{' '}
                  <code>PLAID</code> keeps ColBERT&apos;s inverted centroid lists and prunes &gt;95% of documents using
                  centroid-only scoring before decoding 1/2-bit residuals. By contrast, Google&apos;s{' '}
                  <code>MUVERA</code> (2024) maps a variable-length token matrix into a single Fixed-Dimensional
                  Encoding (<code>FDE</code>) vector—letting standard vector databases (Qdrant, Weaviate, Vespa) index it
                  inside existing HNSW graphs and run exact MaxSim only on top-100 hits!
                </li>
                <li>
                  <strong>Panel 2 (<code>MRL</code> + 1-Bit Binary):</strong> Truncating a Matryoshka-trained 1024-d
                  vector to its first 256 dimensions and keeping 1 sign bit per dimension shrinks 10M vectors from{' '}
                  <code>40.96 GB</code> down to <code>0.32 GB</code>—then oversampling top-200 candidates and rescoring
                  full 1024-d <code>fp16</code> from NVMe restores ~99% Recall@10!
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'PLAID: An Efficient Engine for Late Interaction Retrieval',
              authors: 'Santhanam, K., Khattab, O., Potts, C., & Zaharia, M.',
              venue: 'Proceedings of the 31st ACM CIKM',
              year: 2022,
            },
            {
              label: 'MUVERA: Multi-Vector Retrieval via Fixed Dimensional Encodings',
              authors: 'Jayaram, R., Dhulipala, L., Hadian, M., et al. (Google Research)',
              venue: 'NeurIPS 2024',
              year: 2024,
            },
            {
              label: 'Matryoshka Representation Learning',
              authors: 'Kusupati, A., Bhatt, G., Rege, A., et al.',
              venue: 'NeurIPS 2022',
              year: 2022,
            },
          ],
          terms: ['PLAID & MUVERA', 'Matryoshka Representation Learning (MRL)'],
        },
        {
          id: 'mrl-binary-codewalkthrough',
          title: 'Implementation Trace: MRL-256 Binary Scan + Exact NVMe Rescore',
          subtitle:
            'Walk through the 2-stage SIMD Hamming candidate fetch and top-200 float16 rescoring pipeline',
          tag: 'Internals · Binary Rescoring',
          fragments: 0,
          takeaway:
            'Stage-1 MRL binary Hamming scan compresses hot RAM 128x, while Stage-2 batched NVMe fp16 rescoring restores ~99% of full-precision recall@10.',
          visual: (
            <CodeWalkthrough
              title="Matryoshka (MRL-256) Binary Scan + Top-200 fp16 Rescoring"
              filename="mrl_binary_rescore.py"
              language="python"
              code={MRL_BINARY_RESCORE_CODE}
              steps={[
                {
                  title: 'Truncate MRL Prefix & Pack Sign Bits',
                  lines: [14, 15, 16],
                  tag: '32 Bytes',
                  explanation:
                    'Take the first 256 Matryoshka dimensions and pack sign bits (x > 0) into 32 uint8 bytes (4 × uint64 words).',
                },
                {
                  title: 'SIMD XOR + Popcount Scan in RAM',
                  lines: [18, 19, 20],
                  tag: '128x RAM Cut',
                  explanation:
                    'Compute bitwise XOR + popcount across 10M vectors sitting in just 0.32 GB RAM—no page faults!',
                },
                {
                  title: 'Oversampled Top-200 NVMe Batch Read',
                  lines: [22, 23, 24],
                  tag: '400 KB I/O',
                  explanation:
                    'Read only 200 × 2 KB fp16 vectors from NVMe SSD (~400 KB total) using async batch I/O.',
                },
                {
                  title: 'Exact Full-1024d Dot-Product Rescoring',
                  lines: [26, 27, 28, 29],
                  tag: '~99% Recall',
                  explanation:
                    'Cast the 200 fp16 candidates to fp32 and compute exact inner products to select the final top-10.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Trace the 4 highlighted stages of <code>mrl_binary_search_and_rescore</code> above to see how 128× RAM
                compression works in real production engines (Qdrant, Vespa, Elasticsearch <code>bbq</code>):
              </p>
              <ul>
                <li>
                  <strong>Steps 1–2 (RAM Scan, lines 14–20):</strong> Slice the query to its first 256 Matryoshka
                  dimensions, pack sign bits into 32 <code>uint8</code> bytes, and compute bitwise XOR + bitcount
                  (hardware <code>popcnt</code>) across all 10M vectors sitting in just <code>0.32 GB</code> of RAM.
                </li>
                <li>
                  <strong>Steps 3–4 (NVMe Rescore, lines 22–29):</strong> Because 1-bit quantization loses fine ranking
                  precision, oversample the top-200 candidates, read only <MathFormula tex="200 \times 2\text{ KB} = 400\text{ KB}" />{' '}
                  from NVMe SSD in one async batch, and recompute exact 1024-d dot products for final top-10!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'check-chunking-splade-muvera',
          title: 'Diagnostic Check: Late Chunking, Contextual Retrieval & MUVERA',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 9.1.2',
          fragments: 0,
          takeaway:
            'Late Chunking resolves dense anaphora post-attention without LLM cost; Contextual Retrieval upgrades both BM25 and dense; MUVERA enables standard HNSW multi-vector retrieval.',
          visual: (
            <CheckQuestion
              scenario="An enterprise engineering wiki has 5M chunks containing pronouns ('it', 'this service') and rare internal service codes ('svc-042'). You currently use fixed 256-token chunking + ColBERT multi-vector search, but ColBERT raw fp16 embeddings exceed RAM and fixed chunks miss queries naming the page's service title."
              prompt="Which combination cuts multi-vector index RAM dramatically into standard HNSW while fixing BOTH dense anaphora and BM25 exact service-code matching on isolated chunks?"
              options={[
                {
                  id: 'a',
                  label: 'Late Chunking alone fixes BM25 missing titles; drop multi-vector rescoring completely',
                  detail: 'Late Chunking only modifies pooled dense embeddings—it does not add missing title tokens to raw text for BM25.',
                },
                {
                  id: 'b',
                  label: 'Increase chunk overlap to 250 tokens and store 128-d fp32 ColBERT vectors per token in JVM heap',
                  detail: '250-token overlap bloats index size 10x without resolving Page-1 headers, and fp32 ColBERT OOMs.',
                },
                {
                  id: 'c',
                  label: 'Prepend cached Contextual Retrieval prefixes (fixing BM25 + dense) and index MUVERA Fixed-Dimensional Encodings in HNSW + binary/fp16 MaxSim rescore',
                  detail: 'Contextual prefixes feed both BM25 and embeddings, while MUVERA FDE compresses multi-vector search into HNSW.',
                },
                {
                  id: 'd',
                  label: 'Replace HNSW with unsmoothed MLE Query Likelihood and disable SPLADE FLOPS regularization',
                  detail: 'Unsmoothed MLE collapses partial matches and unregularized SPLADE explodes posting lists.',
                },
              ]}
              correctId="c"
              explanation="Anthropic's Contextual Retrieval prepends a prompt-cached situational prefix (e.g., service name and section) directly to each chunk text—improving both BM25 lexical matching on 'svc-042' and semantic embedding quality. Indexing multi-vector embeddings via MUVERA FDE (or PLAID + residual compression) shrinks hot RAM into standard HNSW and restores exact MaxSim on top candidates."
            />
          ),
          notes: (
            <p>
              With text chunking, learned sparse, and vector compression covered, Topic 9.2 explores OCR-free visual
              retrieval (<code>ColPali</code>), agentic search loops (<code>IRCoT</code>/<code>FLARE</code>), security
              defenses, and <code>RAGAS</code> production sizing!
            </p>
          ),
        },
      ],
    },
  ],
};
