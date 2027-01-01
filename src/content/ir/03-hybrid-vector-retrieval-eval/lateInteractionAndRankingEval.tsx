import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';
import { HybridRrfNdcgLab } from './labs/HybridRrfNdcgLab';

function ColbertMaxSimSvg() {
  return (
    <svg
      viewBox="0 0 840 246"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="ColBERT Late Interaction architecture showing independent query and document token embeddings joined by a lightweight MaxSim matrix"
    >
      <defs>
        <marker id="ir3-col-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="ir3-col-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="12" y="10" width="816" height="226" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="34" fontSize="11.8" fontWeight="700" fill="var(--text)">
        Contextualized Late Interaction over BERT (ColBERT): Multi-Vector Token Matrix + MaxSim
      </text>

      {/* Query side */}
      <rect x="28" y="54" width="214" height="72" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="135" y="76" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Query Matrix E_q (|Q| x 128)
      </text>
      <text x="135" y="96" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        q₁=&quot;gpu&quot;  q₂=&quot;memory&quot;  q₃=&quot;leak&quot;
      </text>
      <text x="135" y="114" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        1 online pass per query
      </text>

      {/* Document side */}
      <rect x="28" y="142" width="214" height="76" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="135" y="164" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Doc Matrix E_d (|D| x 128)
      </text>
      <text x="135" y="184" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        d₁=&quot;cuda&quot; d₂=&quot;vram&quot; ... d_m=&quot;leak&quot;
      </text>
      <text x="135" y="202" textAnchor="middle" fontSize="9.2" fill="var(--ok)">
        Precomputed &amp; compressed offline!
      </text>

      <line x1="244" y1="90" x2="296" y2="122" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ir3-col-accent)" />
      <line x1="244" y1="180" x2="296" y2="144" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#ir3-col-ok)" />

      {/* MaxSim Matrix Box */}
      <rect x="302" y="54" width="318" height="164" rx="8" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="461" y="76" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        Late Interaction: Row-wise Maximum Similarity (MaxSim)
      </text>
      <text x="320" y="102" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        q₁(&quot;gpu&quot;)    : max([0.91, 0.38, 0.22, 0.14]) = 0.91
      </text>
      <text x="320" y="128" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        q₂(&quot;memory&quot;) : max([0.25, 0.88, 0.44, 0.18]) = 0.88
      </text>
      <text x="320" y="154" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        q₃(&quot;leak&quot;)   : max([0.15, 0.19, 0.27, 0.97]) = 0.97
      </text>
      <rect x="320" y="172" width="282" height="32" rx="5" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="461" y="192" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Sum = 0.91 + 0.88 + 0.97 = 2.76
      </text>

      <line x1="622" y1="136" x2="652" y2="136" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#ir3-col-ok)" />

      {/* Right: Sweet spot card */}
      <rect x="658" y="54" width="154" height="164" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="735" y="80" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        Why It Works
      </text>
      <text x="735" y="106" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        1. Zero joint BERT
      </text>
      <text x="735" y="121" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        forward pass at
      </text>
      <text x="735" y="136" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        query time
      </text>
      <text x="735" y="164" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        2. Every query token
      </text>
      <text x="735" y="179" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        keeps its own soft
      </text>
      <text x="735" y="194" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        alignment target!
      </text>
    </svg>
  );
}

