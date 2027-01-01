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
} from '@/primitives';
import { QueryIntentAndLtrLab } from './labs/QueryIntentAndLtrLab';

function MultiStageFunnelSvg() {
  return (
    <svg
      viewBox="0 0 840 245"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Multi-stage retrieval funnel narrowing 100 million documents through L0 Shard Scatter/Gather (1,000 docs, <15 ms), L1 LambdaMART (100 docs, <20 ms), and L2 Cross-Encoder (20 docs, <40 ms)"
    >
      <defs>
        <marker id="msf-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="10" y="10" width="820" height="225" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="34" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Multi-Stage Retrieval Funnel: Trade Exponentially More Compute Per Doc as Candidate Set Shrinks
      </text>

      {/* Corpus */}
      <rect x="26" y="64" width="136" height="106" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="94" y="88" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--text)">
        Corpus Index
      </text>
      <text x="94" y="110" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--accent)">
        100,000,000
      </text>
      <text x="94" y="128" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        Sharded across
      </text>
      <text x="94" y="143" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        N leaf nodes
      </text>

      <line x1="164" y1="117" x2="198" y2="117" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#msf-arr)" />

      {/* L0 */}
      <rect x="204" y="54" width="188" height="126" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="298" y="76" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
        Layer 0 (L0): Retrieval
      </text>
      <text x="298" y="96" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        BM25 + HNSW ANN
      </text>
      <text x="298" y="116" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        100M -&gt; 1,000 docs
      </text>
      <text x="298" y="136" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        ~10 us/doc budget
      </text>
      <rect x="226" y="148" width="144" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="298" y="163" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Budget: &lt;15 ms (CPU)
      </text>

      <line x1="394" y1="117" x2="428" y2="117" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#msf-arr)" />

      {/* L1 */}
      <rect x="434" y="54" width="182" height="126" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="525" y="76" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--purple)">
        Layer 1 (L1): GBDT LTR
      </text>
      <text x="525" y="96" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        LambdaMART (300 trees)
      </text>
      <text x="525" y="116" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1,000 -&gt; 100 docs
      </text>
      <text x="525" y="136" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        ~20 us/doc (200+ feats)
      </text>
      <rect x="453" y="148" width="144" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="525" y="163" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Budget: &lt;20 ms (CPU)
      </text>

      <line x1="618" y1="117" x2="652" y2="117" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#msf-arr)" />

      {/* L2 */}
      <rect x="658" y="54" width="156" height="126" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="736" y="76" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        Layer 2 (L2): Neural
      </text>
      <text x="736" y="96" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        Cross-Encoder GPU
      </text>
      <text x="736" y="116" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        100 -&gt; Top 20 docs
      </text>
      <text x="736" y="136" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
        ~1.5 ms/doc attention
      </text>
      <rect x="670" y="148" width="132" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="736" y="163" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Budget: &lt;40 ms (GPU)
      </text>

      <rect x="26" y="192" width="788" height="30" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="420" y="211" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Total Cascade Budget: 5 ms Query Understanding + 15 ms L0 + 20 ms L1 + 40 ms L2 = 80 ms p99 SLA
      </text>
    </svg>
  );
}

const IPS_LAMBDAMART_CODE = `import numpy as np

# --- Counterfactual Inverse Propensity Scoring (IPS) for Click Position Bias ---
# Estimated Position-Based Model (PBM) examination propensities P(E=1 | rank k)
# Measured offline via randomized result-pair swaps (Joachims et al., WSDM 2017)
PROPENSITY_BY_RANK = {1: 1.00, 2: 0.68, 3: 0.49, 4: 0.36, 5: 0.28, 10: 0.11}

def compute_ips_sample_weights(
    clicked_ranks: list[int],
    clip_min_propensity: float = 0.15,
) -> np.ndarray:
    """
    Weight each clicked document by 1 / P(E=1 | rank).
    Propensity clipping (tau = 0.15) bounds max weight at 6.67x so noisy
    rare clicks at deep ranks (e.g., pos 10 -> 9.09x) do not blow up variance!
    """
    weights = []
    for k in clicked_ranks:
        p_k = PROPENSITY_BY_RANK.get(k, 0.10)
        p_clipped = max(p_k, clip_min_propensity)
        weights.append(1.0 / p_clipped)
    return np.asarray(weights, dtype=np.float64)

# --- LambdaMART Pairwise Pseudo-Gradient with |Delta NDCG| & IPS Weight ---
def lambdamart_pair_lambda(
    s_i: float,
    s_j: float,
    delta_ndcg_ij: float,
    ips_weight_i: float,
    sigma: float = 1.0,
) -> tuple[float, float]:
    """
    Given y_i > y_j: compute pseudo-gradient lambda_ij and second-order
    Hessian h_ij for Newton-Raphson GBDT leaf value updates.
    """
    rho_ij = 1.0 / (1.0 + np.exp(sigma * (s_i - s_j)))
    scale = sigma * abs(delta_ndcg_ij) * ips_weight_i
    lambda_ij = -scale * rho_ij                 # Pulls winner i up, pushes loser j down
    hessian_ij = (sigma * scale) * rho_ij * (1.0 - rho_ij)
    return lambda_ij, hessian_ij`;

export const multiStageFunnelAndLambdaMartTopic: Topic = {
  id: 'multi-stage-funnel-and-lambdamart',
  number: '7.2',
  title: 'Multi-Stage Retrieval Funnels, LambdaMART & Production Debiasing',
  summary:
    'Design <80 ms p99 search cascades (L0 BM25 + HNSW ANN -> L1 GBDT LambdaMART -> L2 Cross-Encoder), derive Pointwise vs. Pairwise RankNet vs. Listwise LambdaMART |ΔNDCG| pseudo-gradients, and eliminate position bias, feature skew, and GPU tail-latency collapses.',
  status: 'ready',
  sections: [
    {
      id: 'multi-stage-cascades-and-ltr-formulations',
      number: '7.2.1',
      title: 'Multi-Stage Cascades & Learning-to-Rank Formulations',
      depth: 'internals',
      summary:
        'Multi-stage search cascade sizing and cost math (L0 Shard Scatter/Gather BM25 + ANN -> L1 GBDT LambdaMART -> L2 Cross-Encoder), Pointwise vs. Pairwise (RankNet / RankSVM) vs. Listwise (LambdaRank / LambdaMART) formulations, and exact |ΔNDCG| pseudo-gradient derivations.',
      prerequisites: [
        'ir-02-bm25-wand',
        'ir-07-index-construction (Distributed Scatter–Gather L0 shards)',
        'ir-05-crawling-pagerank (PageRank link-authority features)',
      ],
      terms: [
        'Learning-to-Rank (LTR)',
        'Gradient Boosted Decision Trees (GBDT)',
        'Lambda Multiple Additive Regression Trees (LambdaMART)',
        'RankNet / RankSVM',
        'Normalized Discounted Cumulative Gain (NDCG)',
      ],
      slides: [
        {
          id: 'multi-stage-funnel-sizing-math',
          title: 'The Multi-Stage Retrieval Funnel: L0 → L1 → L2 Sizing Math',
          subtitle:
            'Compose Layer 0 (L0) BM25 + Hierarchical Navigable Small World (HNSW) Approximate Nearest Neighbor (ANN), Layer 1 (L1) Gradient Boosted Decision Trees (GBDT) LambdaMART Learning-to-Rank (LTR), and Layer 2 (L2) GPU Cross-Encoders',
          tag: 'Internals · Architecture & Sizing',
          fragments: 3,
          takeaway:
            'Each stage trades a 10x smaller candidate pool for 10x–100x richer per-document compute: L0 scans 100M docs via inverted/HNSW indexes, L1 scores 1,000 docs via tabular GBDTs, and L2 runs full Transformer cross-attention on the top 20–50.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MultiStageFunnelSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      L0: Shard Scatter/Gather (&lt;15 ms)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Coordinator broadcasts to <em>M</em> leaf shards in parallel. Each shard merges{' '}
                      <strong>Okapi BM25</strong> (Block-Max WAND) + <strong>Hierarchical Navigable Small World (HNSW)</strong>{' '}
                      dense ANN vectors, returning top-<em>k</em> to merge into 1,000 candidates. (HNSW constructs a
                      multi-layer proximity graph over precomputed embeddings for sub-linear nearest-neighbor hops—covered
                      in full in Chapter 8.)
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      L1: GBDT LambdaMART (&lt;20 ms)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      <strong>Gradient Boosted Decision Trees (GBDT)</strong> score 1,000 candidates across 200+
                      heterogeneous signals (BM25F fields, PageRank, freshness, CTR, bi-encoder cosine) in{' '}
                      <strong>Central Processing Unit (CPU)</strong> cache-friendly tree arrays—pruning to top 100.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      L2: Cross-Encoder (&lt;40 ms)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Concatenates <code>[CLS] query [SEP] doc</code> for full token-to-token self-attention on{' '}
                      <strong>Graphics Processing Unit (GPU)</strong> batches. At ~1.5 ms/doc, scoring 1,000 docs would
                      take <strong>1,500 ms</strong>—so L2 only inspects the top 20–50!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Staff sizing check: suppose you have 10 shards, each holding 10M documents, and you need{' '}
                <code>1,000</code> global candidates at L0. Should every shard return <code>1,000</code> docs, or{' '}
                <code>100</code>? Returning <code>100</code> assumes uniform relevance distribution across shards! To
                guarantee 99.9% recall when hot docs cluster on specific shards, coordinators request{' '}
                <code>k_shard ≈ 200–300</code> per shard (with lightweight shard-selection or score calibration) and trim
                at the gather node.
              </p>
              <Callout kind="invariant" title="Why GBDTs Still Dominate L1 Tabular Reranking">
                Neural MLPs struggle with unnormalized heterogeneous tabular features (click counts spanning{' '}
                <code>0..10^8</code>, boolean stock flags, missing ages) without heavy preprocessing. Decision trees
                split on monotonic rank thresholds natively, handle missing values cleanly, and evaluate 300 trees over
                1,000 candidates in &lt;15 ms on CPU via Single Instruction, Multiple Data (SIMD) QuickScorer bitmasks.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'High Accuracy Retrieval with Multiple Nested Ranker',
              authors: 'Matveeva, I., Burges, C., Burkard, T., Laucius, A., & Wong, L.',
              venue: 'Proceedings of the 29th Annual International ACM SIGIR Conference',
              year: 2006,
            },
            {
              label: 'Passage Re-ranking with BERT',
              authors: 'Nogueira, R., & Cho, K.',
              venue: 'arXiv:1901.04085 (NYU)',
              year: 2019,
            },
          ],
        },
        {
          id: 'ltr-pointwise-vs-pairwise-ranknet',
          title: 'Learning-to-Rank: Pointwise MSE vs. Pairwise RankSVM / RankNet',
          subtitle:
            'Why predicting absolute scores with Mean Squared Error (MSE) fails, and how Rank Support Vector Machine (RankSVM) and RankNet turn ranking into binary preference pairs',
          tag: 'Internals · Formal LTR',
          fragments: 2,
          takeaway:
            'Pointwise MSE wastes model capacity on irrelevant tail ranks and absolute scale calibration; Pairwise RankSVM and RankNet compare relative pairs (s_i - s_j) but still treat rank-1 mistakes equal to rank-99 mistakes.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Pairwise RankNet Cost & Logistic Gradient (Burges et al. 2005)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Pointwise Baseline Failure',
                    tex: '\\mathcal{L}_{\\text{MSE}} = \\sum_{i=1}^{N} (s_i - y_i)^2 \\quad \\text{(scale-bound, position-blind)}',
                    note: 'Where N = candidate docs, s_i = model score, y_i in {0,1,2,3} = ground-truth grade. Assumes uniform grade spacing and weights rank-400 errors equally with rank-1.',
                  },
                  {
                    label: '2. Pairwise Preference Probability',
                    tex: 'P_{ij} = P(D_i \\succ D_j) = \\frac{1}{1 + e^{-\\sigma(s_i - s_j)}}',
                    note: 'Where sigma > 0 = sigmoid slope and (s_i - s_j) = predicted score gap between labeled pair y_i > y_j from the same query.',
                  },
                  {
                    label: '3. RankNet Cross-Entropy Loss',
                    tex: 'C_{ij} = -\\bar{P}_{ij} \\log P_{ij} - (1 - \\bar{P}_{ij}) \\log(1 - P_{ij}) = \\log\\bigl(1 + e^{-\\sigma(s_i - s_j)}\\bigr)',
                    note: 'Where P_bar_ij = 1 is target preference for y_i > y_j. Minimizing C_ij smoothly pushes s_i > s_j (cf. RankSVM hinge loss max(0, 1 - (s_i - s_j))).',
                  },
                  {
                    label: '4. Unweighted Pairwise Gradient',
                    tex: '\\frac{\\partial C_{ij}}{\\partial s_i} = \\frac{-\\sigma}{1 + e^{\\sigma(s_i - s_j)}} = -\\frac{\\partial C_{ij}}{\\partial s_j}',
                    note: 'Clean push-pull gradient! Yet swapping ranks 1 & 2 gets the exact same weight as swapping ranks 49 & 50.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      Why Pointwise Breaks Across Queries
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Query A has 500 mediocre documents (max relevance <code>1</code>); Query B has 5 perfect documents
                      (relevance <code>3</code>). Only relative ordering <em>within each query</em> affects NDCG@K—predicting
                      absolute scores forces trees to waste splits calibrating query difficulty!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      RankNet / RankSVM Blind Spot: Rank Position
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      A list with 4 relevant docs at ranks 1–4 and 96 irrelevant docs at ranks 5–100 still creates{' '}
                      <code>O(N^2)</code> pairs. If rank 50 and rank 51 are inverted, unweighted RankNet chases that
                      worthless bottom-tail swap instead of perfecting ranks 1–5!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the 4 derivation steps and the two failure cards below them to understand why Learning-to-Rank
                evolved from Pointwise → Pairwise → Listwise:
              </p>
              <ul>
                <li>
                  <strong>Pointwise (Step 1 + Left Card):</strong> Training a regression model on{' '}
                  <MathFormula tex="(s_i - y_i)^2" /> wastes tree splits predicting absolute score offsets across easy vs.
                  hard queries—and treats an error at rank 400 identically to an error at rank 1.
                </li>
                <li>
                  <strong>Pairwise RankSVM &amp; RankNet (Steps 2–4 + Right Card):</strong> Using within-query score
                  differences <MathFormula tex="(s_i - s_j)" /> eliminates cross-query calibration noise (RankSVM uses
                  hinge loss; RankNet uses smooth logistic cross-entropy). Yet unweighted pairs still care just as much
                  about fixing ranks 50 vs. 51 as ranks 1 vs. 2—setting up LambdaMART&apos;s{' '}
                  <MathFormula tex="|\Delta\text{NDCG}_{ij}|" /> breakthrough next!
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Optimizing Search Engines using Clickthrough Data (RankSVM)',
              authors: 'Joachims, T.',
              venue: 'Proceedings of the 8th ACM SIGKDD International Conference',
              year: 2002,
            },
            {
              label: 'Learning to Rank using Gradient Descent (RankNet)',
              authors: 'Burges, C., Shaked, T., Renshaw, E., et al.',
              venue: 'Proceedings of the 22nd International Conference on Machine Learning (ICML)',
              year: 2005,
            },
          ],
        },
        {
          id: 'lambdarank-and-lambdamart-ndcg',
          title: 'Listwise LTR & LambdaMART: Optimizing |ΔNDCG| Directly',
          subtitle:
            'How Lambda Multiple Additive Regression Trees (LambdaMART) bridges non-differentiable Normalized Discounted Cumulative Gain (NDCG) and Newton-Raphson GBDTs',
          tag: 'Internals · LambdaMART Math',
          fragments: 2,
          takeaway:
            'Because sorting makes NDCG@K non-differentiable, LambdaMART skips writing a smooth loss function and writes the exact pseudo-gradient directly—multiplying RankNet pair gradients by |ΔNDCG_ij|.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="LambdaMART |ΔNDCG| Pseudo-Gradient & MART Leaf Update (Burges 2010)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Why NDCG Cannot Be Differentiated Directly',
                    tex: '\\text{NDCG}@K = \\frac{1}{\\text{IDCG}@K} \\sum_{r=1}^{K} \\frac{2^{y_r} - 1}{\\log_2(r + 1)}',
                    note: 'Where K = cutoff, r = rank, y_r = grade at rank r, and IDCG@K = ideal max DCG. Sorting makes r a step function of scores s, so d(NDCG)/ds = 0 almost everywhere!',
                  },
                  {
                    label: '2. LambdaRank / LambdaMART Pseudo-Gradient',
                    tex: '\\lambda_{ij} = \\frac{-\\sigma}{1 + e^{\\sigma(s_i - s_j)}} \\cdot |\\Delta\\text{NDCG}_{ij}|, \\qquad \\lambda_i = \\sum_{j: y_i > y_j} \\lambda_{ij} - \\sum_{j: y_j > y_i} \\lambda_{ji}',
                    note: 'Where |Delta NDCG_ij| = exact change in NDCG if docs i and j swapped ranks in the current sorted list, and lambda_i = net gradient on doc i.',
                  },
                  {
                    label: '3. Worked Calculation: (y=3@pos3 vs y=0@pos1)',
                    tex: '|\\Delta\\text{NDCG}_{3,1}| = \\frac{(2^3 - 2^0)\\bigl(\\tfrac{1}{\\log_2 2} - \\tfrac{1}{\\log_2 4}\\bigr)}{\\text{IDCG}@3} = \\frac{7 \\times (1.0 - 0.5)}{8.893} = 0.394',
                    note: 'Contrast with (y=2@pos2 vs y=0@pos1): 3 * (1.0 - 0.631) / 8.893 = 0.125 -> 3.16x smaller gradient!',
                  },
                  {
                    label: '4. MART Second-Order Newton Leaf Value',
                    tex: 'h_{ij} = \\sigma^2 |\\Delta\\text{NDCG}_{ij}| \\rho_{ij}(1 - \\rho_{ij}), \\quad w_m = \\frac{-\\sum_{i \\in I_m} \\lambda_i}{\\sum_{i \\in I_m} h_i + \\gamma}',
                    note: 'Where rho_ij = 1/(1+e^{sigma(s_i-s_j)}), h_i = summed Hessian on doc i, I_m = docs in tree leaf m, gamma = L2 reg, and w_m = leaf output.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Top-Rank Focusing Automatic!
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Because <code>1 / log2(r + 1)</code> flattens sharply at deep ranks, swapping rank 50 and rank 51
                      yields tiny <code>|ΔNDCG|</code>—focusing tree splits almost exclusively on getting ranks 1–10
                      exact!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      O(N^2) Pairwise Scaling in Production
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      At training time, a 1,000-doc query has 500k pairs; libraries like LightGBM compute{' '}
                      <code>λ_i</code> in <code>O(N^2)</code> over distinct-label pairs (skipping <code>y_i == y_j</code>{' '}
                      zeros) or sample pairs around top-K. Inference only runs the trees in <code>O(T * depth)</code>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the 4 derivation steps and the worked calculation (<MathFormula tex="0.394" /> vs.{' '}
                <MathFormula tex="0.125" />) to see why LambdaMART dominates L1 tabular ranking:
              </p>
              <ul>
                <li>
                  <strong>Why Pseudo-Gradients Work (Steps 1–2):</strong> Gradient boosting never needs to evaluate the
                  loss function directly—it only needs first derivatives (<MathFormula tex="\lambda_i" />) and second
                  derivatives (<MathFormula tex="h_i" />). Multiplying each RankNet pair gradient by{' '}
                  <MathFormula tex="|\Delta\text{NDCG}_{ij}|" /> forces the tree ensemble to chase swaps that actually
                  move NDCG@K!
                </li>
                <li>
                  <strong>Worked Verification (Step 3):</strong> Moving an exact gold doc (<MathFormula tex="y=3" />)
                  from rank 3 up to rank 1 yields <MathFormula tex="|\Delta\text{NDCG}| = 0.394" />—a{' '}
                  <strong>3.16×</strong> larger gradient than promoting a <MathFormula tex="y=2" /> doc from rank 2 to
                  rank 1 (<MathFormula tex="0.125" />), and orders of magnitude larger than fixing rank 50 vs. 51!
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Learning to Rank with Nonsmooth Cost Functions (LambdaRank)',
              authors: 'Burges, C. J., Ragno, R., & Le, Q. V.',
              venue: 'Advances in Neural Information Processing Systems (NeurIPS 19)',
              year: 2006,
            },
            {
              label: 'From RankNet to LambdaRank to LambdaMART: An Overview',
              authors: 'Burges, C. J.',
              venue: 'Microsoft Research Technical Report MSR-TR-2010-82',
              year: 2010,
            },
          ],
        },
        {
          id: 'check-ltr-pointwise-vs-lambdamart',
          title: 'Diagnostic Check: Pointwise MSE vs. LambdaMART |ΔNDCG|',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.2.1',
          fragments: 0,
          takeaway:
            'Pointwise MSE optimizes absolute rating accuracy across tail ranks; LambdaMART optimizes NDCG@K directly by scaling within-query pairwise gradients by |ΔNDCG|.',
          visual: (
            <CheckQuestion
              scenario="An ML engineer trains a Pointwise MSE GBDT ranker on 500-candidate search lists with relevance labels y in {0, 1, 2, 3}. Offline MSE improves by 18%, yet online NDCG@5 actually drops by 2.4% because irrelevant positions 100..500 dominate the loss."
              prompt="Why does switching to LambdaMART directly fix this NDCG@5 regression?"
              options={[
                {
                  id: 'a',
                  label: 'LambdaMART evaluates within-query pairs and scales each pair gradient by |ΔNDCG_ij|, concentrating tree splits on high-gain top-rank swaps',
                  detail: 'Only within-query relative orderings matter, and 1/log2(r+1) discount makes top-5 swaps dominate tail swaps.',
                },
                {
                  id: 'b',
                  label: 'LambdaMART converts relevance labels into binary 0/1 classification and discards gain differences between y=1 and y=3',
                  detail: 'LambdaMART preserves graded gains (2^y - 1) inside |ΔNDCG| rather than flattening labels.',
                },
                {
                  id: 'c',
                  label: 'LambdaMART replaces L0 BM25 and HNSW with a Cross-Encoder running over all 100M documents',
                  detail: 'LambdaMART is an L1 tabular GBDT ranker, not an L0/L2 full-corpus Cross-Encoder.',
                },
                {
                  id: 'd',
                  label: 'LambdaMART forces every query to have identical average predicted score across the entire dataset',
                  detail: 'Within-query pairwise gradients depend on score differences (s_i - s_j), making absolute offsets irrelevant.',
                },
              ]}
              correctId="a"
              explanation="In a 500-document list, 480+ documents sit in the tail (ranks 20..500). Pointwise MSE spends 90% of its tree splits fitting absolute labels on tail documents. LambdaMART eliminates cross-query calibration noise via within-query score differences (s_i - s_j) and weights every pair by |ΔNDCG_ij| so top-K high-gain swaps dominate training."
            />
          ),
          notes: (
            <p>
              Always inspect offline metrics stratified by rank cutoff (<code>NDCG@5</code>, <code>NDCG@10</code>,{' '}
              <code>MRR</code>) rather than pointwise RMSE/MSE when evaluating ranking models.
            </p>
          ),
        },
      ],
    },
    {
      id: 'sota-reranking-and-staff-traps',
      number: '7.2.2',
      title: 'SOTA Reranking (2024–2026) & Staff Production Traps',
      depth: 'sota',
      summary:
        '2024–2026 SOTA distilled Cross-Encoders and listwise Large Language Model (LLM) rerankers (RankGPT / RankZephyr), counterfactual Inverse Propensity Scoring (IPS) debiasing for click position bias, online/offline feature skew, deadline-aware L2 circuit breaking, and interactive POE lab.',
      prerequisites: ['Section 7.2.1 (Multi-Stage Cascades & LambdaMART Formulations)'],
      terms: [
        'Cross-Encoder Distillation',
        'Listwise LLM Reranking (RankGPT / RankZephyr)',
        'Inverse Propensity Scoring (IPS)',
        'Training-Serving Feature Skew',
        'Deadline-Aware Circuit Breaker',
      ],
      slides: [
        {
          id: 'sota-2024-2026-rerankers',
          title: '2024–2026 SOTA: Distilled Cross-Encoders & Listwise LLM Teachers',
          subtitle:
            'State-of-the-Art (SOTA) Open Neural Network Exchange (ONNX) 8-bit Integer (INT8) Cross-Encoders vs. sliding-window Large Language Model (LLM) listwise rerankers',
          tag: 'SOTA · 2024–2026 Reranking',
          fragments: 0,
          takeaway:
            'Modern 2024–2026 pipelines use 7B listwise LLM rerankers (RankGPT / RankZephyr) offline as synthetic silver-label teachers, distilling their ranking power into quantized MiniLM/BGE L2 Cross-Encoders (<35 ms p99) and L1 LambdaMART.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="2024–2026 Reranker Latency (Top-50 Docs) vs. Relative Quality Gain"
                defaultScale="log"
                items={[
                  {
                    label: 'L0: BM25 + HNSW Hybrid (Baseline)',
                    sublabel: 'CPU inverted index + vector graph (NDCG@10 ~0.46)',
                    value: 14,
                    displayValue: '14 ms p99 · Base',
                    tone: 'accent',
                  },
                  {
                    label: 'L1: GBDT LambdaMART (300 trees)',
                    sublabel: 'CPU SIMD QuickScorer (NDCG@10 ~0.55)',
                    value: 16,
                    displayValue: '+16 ms · +0.09 NDCG',
                    tone: 'purple',
                  },
                  {
                    label: 'L2: Distilled INT8 Cross-Encoder (ONNX)',
                    sublabel: '6-layer MiniLM / BGE-v2-m3 on L4 GPU (NDCG@10 ~0.63)',
                    value: 32,
                    displayValue: '+32 ms · +0.17 NDCG',
                    tone: 'ok',
                  },
                  {
                    label: 'Listwise 7B LLM (RankZephyr Sliding Window)',
                    sublabel: 'Offline teacher / Retrieval-Augmented Generation (RAG) only (NDCG@10 ~0.66)',
                    value: 680,
                    displayValue: '+680 ms (Too slow live!)',
                    tone: 'danger',
                  },
                ]}
                footnote="Note: Numbers represent typical single-query L4 GPU / 16-vCPU serving profiles on 50 passages of ~128 tokens."
              />
              <Callout kind="research" title="Why Listwise LLM Rerankers Live Offline as Teachers">
                <strong>RankGPT</strong> (Sun et al., 2023) and <strong>RankZephyr</strong> (Pradeep et al., 2023) pass
                20 passage snippets inside one prompt and ask the LLM to output a permutation{' '}
                <code>[3] &gt; [1] &gt; [7]...</code>, capturing cross-document comparisons that single-pair
                Cross-Encoders miss. Because 7B autoregressive decoding takes 500–1,200 ms, 2024–2026 search teams run
                listwise LLMs offline to generate <strong>distillation pairs</strong> for fast INT8 Cross-Encoders and
                L1 LambdaMART!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how 2024–2026 industry stacks reconcile LLM intelligence with strict <code>&lt;80 ms</code>{' '}
                search SLAs:
              </p>
              <ul>
                <li>
                  <strong>Zero-Shot Cross-Encoder Distillation:</strong> Instead of paying human raters $1/query for
                  millions of labels, sample real queries, run a strong 7B/70B listwise LLM teacher offline to produce
                  pairwise preferences or soft scores, and train a compact 22M–110M parameter Cross-Encoder (exported to{' '}
                  <strong>ONNX Runtime / TensorRT INT8</strong>) for live L2 serving.
                </li>
                <li>
                  <strong>Where Live LLM Rerankers Fit:</strong> Enterprise RAG or multi-second deep-research agents where
                  users already tolerate 1–3 s total generation latency.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Is ChatGPT Good at Search? Investigating Large Language Models as Re-Ranking Agents (RankGPT)',
              authors: 'Sun, W., Yan, L., Ma, X., et al.',
              venue: 'Proceedings of EMNLP',
              year: 2023,
            },
            {
              label: 'RankZephyr: Effective and Robust Zero-Shot Listwise Reranking is Achievable!',
              authors: 'Pradeep, R., Sharifymoghaddam, S., & Lin, J.',
              venue: 'arXiv:2312.02724 (Waterloo)',
              year: 2023,
            },
          ],
        },
        {
          id: 'trap-position-bias-ips-debiasing',
          title: 'Production Trap 1: Position Bias & Counterfactual IPS Debiasing',
          subtitle:
            'Why raw click logs lock stale rank-1 results forever, and how Inverse Propensity Scoring (IPS) recovers true relevance',
          tag: 'Staff App · Counterfactual LTR',
          fragments: 0,
          takeaway:
            'Under the Position-Based Model (PBM), P(click) = P(examine | rank k) * P(relevant). Inverse Propensity Scoring (IPS) reweights clicks by 1 / P(examine | k) with propensity clipping to prevent tail-rank variance blowup.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CodeWalkthrough
                title="Counterfactual IPS Debiasing + LambdaMART Gradient Weighting"
                filename="counterfactual_ips_ltr.py"
                language="python"
                code={IPS_LAMBDAMART_CODE}
                steps={[
                  {
                    title: '1. Position-Based Model (PBM) Examination Curve',
                    lines: [6],
                    explanation:
                      'Eye-tracking and randomized rank-swap experiments show users examine rank 1 ~100% of the time, rank 3 ~49%, and rank 10 only ~11%—regardless of document quality!',
                    tag: 'Position Bias',
                  },
                  {
                    title: '2. Inverse Propensity Weighting + Clipping',
                    lines: [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21],
                    explanation:
                      'Weighting each click by 1 / p_k recovers an unbiased estimator of true relevance! Clipping max(p_k, 0.15) caps max weight at 6.67x to prevent noisy accidental deep-rank clicks from dominating.',
                    tag: 'IPS + Clip',
                  },
                  {
                    title: '3. Propensity-Weighted LambdaMART Gradients',
                    lines: [24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37],
                    explanation:
                      'Multiply |Delta NDCG_ij| by the clipped IPS weight and compute Newton Hessian h_ij so GBDTs learn true user preference rather than memorizing old rank-1 exposure!',
                    tag: 'Unbiased LTR',
                  },
                ]}
              />
              <Callout kind="pitfall" title="The Rich-Get-Richer Feedback Loop">
                Training LambdaMART directly on unadjusted Clickthrough Rate (<code>CTR</code>) creates a self-reinforcing
                monopoly: whatever doc the legacy ranker placed at Rank 1 collects the most clicks, reinforcing its Rank 1
                position even if a better document sits unseen at Rank 7!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                How do you estimate <code>P(E = 1 | k)</code> safely without ruining user experience?
              </p>
              <ul>
                <li>
                  <strong>RandPair / Online Interventions (Joachims et al. 2017):</strong> On a tiny 1% traffic slice,
                  randomly swap Rank 1 with Rank <code>k</code> (or run Top-K list randomization). The ratio of CTR at
                  Rank <code>k</code> vs. Rank 1 for the <em>same query-doc pair</em> directly reveals{' '}
                  <code>p_k / p_1</code>!
                </li>
                <li>
                  <strong>Doubly Robust (DR) Estimators:</strong> Modern production debiasing combines IPS with a
                  regression baseline to lower variance even further when propensities are small.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Unbiased Learning-to-Rank with Biased Feedback (Propensity SVM-Rank)',
              authors: 'Joachims, T., Swaminathan, A., & Schnabel, T.',
              venue: 'Proceedings of the 10th ACM International Conference on WSDM',
              year: 2017,
            },
          ],
        },
        {
          id: 'trap-feature-skew-and-circuit-breaker',
          title: 'Production Trap 2: Feature Skew & L2 Tail-Latency Circuit Breaking',
          subtitle:
            'Prevent silent offline/online feature drift with point-in-time logging, and enforce 80 ms Service-Level Agreement (SLA) via Remote Procedure Call (RPC) deadlines',
          tag: 'Staff App · Reliability & Diagnostics',
          fragments: 0,
          takeaway:
            'Log exact serving-time feature vectors to eliminate training-serving skew, and propagate RPC deadlines so overloaded L2 GPUs trip a circuit breaker and degrade gracefully to calibrated L1 LambdaMART.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SequenceDiagram
                title="80 ms SLA Deadline Propagation & L2 Cross-Encoder Circuit Breaker"
                actors={[
                  { id: 'edge', label: 'Search Gateway', sublabel: '80 ms SLA' },
                  { id: 'l0', label: 'L0 Shards', sublabel: 'BM25 + HNSW' },
                  { id: 'l1', label: 'L1 LambdaMART', sublabel: 'CPU GBDT' },
                  { id: 'l2', label: 'L2 Cross-Encoder', sublabel: 'GPU Pool' },
                ]}
                steps={[
                  {
                    from: 'edge',
                    to: 'l0',
                    label: '1. Scatter(Q, deadline=75ms)',
                    detail: 'After 5 ms Query Understanding, Gateway dispatches L0 scatter/gather with remaining 75 ms RPC deadline.',
                    cost: 't = 5 ms',
                  },
                  {
                    from: 'l0',
                    to: 'l1',
                    label: '2. Return 1,000 candidates',
                    detail: 'L0 finishes in 14 ms; L1 LambdaMART evaluates 300 trees + logs exact online feature snapshot to Kafka.',
                    cost: 't = 19 -> 35 ms',
                  },
                  {
                    from: 'l1',
                    to: 'l2',
                    label: '3. Check L2 Breaker (Normal vs Spike)',
                    detail: 'Normal load: 45 ms budget left -> L2 GPU scores top-20 in 36 ms (total 71 ms). Spike: L2 queue > 110 ms, breaker trips!',
                    cost: 'Spike -> 118 ms',
                    kind: 'fault',
                  },
                  {
                    from: 'l1',
                    to: 'edge',
                    label: '4. Fast Fallback: Serve L1 Top-20',
                    detail: 'Circuit open: skip L2 GPU completely and return L1 LambdaMART calibrated top-20 inside 35 ms—zero timeout errors!',
                    cost: 't = 35 ms (OK!)',
                    kind: 'return',
                  },
                ]}
              />
              <Callout kind="production" title="Staff Observability & CLI Diagnostics Checklist">
                <strong>1. Feature Skew:</strong> Never backfill offline training tables from current mutable database
                snapshots (leaks future clicks/BM25!). Log the exact online <code>L1</code> feature vector at serve time
                and alert if Population Stability Index <code>PSI &gt; 0.1</code> between train and live streams.{' '}
                <strong>2. Tail Latency:</strong> Alert on <code>l2_circuit_open_ratio</code> &amp;{' '}
                <code>l0_shard_hedged_requests</code>; never retry timed-out GPU RPCs synchronously inside an 80 ms SLA!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the 4-step deadline sequence in the diagram above to see how production search cascades stay
                under an <code>80 ms</code> Service-Level Agreement (SLA) even during GPU traffic spikes:
              </p>
              <ul>
                <li>
                  <strong>Point-in-Time Feature Logging (Step 2):</strong> Whenever L1 LambdaMART scores 1,000 candidates,
                  it logs the <em>exact</em> serving-time feature vector to Kafka. Backfilling features later from a
                  nightly database snapshot introduces <strong>Training-Serving Feature Skew</strong> (training on future
                  clicks/BM25 values while live Redis misses return <code>0.0</code>). Monitor Population Stability
                  Index (<code>PSI</code>—a distribution-shift score comparing live vs. training feature histograms) and
                  alert if <code>PSI &gt; 0.1</code>.
                </li>
                <li>
                  <strong>Deadline-Aware Circuit Breaking (Steps 3–4):</strong> Subtracting elapsed time leaves ~45 ms
                  for the L2 Cross-Encoder GPU pool. During a traffic spike (queue &gt; 110 ms), the circuit breaker trips
                  open and returns L1 LambdaMART&apos;s calibrated top-20 in <strong>35 ms</strong>—preserving availability
                  with zero cascading retry storms!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'interactive-lab-query-intent-ltr',
          title: 'Interactive Lab: SymSpell, Prefix Trie Top-K, LambdaMART & Cascade SLA',
          subtitle:
            'Predict–Observe–Explain (POE) across deletes-only spelling lookup, materialized O(|p|) Trie decay, |ΔNDCG| swaps, and L2 GPU circuit breaking',
          tag: 'SOTA · Interactive Lab',
          fragments: 0,
          takeaway:
            'Verify all four Staff IR mechanisms hands-on: SymSpell probes 46 deletes instead of 130k edits, Trie node caches serve O(|p|) with 7-day decay, LambdaMART scales gradients 3.16x by |ΔNDCG|, and L2 circuit breaking saves an 80 ms SLA.',
          visual: <QueryIntentAndLtrLab />,
          notes: (
            <>
              <p>Walk through all 4 presets in order:</p>
              <ol>
                <li>
                  <strong>SymSpell Edits:</strong> Compare 46 deletes-only probes for <code>&quot;kubernets&quot;</code>{' '}
                  against &gt;130,000 Norvig brute-force alphabet edits.
                </li>
                <li>
                  <strong>Prefix Trie Top-K:</strong> Watch <code>O(|p|) = 3</code> hops bypass 14,200 leaves while 21-day
                  decay drops stale <code>&quot;pythonic&quot;</code> from 180 to 22.5.
                </li>
                <li>
                  <strong>LambdaMART |ΔNDCG|:</strong> Verify why swapping <code>(y=3@pos3, y=0@pos1)</code> produces{' '}
                  <code>0.394</code> vs. <code>0.125</code> (3.16&times; stronger gradient).
                </li>
                <li>
                  <strong>L0/L1/L2 SLA Cutoff:</strong> See an L2 GPU spike push total latency to 153 ms, and watch
                  deadline-aware circuit breaking serve L1 LambdaMART in 35 ms.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-sota-debiasing-and-circuit-breaking',
          title: 'Diagnostic Check: Click Debiasing, Feature Skew & L2 SLA Protection',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.2.2',
          fragments: 0,
          takeaway:
            'Combine IPS propensity clipping + serve-time feature logging for unbiased LTR training, and protect p99 search SLAs with deadline-aware L2 circuit breaking to calibrated L1 LambdaMART.',
          visual: (
            <CheckQuestion
              scenario="Your production search cluster logs two failures: (1) retraining LambdaMART on raw unadjusted clickthrough counts locks stale rank-1 documents permanently at the top, and (2) during a 3x flash-sale spike, L2 Cross-Encoder GPU queues jump from 36 ms to 140 ms, causing 80 ms SLA timeouts across the site."
              prompt="Which pair of Staff-level interventions resolves both the stale rank-1 click feedback loop and the 80 ms SLA outage?"
              options={[
                {
                  id: 'a',
                  label: 'Train LambdaMART on raw unclipped clicks and add 3 synchronous RPC retries to the overloaded L2 Cross-Encoder GPUs',
                  detail: 'Raw clicks worsen position bias, and synchronous RPC retries amplify GPU queue meltdown.',
                },
                {
                  id: 'b',
                  label: 'Replace L0 BM25 + HNSW with a live 7B RankGPT LLM call on all documents and drop L1 LambdaMART completely',
                  detail: '7B LLM decoding takes 500+ ms per batch and cannot scale to full-corpus retrieval.',
                },
                {
                  id: 'c',
                  label: 'Train LambdaMART with clipped Inverse Propensity Scoring (IPS) weights on serving-logged features, and trip a deadline-aware L2 circuit breaker to serve L1 top-20 results within 35 ms',
                  detail: 'Clipped IPS removes PBM position bias safely, and L2 circuit breaking preserves availability inside the 80 ms SLA.',
                },
                {
                  id: 'd',
                  label: 'Backfill training features from a mutable nightly SQL snapshot and disable L0 scatter/gather timeouts',
                  detail: 'Mutable batch backfills introduce training-serving feature skew, and removing timeouts hangs requests indefinitely.',
                },
              ]}
              correctId="c"
              explanation="Raw clicks reflect examination propensity P(E=1|k) as much as true relevance; clipped IPS (1 / max(p_k, tau)) debiasing over serve-time logged features corrects position bias without tail-rank variance blowup or feature skew. Under GPU load spikes, propagating RPC deadlines and tripping the L2 Cross-Encoder circuit breaker lets the gateway serve calibrated L1 LambdaMART results in ~35 ms instead of timing out past 80 ms."
            />
          ),
          notes: (
            <p>
              With Chapter 7 complete, you master Query Understanding, SymSpell &amp; Trie/FST Autocomplete, Multi-Stage
              Retrieval Funnels (L0 &rarr; L1 &rarr; L2), LambdaMART |ΔNDCG| optimization, 2024–2026 Cross-Encoder
              distillation, counterfactual IPS debiasing, and SLA-safe circuit breaking—setting the stage for Chapter
              8&apos;s Hybrid Dense Vector, HNSW, RRF, and ColBERT Late-Interaction architectures!
            </p>
          ),
        },
      ],
    },
  ],
};