function TeamDraftInterleavingSvg() {
  return (
    <svg
      viewBox="0 0 840 242"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Team-Draft Interleaving protocol combining Ranker A and Ranker B onto one Search Engine Results Page using unbiased coin flips to remove position bias"
    >
      <defs>
        <marker id="ir3-tdi-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="ir3-tdi-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="12" y="10" width="816" height="222" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="34" fontSize="11.8" fontWeight="700" fill="var(--text)">
        Team-Draft Interleaving (Radlinski et al., 2008): Unbiased Online Comparison on One SERP
      </text>

      {/* Ranker A */}
      <rect x="28" y="52" width="188" height="74" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="122" y="72" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        Ranker A (Control)
      </text>
      <text x="122" y="94" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        [D1, D2, D3, D4]
      </text>
      <text x="122" y="112" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Team A draft picks
      </text>

      {/* Ranker B */}
      <rect x="28" y="140" width="188" height="74" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="122" y="160" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        Ranker B (Candidate)
      </text>
      <text x="122" y="182" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        [D3, D5, D1, D6]
      </text>
      <text x="122" y="200" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Team B draft picks
      </text>

      {/* Connector arrows */}
      <line x1="218" y1="89" x2="294" y2="118" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ir3-tdi-accent)" />
      <line x1="218" y1="177" x2="294" y2="146" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#ir3-tdi-ok)" />
      <rect x="224" y="118" width="66" height="22" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="257" y="133" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Coin Flip
      </text>

      {/* Interleaved SERP */}
      <rect x="300" y="52" width="268" height="162" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="434" y="74" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--text)">
        Deduplicated Interleaved SERP (B won coin)
      </text>
      <text x="318" y="98" fontSize="10" fontFamily="var(--font-mono)" fill="var(--ok)">
        Slot 1: D3  &lt;- drafted by Team B
      </text>
      <text x="318" y="122" fontSize="10" fontFamily="var(--font-mono)" fill="var(--accent)">
        Slot 2: D1  &lt;- drafted by Team A
      </text>
      <text x="318" y="146" fontSize="10" fontFamily="var(--font-mono)" fill="var(--ok)">
        Slot 3: D5  &lt;- drafted by Team B (USER CLICK!)
      </text>
      <text x="318" y="170" fontSize="10" fontFamily="var(--font-mono)" fill="var(--accent)">
        Slot 4: D2  &lt;- drafted by Team A
      </text>
      <text x="318" y="196" fontSize="9.2" fill="var(--text-muted)">
        (D1 skipped by B if already placed; credit tracks draft owner)
      </text>

      {/* Credit Assignment */}
      <rect x="586" y="52" width="226" height="162" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="699" y="76" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        Paired Sensitivity Win
      </text>
      <text x="602" y="102" fontSize="9.8" fill="var(--text-secondary)">
        1. Equal slot exposure: coin flip
      </text>
      <text x="602" y="118" fontSize="9.8" fill="var(--text-secondary)">
        gives A &amp; B 50% shot at Slot 1.
      </text>
      <text x="602" y="144" fontSize="9.8" fill="var(--text-secondary)">
        2. Same query &amp; user session:
      </text>
      <text x="602" y="160" fontSize="9.8" fill="var(--text-secondary)">
        removes inter-user variance!
      </text>
      <text x="602" y="188" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Result: 10x-100x less traffic needed
      </text>
      <text x="602" y="204" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        than 50/50 bucket A/B tests!
      </text>
    </svg>
  );
}

export const lateInteractionAndRankingEvalTopic: Topic = {
  id: 'late-interaction-and-ranking-eval',
  number: '8.2',
  title: 'Late Interaction (ColBERT) & Offline/Online Ranking Evaluation',
  summary:
    'Bridge Bi-Encoders and Cross-Encoders via ColBERT MaxSim and ColBERTv2 residual compression, evaluate ranked lists with Precision@K, MRR, and graded NDCG@K, defeat click position bias with Team-Draft Interleaving, and synthesize in HybridRrfNdcgLab.',
  status: 'ready',
  sections: [
    {
      id: 'colbert-late-interaction-internals',
      number: '8.2.1',
      title: 'Late Interaction (ColBERT MaxSim) & Multi-Vector Compression',
      depth: 'internals',
      summary:
        'Dissect ColBERT per-token MaxSim interaction matrices, analyze the 38.4 KB/doc multi-vector storage wall, and apply ColBERTv2 centroid-residual quantization.',
      prerequisites: ['Section 8.1.1 (Bi-Encoder bottleneck vs. Cross-Encoder joint attention)'],
      terms: [
        'Contextualized Late Interaction over BERT (ColBERT)',
        'Maximum Similarity (MaxSim)',
        'ColBERTv2 Residual Compression',
      ],
      slides: [
        {
          id: 'colbert-late-interaction-architecture',
          title: 'Late Interaction (ColBERT): Token-Level Matching Without O(N) Cross-Attention',
          subtitle:
            'Contextualized Late Interaction over BERT (ColBERT) precomputes 128-dimensional token matrices offline and computes Maximum Similarity (MaxSim) at query time',
          tag: 'Internals · Late Interaction',
          fragments: 2,
          takeaway:
            'ColBERT preserves token-level semantics by delaying query-document interaction until a tiny matrix MaxSim sum over offline-encoded 128-dim document token vectors.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ColbertMaxSimSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Decoupled Encoding Preserves Speed</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Like a Bi-Encoder, <strong>ColBERT</strong> (Khattab &amp; Zaharia, 2020) runs BERT over each
                      document once offline—so no full Transformer pass runs per candidate at query time, cutting
                      reranking latency by orders of magnitude vs. Cross-Encoders.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Fine-Grained Token Alignment
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Instead of pooling all document tokens into one vector, ColBERT keeps one <MathFormula tex="128" />
                      -dim vector per token. Every query token finds its closest matching concept in the document via{' '}
                      <strong>MaxSim</strong>, preventing rare constraints like <code>&quot;leak&quot;</code> from
                      getting washed out.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the ColBERT diagram left-to-right to see how <strong>Late Interaction</strong> captures the sweet
                spot between single-vector Bi-Encoders and slow Cross-Encoders:
              </p>
              <ul>
                <li>
                  <strong>Left (Decoupled Encoding):</strong> Like a Bi-Encoder, document tokens{' '}
                  <MathFormula tex="d_1 \dots d_m" /> are encoded into compact 128-dim vectors once offline (no Transformer
                  pass per candidate at query time!), while query tokens <MathFormula tex="q_1, q_2, q_3" /> run once
                  online (padded to 32 tokens with <code>[MASK]</code> tokens so BERT emits soft synonym expansions).
                </li>
                <li>
                  <strong>Middle (<code>MaxSim</code> Matrix):</strong> For each query token (<code>&quot;gpu&quot;</code>,{' '}
                  <code>&quot;memory&quot;</code>, <code>&quot;leak&quot;</code>), take the <em>maximum</em> dot
                  product against every token in the document (<code>0.91</code>, <code>0.88</code>, <code>0.97</code>),
                  and sum those maxima (<MathFormula tex="2.76" />). Even if a 150-token troubleshooting doc mostly
                  discusses CUDA streams, the single sharp match on <code>&quot;leak&quot;</code> survives at full{' '}
                  <code>0.97</code> strength!
                </li>
              </ul>
            </>
          ),
          terms: ['Contextualized Late Interaction over BERT (ColBERT)', 'Maximum Similarity (MaxSim)'],
          references: [
            {
              label: 'ColBERT: Efficient and Effective Passage Search via Contextualized Late Interaction over BERT',
              authors: 'Khattab, O., & Zaharia, M.',
              venue: 'Proceedings of the 43rd ACM SIGIR, pp. 39–48',
              year: 2020,
            },
          ],
        },
        {
          id: 'colbert-maxsim-math-and-storage',
          title: 'ColBERT MaxSim Scoring & ColBERTv2 Centroid-Residual Compression',
          subtitle:
            'Deriving the additive MaxSim operator and solving the 38.4 KB/doc multi-vector storage cliff with 16-bit Floating Point (FP16) -> 2-bit residual quantization',
          tag: 'Internals · Storage & Quantization',
          fragments: 2,
          takeaway:
            'Uncompressed ColBERT stores ~38.4 KB per 150-token doc (~384 GB for 10M docs); ColBERTv2 replaces raw FP16 token vectors with K-means centroid IDs + 1-bit or 2-bit residuals.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="ColBERT MaxSim Operator & ColBERTv2 Memory Math"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Project & Normalize Token Embeddings',
                    tex: 'E_q \\in \\mathbb{R}^{|Q| \\times 128}, \\quad E_d \\in \\mathbb{R}^{|D| \\times 128}, \\quad \\|q_i\\|_2 = \\|d_j\\|_2 = 1',
                    note: 'Where |Q|, |D| = query/doc token counts, and q_i, d_j = unit-normalized 128-d token embeddings projected from 768-d BERT states.',
                  },
                  {
                    label: 'Compute Per-Query-Token MaxSim',
                    tex: 'S_{\\text{ColBERT}}(Q, D) = \\sum_{i=1}^{|Q|} \\max_{j=1..|D|} \\left( q_i \\cdot d_j^\\top \\right)',
                    note: 'Each query token q_i independently finds its best-matching doc token d_j; summing over i rewards covering ALL query constraints.',
                  },
                  {
                    label: 'Diagnose ColBERTv1 Storage Footprint (FP16)',
                    tex: '150\\text{ tokens} \\times 128\\text{ dims} \\times 2\\text{ bytes (FP16)} = 38.4\\text{ KB/doc} \\implies 384\\text{ GB for } 10\\text{M docs}',
                    note: 'Storing one matrix per doc multiplies RAM 25x over a single 768-dim FP16 vector (1.5 KB/doc)!',
                  },
                  {
                    label: 'ColBERTv2 Centroid + Residual Quantization',
                    tex: 'd_j \\approx c_{\\text{id}(j)} + r_j, \\quad \\text{centroid ID (16 bits)} + 128 \\times 2\\text{ bits} = 34\\text{ bytes/token}',
                    note: 'Where c_{id(j)} = nearest K-means cluster centroid and r_j = 2-bit residual vector—cutting footprint 6x-10x while keeping MaxSim accuracy.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Why Sum of Max (Not Average)?</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Taking the <em>maximum</em> over document tokens <MathFormula tex="j" /> prevents a long document
                      full of unrelated paragraphs from diluting a single sharp match, while <em>summing</em> across
                      query tokens <MathFormula tex="i" /> enforces multi-concept coverage.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Centroid Pruning Speeds Up Search
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In <strong>ColBERTv2</strong> (Santhanam et al., 2022), centroids serve double duty: an inverted
                      list maps each centroid to matching documents so query tokens fetch only nearby centroid postings
                      before running exact residual decoding.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the 4 derivation steps above to see both the accuracy secret of ColBERT and the exact math
                behind ColBERTv2&apos;s compression:
              </p>
              <ul>
                <li>
                  <strong>Steps 1–2 (Why <code>MaxSim</code> Works):</strong> By taking <MathFormula tex="\max_j" /> over
                  document tokens and summing over query tokens <MathFormula tex="i" />, every query constraint gets
                  matched cleanly without long-document dilution.
                </li>
                <li>
                  <strong>Steps 3–4 (Solving the 384 GB Memory Wall):</strong> Raw 16-bit floating-point (FP16) token
                  vectors take <MathFormula tex="150 \times 128 \times 2 = 38.4\text{ KB/doc}" />. ColBERTv2 clusters all
                  token vectors into <MathFormula tex="K" />-means centroids and stores only a 2-byte centroid ID plus
                  2-bit quantized residual differences (<code>34 bytes/token</code> instead of <code>256 bytes/token</code>)
                  —cutting storage 7.5× while using centroid inverted lists to prune candidates!
                </li>
              </ul>
              <Callout kind="production" title="When to Choose ColBERT vs. Single-Vector Bi-Encoder">
                Choose single-vector Bi-Encoders when RAM/disk budget is tightest; deploy <strong>ColBERTv2</strong> when
                queries contain compositional multi-constraint requirements (e.g., legal clauses, code/API troubleshooting,
                multi-hop QA) that single-vector pooling loses.
              </Callout>
            </>
          ),
          terms: ['ColBERTv2 Residual Compression'],
          references: [
            {
              label: 'ColBERT: Efficient and Effective Passage Search via Contextualized Late Interaction over BERT',
              authors: 'Khattab, O., & Zaharia, M.',
              venue: 'Proceedings of the 43rd ACM SIGIR, pp. 39–48',
              year: 2020,
            },
            {
              label: 'ColBERTv2: Effective and Efficient Retrieval via Lightweight Late Interaction',
              authors: 'Santhanam, K., Khattab, O., Saad-Falcon, J., Potts, C., & Zaharia, M.',
              venue: 'Proceedings of NAACL-HLT, pp. 3715–3734',
              year: 2022,
            },
          ],
        },
        {
          id: 'check-colbert-maxsim',
          title: 'Diagnostic Check: ColBERT Late Interaction & Storage Compression',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.2.1',
          fragments: 0,
          takeaway:
            'ColBERT computes Σᵢ maxⱼ(qᵢ · dⱼ) over precomputed token embeddings and uses ColBERTv2 centroid + residual bits to cut the 25x multi-vector RAM overhead.',
          visual: (
            <CheckQuestion
              scenario="A retrieval team switches from a 768-dim FP16 Bi-Encoder (1.5 KB/doc) to uncompressed 128-dim FP16 ColBERT (150 tokens/doc) on 10M documents. Quality improves significantly on multi-constraint queries, but index RAM explodes by >25x."
              prompt="Why did ColBERT improve multi-constraint accuracy over the Bi-Encoder, and how does ColBERTv2 solve the RAM explosion?"
              options={[
                {
                  id: 'a',
                  label: 'ColBERT feeds Q and D jointly through BERT layers; ColBERTv2 drops all doc vectors from memory',
                  detail: 'ColBERT keeps document encoding offline and does not run joint Transformer cross-attention.',
                },
                {
                  id: 'b',
                  label: 'ColBERT averages all token-pair dot products; ColBERTv2 truncates documents down to 1 vector',
                  detail: 'Averaging across all token pairs dilutes sharp matches, and 1 vector reverts to Bi-Encoder.',
                },
                {
                  id: 'c',
                  label: 'ColBERT uses Okapi BM25 TF weights inside BERT; ColBERTv2 switches vectors to 64-bit doubles',
                  detail: 'Switching to 64-bit floats would quadruple memory usage instead of compressing it.',
                },
                {
                  id: 'd',
                  label: 'MaxSim aligns each query token to its best doc token; ColBERTv2 stores centroid IDs + 2-bit residuals',
                  detail: 'Per-token MaxSim stops dilution, and centroid + low-bit residuals cut memory 6x-10x.',
                },
              ]}
              correctId="d"
              explanation="ColBERT avoids single-vector pooling loss by keeping per-token embeddings and scoring each query token via max_j(q_i · d_j). Because 150 FP16 token vectors/doc consumes 38.4 KB/doc (~384 GB for 10M docs), ColBERTv2 clusters token vectors into K-means centroids and stores only centroid IDs plus 1-bit or 2-bit quantized residuals."
            />
          ),
          notes: (
            <p>
              With hybrid retrieval and late interaction architectures mastered, Section 8.2.2 establishes how we
              measure ranking quality both offline (<code>Precision@K</code>, <code>MRR</code>, <code>NDCG@K</code>)
              and online (<code>Team-Draft Interleaving</code>).
            </p>
          ),
        },
      ],
    },
    {
      id: 'evaluation-metrics-interleaving-and-lab',
      number: '8.2.2',
      title: 'Offline & Online Ranking Evaluation, Interleaving & Lab',
      depth: 'sota',
      summary:
        'Contrast Precision@K, Mean Reciprocal Rank (MRR), and graded NDCG@K, defeat Search Engine Results Page (SERP) position bias with Team-Draft Interleaving, test intuition in HybridRrfNdcgLab, and verify mastery.',
      prerequisites: ['Sections 8.1.1–8.2.1 (Bi-Encoders, Cross-Encoders, RRF, ColBERT MaxSim)'],
      terms: [
        'Precision at Rank K (Precision@K)',
        'Mean Reciprocal Rank (MRR)',
        'Normalized Discounted Cumulative Gain (NDCG@K)',
        'Team-Draft Interleaving',
      ],
      slides: [
        {
          id: 'offline-metrics-precision-mrr-ndcg',
          title: 'Offline Ranking Evaluation: Precision@K, MRR & Graded NDCG@K',
          subtitle:
            'Why Precision at Rank K (Precision@K) and Mean Reciprocal Rank (MRR) miss graded order, and how Normalized Discounted Cumulative Gain (NDCG@K) fixes them',
          tag: 'SOTA · Offline Metrics',
          fragments: 2,
          takeaway:
            'Precision@K is order-blind and MRR inspects only the first binary hit; NDCG@K models graded relevance (2^rel - 1) discounted logarithmically by rank position.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Comparing Precision@K, MRR, and Graded NDCG@K"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Precision@K (Order-Blind Set Accuracy)',
                    tex: '\\text{Precision@}K = \\frac{1}{K} \\sum_{i=1}^{K} \\mathbb{I}[\\text{rel}_i > 0]',
                    note: 'Where K = result cutoff and rel_i = relevance grade at rank i. Putting the gold doc at #1 vs #K gives the exact same score!',
                  },
                  {
                    label: 'Mean Reciprocal Rank (MRR — First Binary Hit)',
                    tex: '\\text{MRR} = \\frac{1}{|Q|} \\sum_{q \\in Q} \\frac{1}{\\text{rank}_1(q)}',
                    note: 'Where |Q| = test queries and rank_1(q) = rank of first relevant hit. Ideal for single-answer lookup, blind to hits below rank_1.',
                  },
                  {
                    label: 'Discounted Cumulative Gain (DCG@K)',
                    tex: '\\text{DCG@}K = \\sum_{i=1}^{K} \\frac{2^{\\text{rel}_i} - 1}{\\log_2(i + 1)}, \\quad \\text{rel}_i \\in \\{0, 1, 2, 3\\}',
                    note: 'Exponential gain (0, 1, 3, 7) rewards rel=3 gold hits strongly; log2(i+1) discounts deep positions smoothly.',
                  },
                  {
                    label: 'Normalize by Ideal DCG (IDCG@K -> NDCG@K)',
                    tex: '\\text{NDCG@}K = \\frac{\\text{DCG@}K}{\\text{IDCG@}K} \\in [0, 1]',
                    note: 'Where IDCG@K = DCG of judged docs sorted descending—putting all queries on the same [0, 1] scale.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Choosing K to Match Product Surface</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Always align <MathFormula tex="K" /> with user attention: use <code>NDCG@10</code> for web/product
                      search results, <code>NDCG@3</code> or <code>MRR@5</code> for voice or Retrieval-Augmented
                      Generation (<code>RAG</code>) context windows, and <code>Recall@100</code> for Stage-1 retrieval
                      funnels!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      Unjudged Document Trap
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Offline test collections leave unpooled documents unjudged (often treated as <code>rel=0</code>).
                      When a new neural retriever surfaces valid synonyms absent from old lexical pools, naive{' '}
                      <code>NDCG@10</code> unfairly penalizes it until new human or Large Language Model (<code>LLM</code>)
                      judgments are collected!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the 4 metric definitions above to match the right offline metric to each stage of your
                hybrid search stack:
              </p>
              <ul>
                <li>
                  <strong>Stage 1 vs. Stage 3 Metrics:</strong> Measure <code>Recall@100</code> on Stage 1 (Hybrid BM25
                  + HNSW) because missing a document there kills your ceiling; measure <code>NDCG@10</code> or{' '}
                  <code>NDCG@3</code> after Stage-2/3 reranking because users and LLMs care heavily about top-slot
                  ordering.
                </li>
                <li>
                  <strong>Why <MathFormula tex="\text{IDCG@}K" /> Normalization Matters (Järvelin &amp; Kekäläinen, 2002):</strong>{' '}
                  A query with only 1 relevant document has a maximum possible DCG of <MathFormula tex="7.0" />, while a
                  broad query has a much larger DCG. Dividing by <MathFormula tex="\text{IDCG@}K" /> guarantees both
                  queries score <code>1.0</code> when perfectly ordered—and watch out for unjudged neural hits being
                  falsely penalized as <code>rel = 0</code>!
                </li>
              </ul>
            </>
          ),
          terms: [
            'Precision at Rank K (Precision@K)',
            'Mean Reciprocal Rank (MRR)',
            'Normalized Discounted Cumulative Gain (NDCG@K)',
          ],
          references: [
            {
              label: 'Cumulated Gain-Based Evaluation of IR Techniques',
              authors: 'Järvelin, K., & Kekäläinen, J.',
              venue: 'ACM Transactions on Information Systems (TOIS), 20(4), pp. 422–446',
              year: 2002,
            },
            {
              label: 'Learning to Rank Using Gradient Descent',
              authors: 'Burges, C., Shaked, T., Renshaw, E., Lazier, A., Deeds, M., Hamilton, N., & Hullender, G.',
              venue: 'Proceedings of the 22nd ICML, pp. 89–96',
              year: 2005,
            },
            {
              label: 'The TREC-8 Question Answering Track Report',
              authors: 'Voorhees, E. M.',
              venue: 'Proceedings of TREC-8, NIST Special Publication 500-246, pp. 77–82',
              year: 1999,
            },
          ],
        },
        {
          id: 'online-eval-interleaving-and-position-bias',
          title: 'Online Evaluation: Click-Through Rate (CTR) Bias & Team-Draft Interleaving',
          subtitle:
            'Eliminating Search Engine Results Page (SERP) position bias and cutting A/B traffic needs 10x–100x via coin-flip Team-Draft Interleaving',
          tag: 'SOTA · Online Experimentation',
          fragments: 2,
          takeaway:
            'Raw Click-Through Rate (CTR) is confounded by position bias; Team-Draft Interleaving compares two rankers inside the same user SERP to achieve 10x–100x higher statistical sensitivity.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <TeamDraftInterleavingSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Raw Clicks Mislead</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Users scan top-down: slot 1 draws 30%+ clicks even when inferior to slot 3 (position bias), and
                      naive <strong>Click-Through Rate (CTR)</strong> ignores abandonment or quick-back bounces when a
                      bad snippet tricks a click!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. When You Still Need Full A/B Tests
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Team-Draft Interleaving</strong> excels for ranking order comparisons, cutting required
                      traffic <code>10x–100x</code>. However, it cannot measure UI layout changes, snippet design, or
                      long-term session retention—which still require full bucketed A/B tests.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the Team-Draft Interleaving protocol left-to-right in the SVG above:
              </p>
              <ul>
                <li>
                  <strong>1. Coin-Flip Draft (Center Box):</strong> Here Ranker B won the coin flip, so Team B drafts its
                  top choice <code>D3</code> into Slot 1. Team A then drafts its top unplaced doc <code>D1</code> into
                  Slot 2. On the next turn, Team B&apos;s second item <code>D1</code> is already placed, so B skips it
                  and drafts <code>D5</code> into Slot 3—and when the user clicks Slot 3, Team B wins the credit!
                </li>
                <li>
                  <strong>2. Why It Saves 10×–100× Traffic (Right Box):</strong> Both rankers get equal 50/50 odds of
                  drafting Slot 1, and both are evaluated on the <em>exact same user and query</em>, cancelling
                  user-to-user variance completely. Still pair interleaving with dwell-time filters and full bucketed A/B
                  tests whenever UI snippets or retention matter!
                </li>
              </ul>
              <Callout kind="pitfall" title="Offline NDCG vs. Online Click Disagreement">
                Never ship solely on offline <code>NDCG@10</code> gains or raw <code>CTR</code> spikes: a ranker that
                pushes clickbait titles raises short-term CTR while hurting downstream conversion and session success.
                Pair interleaving with dwell-time-weighted clicks and business KPI guardrails!
              </Callout>
            </>
          ),
          terms: ['Team-Draft Interleaving'],
          references: [
            {
              label: 'How Does Clickthrough Data Reflect Retrieval Quality?',
              authors: 'Radlinski, F., Kurup, M., & Joachims, T.',
              venue: 'Proceedings of the 17th ACM CIKM, pp. 43–52',
              year: 2008,
            },
            {
              label: 'Large-Scale Validation and Analysis of Interleaved Search Evaluation',
              authors: 'Chapelle, O., Joachims, T., Radlinski, F., & Yue, Y.',
              venue: 'ACM Transactions on Information Systems (TOIS), 30(1), Article 6',
              year: 2012,
            },
          ],
        },
        {
          id: 'interactive-lab-hybrid-rrf-ndcg',
          title: 'Interactive Lab: Hybrid RRF Fusion, ColBERT MaxSim & NDCG@K Evaluation',
          subtitle:
            'Predict–Observe–Explain (POE) across 50 ms Service-Level Agreement (SLA) funnels, Reciprocal Rank Fusion (RRF), ColBERT Maximum Similarity (MaxSim), and Normalized Discounted Cumulative Gain (NDCG@K)',
          tag: 'SOTA · Interactive Lab',
          fragments: 0,
          takeaway:
            'Test your intuition before stepping: 2-stage funnels fit 50 ms SLAs, RRF rewards dual-list consensus invariant to raw score scales, ColBERT MaxSim catches missing token constraints, and NDCG@K exposes buried gold hits hidden by Precision@K.',
          visual: <HybridRrfNdcgLab />,
          notes: (
            <>
              <p>Step through all 4 scenarios in the lab:</p>
              <ol>
                <li>
                  <strong>Bi vs. Cross Funnel:</strong> Compare exhaustive Cross-Encoder latency (~3,500 s) against
                  HNSW ANN + top-100 GPU Cross-Encoder reranking (38 ms &lt; 50 ms SLA).
                </li>
                <li>
                  <strong>Hybrid BM25 + HNSW RRF:</strong> See raw <code>[0, 34.2]</code> BM25 scores overwhelm cosine
                  similarities under naive addition, while <code>RRF (k=60)</code> elevates consensus doc <code>D1</code>.
                </li>
                <li>
                  <strong>ColBERT MaxSim:</strong> Watch row-wise <code>max(q_i · d_j)</code> rescue{' '}
                  <code>&quot;cuda vram alloc leak&quot;</code> (2.76 vs. 2.19) where single-vector pooling failed.
                </li>
                <li>
                  <strong>NDCG@4 Sensitivity:</strong> Observe two rankers tied at <code>Precision@4 = 0.75</code> diverge
                  sharply under <code>NDCG@4</code> (<code>0.951</code> vs. <code>0.548</code>).
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-eval-and-hybrid-sota',
          title: 'Diagnostic Check: Hybrid Stacks, Late Interaction & Ranking Evaluation',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 8.2.2',
          fragments: 0,
          takeaway:
            'NDCG@K captures graded rank order where Precision@K ties, and Team-Draft Interleaving eliminates inter-user variance and slot position bias with 10x–100x less traffic.',
          visual: (
            <CheckQuestion
              scenario="You launch a new Hybrid BM25 + HNSW + ColBERTv2 ranker. Offline evaluation shows Precision@5 stays unchanged at 0.60, yet NDCG@5 jumps from 0.64 to 0.89. Next, you need to compare the new ranker against production online with minimal user traffic."
              prompt="Why did NDCG@5 jump while Precision@5 stayed flat, and which online protocol gives the highest statistical power per query?"
              options={[
                {
                  id: 'a',
                  label: 'Precision@5 uses graded weights while NDCG@5 counts binary hits; use 50/50 bucket A/B tests',
                  detail: 'It is the reverse: Precision@K is binary and order-blind, while NDCG@K is graded and rank-discounted.',
                },
                {
                  id: 'b',
                  label: 'NDCG@5 rewards moving rel=3 hits to rank 1; Team-Draft Interleaving removes slot and user bias',
                  detail: 'Logarithmic rank discounting rewards top placement, and coin-flip interleaving pairs same-session clicks.',
                },
                {
                  id: 'c',
                  label: 'NDCG@5 ignores Ideal DCG normalization; raw Click-Through Rate on rank 1 gives unbiased wins',
                  detail: 'NDCG@K divides by IDCG@K, and raw rank-1 CTR suffers severely from position bias.',
                },
                {
                  id: 'd',
                  label: 'Precision@5 penalizes unjudged synonyms twice; Cross-Encoder interleaving swaps UI snippets',
                  detail: 'Precision@K treats unjudged hits identically to NDCG@K, and interleaving tests ranking order.',
                },
              ]}
              correctId="b"
              explanation="Precision@5 only checks how many of the top-5 documents are relevant (binary set membership), so moving a rel=3 gold document from rank 5 to rank 1 leaves Precision@5 unchanged at 0.60 while boosting NDCG@5 dramatically via (2^rel - 1)/log2(i+1). Online, Team-Draft Interleaving places both rankers on the same SERP with coin-flip slot priority, removing inter-user variance and cutting required traffic 10x–100x."
            />
          ),
          notes: (
            <p>
              Across Chapters 1–8, you have built the complete core Information Retrieval engine: Boolean/TF-IDF &amp;
              Cranfield foundations, compressed inverted indexes, Okapi BM25 + Block-Max WAND exact pruning, Corpus
              Statistics &amp; Query Likelihood/RM3, SPIMI &amp; distributed Scatter–Gather sharding, web-scale crawling
              &amp; PageRank, query understanding + LambdaMART LTR, Hybrid BM25 + HNSW RRF fusion, ColBERT MaxSim +
              Cross-Encoder reranking funnels, and offline/online evaluation—ready for Chapter 9&apos;s capstone on RAG
              Architectures, Chunking, Multimodal ColPali &amp; Agentic Search!
            </p>
          ),
        },
      ],
    },
  ],
};
