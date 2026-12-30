import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  Derivation,
  Fragment,
  MathFormula,
  MetricChart,
  StateTrace,
} from '@/primitives';
import { QueryLikelihoodFeedbackLab } from './labs/QueryLikelihoodFeedbackLab';

function RocchioVsRm3Svg() {
  return (
    <svg
      viewBox="0 0 840 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Geometric Rocchio centroid shift versus probabilistic RM1 and RM3 relevance model query distribution interpolation"
    >
      <rect x="10" y="10" width="820" height="208" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />

      {/* Left: Rocchio VSM */}
      <rect x="24" y="24" width="388" height="180" rx="8" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="40" y="46" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        1. Rocchio Vector Space Feedback (Centroid Shift)
      </text>
      <circle cx="110" cy="145" r="5" fill="var(--text-muted)" />
      <text x="78" y="164" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        q₀ (initial)
      </text>

      {/* Relevant cluster */}
      <circle cx="290" cy="86" r="34" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.3" strokeDasharray="4 3" />
      <circle cx="282" cy="78" r="4" fill="var(--ok)" />
      <circle cx="302" cy="92" r="4" fill="var(--ok)" />
      <text x="290" y="132" textAnchor="middle" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--ok)" fontWeight="700">
        D_r (relevant)
      </text>

      {/* Non-relevant cluster */}
      <circle cx="268" cy="164" r="4" fill="var(--danger)" />
      <text x="280" y="168" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--danger)">
        D_nr (push away -γ)
      </text>

      {/* Shift arrow */}
      <line x1="116" y1="142" x2="226" y2="96" stroke="var(--accent)" strokeWidth="2.2" />
      <circle cx="230" cy="94" r="5" fill="var(--accent)" />
      <text x="160" y="102" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--accent)" fontWeight="700">
        q_m = α·q₀ + β·μ_r − γ·μ_nr
      </text>

      {/* Right: RM1 / RM3 */}
      <rect x="428" y="24" width="388" height="180" rx="8" fill="var(--bg-subtle)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="444" y="46" fontSize="10.2" fontWeight="700" fill="var(--purple)">
        2. Relevance Model (RM1 / RM3) in Probability Simplex
      </text>
      <rect x="444" y="64" width="168" height="62" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="454" y="84" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)" fontWeight="700">
        Top-K Passages F
      </text>
      <text x="454" y="102" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Weight each D by P(Q|D)
      </text>
      <text x="454" y="118" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Sum P(w|D)·P(D|Q) -&gt; RM1
      </text>

      <rect x="630" y="64" width="170" height="62" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="640" y="84" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--ok)" fontWeight="700">
        RM3 Interpolation
      </text>
      <text x="640" y="102" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        (1−λ)·P_MLE(w|Q₀)
      </text>
      <text x="640" y="118" fontSize="8" fontFamily="var(--font-mono)" fill="var(--ok)" fontWeight="700">
        + λ·P_RM1(w)
      </text>

      <text x="444" y="154" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Plug θ_Q = P_RM3 into KL-Divergence (Section 4.1.2):
      </text>
      <text x="444" y="174" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--purple)" fontWeight="700">
        Re-rank with top-50 expanded terms in Pass 2!
      </text>
    </svg>
  );
}

export const relevanceFeedbackDriftAndOpsTopic: Topic = {
  id: 'relevance-feedback-drift-and-ops',
  number: '4.2',
  title: 'Relevance Feedback (Rocchio, RM1/RM3), Query Drift & Corpus Sizing',
  summary:
    'Prove why Rocchio maximizes relevant–non-relevant separation in VSM, derive Lavrenko & Croft’s RM1/RM3 probabilistic relevance models, analyze short- vs. verbose-query smoothing cliffs and PRF query drift, and apply Zipf/Heaps sizing to Lucene LMDirichletSimilarity and 2024–2026 sparse+dense hybrids.',
  status: 'ready',
  sections: [
    {
      id: 'rocchio-and-rm1-rm3-feedback',
      number: '4.2.1',
      title: 'Explicit, Implicit & Pseudo-Relevance Feedback: Rocchio vs. RM1 / RM3',
      depth: 'mechanism',
      summary:
        'Contrast geometric Rocchio centroid shifts with probabilistic RM1/RM3 query-model estimation inside the KL-Divergence retrieval framework.',
      prerequisites: ['Section 4.1.2 (KL-Divergence & Smoothed Language Models)'],
      terms: [
        'Rocchio Algorithm',
        'Pseudo-Relevance Feedback (PRF)',
        'Relevance Model (RM1 / RM3)',
      ],
      slides: [
        {
          id: 'feedback-taxonomy-and-rocchio',
          title: 'Relevance Feedback Taxonomy & The Rocchio Optimality Proof',
          subtitle:
            'How search engines refine under-specified queries using explicit clicks, implicit dwell signals, or blind top-k pseudo-feedback',
          tag: 'Mechanism · Feedback Loops',
          fragments: 2,
          takeaway:
            'Rocchio shifts the query vector toward the relevant document centroid and away from non-relevant centroids—provably maximizing mean margin between D_r and D_nr.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <RocchioVsRm3Svg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Three Feedback Sources</div>
                    <div className="kv-list" style={{ fontSize: '0.79rem', gap: '0.3rem' }}>
                      <div>
                        <strong>Explicit:</strong> User thumbs-up / judged relevance sets (<MathFormula tex="D_r, D_{nr}" />).
                      </div>
                      <div>
                        <strong>Implicit:</strong> Clicks, long dwell time, zero reformulation (biased by rank position!).
                      </div>
                      <div>
                        <strong>Blind Pseudo-Feedback (PRF):</strong> Assume top-<MathFormula tex="k" /> Pass-1 hits
                        (<MathFormula tex="k \in [5, 20]" />) are relevant without user input.
                      </div>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Rocchio Optimality Theorem (1971)
                    </div>
                    <MathFormula
                      tex="\vec{q}_m = \alpha\vec{q}_0 + \frac{\beta}{|D_r|}\sum_{\vec{d}\in D_r}\vec{d} - \frac{\gamma}{|D_{nr}|}\sum_{\vec{d}\in D_{nr}}\vec{d}"
                      display
                    />
                    <p style={{ margin: '0.3rem 0 0', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Proof sketch: Maximizing <MathFormula tex="\text{sim}(\vec{q}, \vec{\mu}_r) - \text{sim}(\vec{q}, \vec{\mu}_{nr})" />{' '}
                      for unit-normalized vectors yields <MathFormula tex="\vec{q}^* \propto \vec{\mu}_r - \vec{\mu}_{nr}" />.
                      Typical tuning: <MathFormula tex="\alpha=1,\;\beta=0.75,\;\gamma=0.15" /> (positive evidence beats
                      negative feedback!).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              In practice, negative feedback (<MathFormula tex="\gamma > 0" />) is risky because non-relevant documents
              are heterogeneous—subtracting one off-topic cluster can push the query toward an even worse region. That
              is why Ide dec-hi and production PRF focus almost exclusively on positive top-k feedback (<MathFormula tex="\gamma = 0" />).
            </p>
          ),
          terms: ['Rocchio Algorithm', 'Pseudo-Relevance Feedback (PRF)'],
        },
        {
          id: 'rm1-and-rm3-derivation',
          title: 'Probabilistic Relevance Models: RM1 & RM3 (Lavrenko & Croft, 2001)',
          subtitle:
            'Estimate the unknown latent relevance distribution P(w | R) as a query-likelihood-weighted mixture over top-k documents',
          tag: 'Foundations · RM1 / RM3',
          fragments: 1,
          takeaway:
            'RM1 estimates P(w|R) via co-occurrence with the full query across top-k feedback docs, while RM3 interpolates back with P_MLE(w|Q₀) to prevent topic drift.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Deriving RM1 & RM3 Inside KL-Divergence Retrieval"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Assume Query Q and Words w Are Sampled Independently From Relevance Model R',
                    tex: String.raw`P(w \mid R) \approx \frac{P(w, Q)}{P(Q)} \propto \sum_{D \in \mathcal{F}} P(D)\, P(w \mid \theta_D) \prod_{q \in Q} P(q \mid \theta_D)`,
                    note: 'Rather than averaging unweighted vectors like Rocchio, RM1 weights each feedback doc D ∈ F by its joint Query Likelihood P(Q | θ_D)!',
                  },
                  {
                    label: 'Normalize Over Top-K Feedback Pool F & Truncate to Top-M Expansion Terms',
                    tex: String.raw`P_{\mathrm{RM1}}(w) = \sum_{D \in \mathcal{F}} P(w \mid \theta_D) \, \frac{P(Q \mid \theta_D)}{\sum_{D' \in \mathcal{F}} P(Q \mid \theta_{D'})}`,
                    note: 'Compute in log-space with log-sum-exp softmax to avoid underflow; keep only top 20–50 expansion terms and re-normalize.',
                  },
                  {
                    label: 'RM3 Linear Interpolation With Original Query Anchor (Abdul-Jaleel et al., 2004)',
                    tex: String.raw`P_{\mathrm{RM3}}(w) = (1 - \lambda_{\mathrm{fb}})\, P_{\mathrm{MLE}}(w \mid Q_0) + \lambda_{\mathrm{fb}}\, P_{\mathrm{RM1}}(w)`,
                    note: 'Crucial production safeguard: setting λ_fb ∈ [0.3, 0.5] locks original query terms at high mass so co-occurring noise cannot hijack Pass 2.',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <Callout kind="production" title="RM3 + BM25 Hybrid (Anserini / Lucene Standard)">
                  Even though RM3 was derived for KL-Divergence Language Models, Apache Lucene / Anserini famously pair{' '}
                  <strong>Pass-1 BM25 → RM3 term expansion → Pass-2 BM25</strong>, winning TREC Robust04 and MS MARCO
                  sparse baselines because weighted expansion terms boost recall on missing synonyms!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Note the key difference from Rocchio: Rocchio treats all docs in <MathFormula tex="D_r" /> equally (flat{' '}
              <MathFormula tex="1/|D_r|" />), whereas <code>RM1</code> exponentially weights each document by its
              posterior probability <MathFormula tex="P(D \mid Q)" />.
            </p>
          ),
          references: [
            {
              label: 'Relevance-Based Language Models',
              authors: 'Lavrenko, V. & Croft, W. B.',
              venue: 'Proceedings of the 24th ACM SIGIR, pp. 120–127',
              year: 2001,
            },
            {
              label: 'UMass at TREC 2004: Novelty and HARD',
              authors: 'Abdul-Jaleel, N., Allan, J., Croft, W. B., et al.',
              venue: 'TREC 2004 Proceedings (introduced RM3)',
              year: 2004,
            },
          ],
          terms: ['Relevance Model (RM1 / RM3)'],
        },
        {
          id: 'check-rocchio-vs-rm3',
          title: 'Diagnostic Check: Rocchio vs. RM1 / RM3',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.2.1',
          fragments: 0,
          takeaway:
            'RM1 weights feedback documents by posterior query likelihood P(D|Q), and RM3 interpolates back with original query MLE to preserve original intent.',
          visual: (
            <CheckQuestion
              scenario="You implement blind PRF with top-10 Pass-1 hits using RM1 versus Rocchio. One doc D1 in the top-10 has 10x higher Query Likelihood P(Q|D1) than D10, and your initial query Q0='distributed lock' gets diluted by generic 'mutex' and 'linux' terms."
              prompt="How does RM1 weight D1 relative to D10 compared to Rocchio, and what change converts RM1 into drift-resistant RM3?"
              options={[
                {
                  id: 'a',
                  label: 'Rocchio weights D1 10x higher via cosine; subtracting D_nr turns RM1 into RM3',
                  detail: 'Rocchio averages unweighted 1/|D_r| vectors, and RM3 does not use negative centroid subtraction.',
                },
                {
                  id: 'b',
                  label: 'RM1 assigns uniform 1/10 weight to all top-10 docs; setting μ=0 turns RM1 into RM3',
                  detail: 'RM1 weights docs by normalized P(Q|D), and μ=0 causes zero-frequency MLE crashes.',
                },
                {
                  id: 'c',
                  label: 'RM1 ignores collection priors P(t|C); replacing KL-Divergence with TF-IDF produces RM3',
                  detail: 'RM1 uses smoothed document LMs and plugs directly into KL-Divergence cross-entropy.',
                },
                {
                  id: 'd',
                  label: 'RM1 weights D1 proportionally to posterior P(D|Q) ∝ P(Q|D); interpolating (1−λ)·P_MLE(w|Q₀) + λ·P_RM1(w) yields RM3',
                  detail: 'Posterior weighting elevates strong matches, and original query interpolation prevents drift.',
                },
              ]}
              correctId="d"
              explanation="Unlike unweighted averaging in Rocchio (1/|D_r|), RM1 computes a posterior-weighted mixture where each document D contributes in proportion to P(Q|θ_D). Interpolating RM1 back with the original query MLE P_MLE(w|Q_0) gives RM3, preserving core terms ('distributed', 'lock') against expansion drift."
            />
          ),
          notes: (
            <p>
              Next, Section 4.2.2 inspects the two deadliest operational failure modes of statistical LMs and feedback:
              short-vs-verbose smoothing cliffs and blind PRF query drift.
            </p>
          ),
        },
      ],
    },
    {
      id: 'smoothing-cliffs-and-prf-drift',
      number: '4.2.2',
      title: 'Short vs. Verbose Query Cliffs & Blind PRF Query Drift',
      depth: 'internals',
      summary:
        'Diagnose why short keyword queries vs. verbose natural-language queries invert optimal Jelinek–Mercer λ, and trace polysemous query drift under blind pseudo-relevance feedback.',
      prerequisites: ['Section 4.1.2 (JM vs. Dirichlet)', 'Section 4.2.1 (RM1 / RM3)'],
      terms: ['Query Verbosity Cliff', 'Query Drift'],
      slides: [
        {
          id: 'short-vs-verbose-query-cliff',
          title: 'The Query Verbosity Cliff: Why Short & Long Queries Disagree on λ vs. μ',
          subtitle:
            'Zhai & Lafferty’s famous sensitivity inversion: keyword queries demand minimal smoothing while verbose queries collapse without heavy background smoothing',
          tag: 'Internals · Smoothing Cliffs',
          fragments: 2,
          takeaway:
            'Short queries (2–3 keywords) need strong IDF / low λ ≈ 0.1 or moderate Dirichlet μ; verbose queries (10+ words) carry non-content words and need high λ ≈ 0.7 to prevent filler words from dominating.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="TREC Retrieval Quality (MAP) Sensitivity: Short Title Queries vs. Verbose Queries"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  {
                    label: 'Short Query + JM λ=0.1',
                    sublabel: 'Sharp IDF discrimination on 2–3 keywords',
                    value: 86,
                    displayValue: 'MAP 0.258 (Optimal JM)',
                    tone: 'ok',
                  },
                  {
                    label: 'Short Query + JM λ=0.8',
                    sublabel: 'Over-smoothed: misses TF concentration',
                    value: 66,
                    displayValue: 'MAP 0.198 (-23% drop)',
                    tone: 'warn',
                  },
                  {
                    label: 'Verbose Query + JM λ=0.1',
                    sublabel: 'Filler words ("find documents about...") blow up score!',
                    value: 48,
                    displayValue: 'MAP 0.145 (CLIFF!)',
                    tone: 'danger',
                  },
                  {
                    label: 'Verbose Query + JM λ=0.7',
                    sublabel: 'Heavy smoothing suppresses filler terms automatically',
                    value: 84,
                    displayValue: 'MAP 0.252 (Recovered)',
                    tone: 'ok',
                  },
                  {
                    label: 'Both Regimes + Dirichlet μ=2000',
                    sublabel: 'Stable across short & verbose queries without re-tuning λ',
                    value: 85,
                    displayValue: 'MAP 0.255 (Robust)',
                    tone: 'accent',
                  },
                ]}
                footnote="Zhai & Lafferty (2004): Jelinek-Mercer λ behaves oppositely on short vs. verbose queries, while Dirichlet μ stays remarkably stable."
              />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Why Verbose Queries Break at Low λ</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Recall <MathFormula tex="\log(1 + \frac{1-\lambda}{\lambda}\frac{tf}{|D|P(t|C)})" />. When{' '}
                      <MathFormula tex="\lambda" /> is tiny (<MathFormula tex="0.1" />), matching even one generic word in a
                      15-word natural-language question yields a huge additive bonus relative to missing a rare word—so
                      filler matches swamp core entities. Raising <MathFormula tex="\lambda \to 0.7" /> flattens the
                      bonus of common terms!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      Why Dirichlet μ Wins in Mixed Traffic
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Because real search logs mix 2-word queries and 15-word RAG questions, fixed JM{' '}
                      <MathFormula tex="\lambda" /> hits a cliff on one side. Dirichlet (<MathFormula tex="\mu \approx 1500\text{–}2500" />)
                      or Two-Stage smoothing adapts gracefully across both regimes.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <p>
              This dual-role explanation of smoothing—estimation role vs. query-noise role—was Zhai &amp; Lafferty&apos;s
              central insight when introducing Two-Stage Language Models.
            </p>
          ),
          terms: ['Query Verbosity Cliff'],
        },
        {
          id: 'blind-prf-query-drift-trace',
          title: 'Blind PRF Query Drift: Tracing Topic Hijack Step by Step',
          subtitle:
            'When Pass-1 top-k hits contain off-topic or polysemous documents, blind RM1 amplifies spurious vocabulary into Pass 2',
          tag: 'Internals · Query Drift',
          fragments: 1,
          takeaway:
            'Blind PRF fails catastrophically when Pass-1 precision@k is low (<30%), magnifying off-topic co-occurrences; guard with RM3 anchoring (α ≥ 0.5) and Pass-1 score-gap gating.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <StateTrace
                title="State Trace: Blind PRF on Polysemous Query Q₀ = 'apple kernel panic' (Low Pass-1 Precision)"
                columns={['Query Term / Metric', 'Distribution State', 'Transition']}
                steps={[
                  {
                    label: 'Pass 1: Initial Query Q₀',
                    status: 'normal',
                    summary: 'User searches "apple kernel panic" (macOS crash), but corpus has many food/agriculture docs.',
                    state: {
                      'θ_Q weights': 'apple: 0.33, kernel: 0.33, panic: 0.33',
                      'Top-5 Pass-1 Precision': '2 / 5 macOS docs; 3 / 5 corn/apple crop panic news',
                      'Feedback Mode': 'Uninitialized',
                    },
                  },
                  {
                    label: 'Pure RM1 Expansion (Drift!)',
                    status: 'fault',
                    summary: 'Top-5 unweighted/noisy mixture promotes crop-market words ("harvest", "corn", "orchard") above "kernel"!',
                    state: {
                      'θ_Q weights': 'apple: 0.14, harvest: 0.16, orchard: 0.13, kernel: 0.05',
                      'Top-5 Pass-1 Precision': 'Collapses to 0 / 5 macOS docs in Pass 2!',
                      'Feedback Mode': 'RM1 (λ_fb = 1.0, NO anchor)',
                    },
                  },
                  {
                    label: 'RM3 Anchor + Entropy Gate (Fixed)',
                    status: 'ok',
                    summary: 'RM3 (1 - λ_fb = 0.65) keeps original terms dominant; capping expansion at top-15 high-IDF words recovers macOS docs.',
                    state: {
                      'θ_Q weights': 'apple: 0.27, kernel: 0.24, panic: 0.24, macos: 0.08',
                      'Top-5 Pass-1 Precision': '4 / 5 macOS crash docs (+100% Pass-2 gain)',
                      'Feedback Mode': 'RM3 (λ_fb = 0.35, IDF-filtered)',
                    },
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <Callout kind="pitfall" title="Latency + Drift Double Whammy in Production">
                  Blind PRF doubles inverted-index work (Pass-1 top-k fetch + Pass-2 30-term WAND/MaxScore traversal,
                  blowing <code>p99</code> by 3x–5x!). Production systems gate PRF behind: (1) <strong>low-recall triggers</strong>{' '}
                  (e.g., Pass-1 returned &lt; 10 hits), (2) <strong>RM3 anchor weight ≥ 0.6</strong>, and (3) offline
                  query-expansion caches for head/torso queries.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              In Chapter 7, you will see how modern search combines classic RM3 with LLM HyDE/query rewriting and dense
              retrieval—never running blind 50-term PRF on every latency-sensitive millisecond query!
            </p>
          ),
          terms: ['Query Drift'],
        },
      ],
    },
    {
      id: 'sota-corpus-priors-and-staff-sizing',
      number: '4.2.3',
      title: '2024–2026 SOTA, Zipf/Heaps Production Sizing & Interactive Lab',
      depth: 'sota',
      summary:
        'Connect generative retrieval constrained decoding and statistical corpus-prior hybrids (2024–2026 SOTA) with Staff/Principal Zipf/Heaps cluster sizing, Lucene LMDirichletSimilarity tuning, and the interactive POE lab.',
      prerequisites: ['Sections 4.1.1–4.2.2'],
      terms: ['Constrained Generative Retrieval', 'Corpus-Prior Hybrid', 'LMDirichletSimilarity'],
      slides: [
        {
          id: 'sota-2024-2026-generative-corpus-priors',
          title: '2024–2026 SOTA: Generative Retrieval & Statistical Corpus-Prior Hybrids',
          subtitle:
            'Why purely parametric neural indexes still rely on Trie/FM-index constraints and Zipf/Dirichlet statistical priors on OOD domains',
          tag: 'SOTA · 2024–2026',
          fragments: 2,
          takeaway:
            'Modern generative retrievers constrain autoregressive decoding via FM-indexes/Tries over valid corpus identifiers, while enterprise hybrids pair BM25/Dirichlet priors with dense encoders for zero-shot BEIR generalization.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      1. Constrained Generative Retrieval (DSI / SEAL / RIPOR)
                    </div>
                    <p style={{ margin: '0 0 0.45rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Autoregressive models generate document identifiers directly from query <MathFormula tex="Q" />{' '}
                      via <MathFormula tex="\prod_i P(y_i \mid y_{<i}, Q)" />—essentially neural Query Likelihood in
                      reverse!
                    </p>
                    <div className="kv-list" style={{ fontSize: '0.78rem', gap: '0.3rem' }}>
                      <div>
                        <strong>FM-Index / Prefix Trie Masking:</strong> Constrain beam search so the decoder can only
                        emit existing corpus n-grams (<code>SEAL</code>) or residual-quantized DocIDs (<code>RIPOR</code>).
                      </div>
                      <div>
                        <strong>Freshness Gap:</strong> Updating millions of live docs daily remains costly in model
                        weights, keeping inverted + ANN hybrids dominant in production.
                      </div>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Enterprise Statistical + Dense Hybrids (BEIR OOD)
                    </div>
                    <p style={{ margin: '0 0 0.45rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      On zero-shot benchmarks (<code>BEIR</code>: BioASQ, Touché, SciFact), pure dense encoders often
                      underperform exact statistical priors on rare Zipf tail terminology (part numbers, gene IDs).
                    </p>
                    <div className="kv-list" style={{ fontSize: '0.78rem', gap: '0.3rem' }}>
                      <div>
                        <strong>Corpus-Prior Anchoring:</strong> Combining Dirichlet-smoothed sparse lexical priors (or{' '}
                        <code>SPLADE++</code>) with dense vectors preserves exact tail recall without re-training!
                      </div>
                      <div>
                        <strong>Dynamic Corpus Adaptation:</strong> Statistical collection priors{' '}
                        <MathFormula tex="P(t \mid C)" /> re-calibrate automatically as new enterprise jargon enters.
                      </div>
                    </div>
                  </div>
                </Fragment>
              </div>
              <Callout kind="research" title="Verified 2023–2025 Trajectory">
                Works such as <code>SEAL</code> (Bevilacqua et al., NeurIPS 2022) and <code>RIPOR</code> (Zeng et al.,
                SIGIR 2024) demonstrated that relevance-based prefix-constrained decoding scales generative retrieval to
                MS MARCO passages, yet production enterprise stacks still pair statistical collection priors with dense
                indexes (Chapter 8–9) for instant dynamic updates and zero-hallucination tail ID matching.
              </Callout>
            </div>
          ),
          notes: (
            <p>
              Notice how the fundamental idea of generative retrieval—modeling <MathFormula tex="P(D \mid Q)" /> directly
              via token probabilities—echoes Ponte &amp; Croft&apos;s 1998 language-modeling paradigm, now combined with
              transformer representations and strict corpus constraints!
            </p>
          ),
          references: [
            {
              label: 'Autoregressive Search Engines: Generating Substrings as Document Identifiers (SEAL)',
              authors: 'Bevilacqua, M., Ottaviano, G., Lewis, P., et al.',
              venue: 'NeurIPS 2022',
              year: 2022,
            },
            {
              label: 'Scalable and Effective Generative Information Retrieval (RIPOR)',
              authors: 'Zeng, H., Luo, C., Jin, B., et al.',
              venue: 'Proceedings of the 47th ACM SIGIR',
              year: 2024,
            },
          ],
          terms: ['Constrained Generative Retrieval', 'Corpus-Prior Hybrid'],
        },
        {
          id: 'staff-sizing-zipf-and-lucene-mu',
          title: 'Staff Production Sizing: Zipf Skew Budgets & Tuning Lucene/Indri μ',
          subtitle:
            'Use Heaps’ Law to size FST dictionaries, Zipf’s Law to pin hot posting blocks, and field avgdl to calibrate LMDirichletSimilarity',
          tag: 'Production · Staff Ops',
          fragments: 2,
          takeaway:
            'Size FST/term-dictionary RAM from Heaps M = k·T^b, budget OS mmap page cache for the top-1,000 Zipf head lists (>40% of postings), and tune Lucene LMDirichletSimilarity(mu) proportionally to field length.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Back-of-the-Envelope Cluster Sizing</div>
                    <div className="kv-list" style={{ fontSize: '0.79rem', gap: '0.35rem' }}>
                      <div>
                        <strong>Given:</strong> <MathFormula tex="N = 2\times 10^7" /> docs, avg 500 tokens →{' '}
                        <MathFormula tex="T = 10^{10}" /> tokens (<MathFormula tex="k=35, b=0.49" />).
                      </div>
                      <div>
                        <strong>Heaps Vocab:</strong> <MathFormula tex="M \approx 35 \cdot (10^{10})^{0.49} \approx 2.78\text{M}" />{' '}
                        unique terms (~80–120 MB Lucene <code>.tim</code>/<code>.tip</code> FST).
                      </div>
                      <div>
                        <strong>Zipf Posting Skew:</strong> Top 1,000 terms hold ~42% of all 10B posting entries (~12 GB
                        compressed <code>PFOR-DELTA</code>) — pin these in OS <code>mmap</code> Page Cache!
                      </div>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Tuning Lucene <code>LMDirichletSimilarity(mu)</code>
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.79rem', gap: '0.35rem' }}>
                      <div>
                        <strong>Short Fields (Titles, SKUs, Product Names):</strong>{' '}
                        <code>mu = 200–500</code>. Small <MathFormula tex="\mu" /> avoids drowning short 6-word titles in
                        background smoothing.
                      </div>
                      <div>
                        <strong>Standard Web / Docs (Default Lucene / Indri):</strong>{' '}
                        <code>mu = 2000–2500</code> (Indri default <MathFormula tex="\mu=2500" />, Lucene default{' '}
                        <code>2000</code>).
                      </div>
                      <div>
                        <strong>Diagnostic Red Flag:</strong> If long boilerplate pages flood rank 1–5 on 2-word queries,
                        lower <MathFormula tex="\mu" /> or inspect stopword/background collection stats{' '}
                        <MathFormula tex="P(t \mid C)" />!
                      </div>
                    </div>
                  </div>
                </Fragment>
              </div>
              <Callout kind="production" title="Elasticsearch / OpenSearch Similarity Configuration">
                In Elasticsearch/OpenSearch, switch an index field from default BM25 to Dirichlet Language Model via{' '}
                <code>&quot;similarity&quot;: &#123;&quot;type&quot;: &quot;LMDirichlet&quot;, &quot;mu&quot;: 2000&#125;</code>.
                Remember that distributed shard skew (Chapter 5) distorts <MathFormula tex="P(t \mid C)" /> too—enable{' '}
                <code>dfs_query_then_fetch</code> whenever custom routing creates non-uniform shards!
              </Callout>
            </div>
          ),
          notes: (
            <p>
              Zipf skew also impacts merge I/O and cache eviction: one unindexed regex or wildcard query scanning 50,000
              long-tail FST terms evicts the hot head skip-blocks from OS Page Cache—causing a sudden <code>p99</code>{' '}
              latency spike across unrelated queries.
            </p>
          ),
          terms: ['LMDirichletSimilarity'],
        },
        {
          id: 'interactive-lab-ql-feedback',
          title: 'Interactive Lab: Zipf/Heaps, Dirichlet μ vs. JM λ & RM3 Feedback',
          subtitle:
            'Predict–Observe–Explain (POE) across zero-frequency MLE collapse, short/long doc length normalization, RM1 query drift, and Heaps/Zipf production sizing',
          tag: 'SOTA · Interactive Lab',
          fragments: 0,
          takeaway:
            'Verify all four Chapter 4 invariants interactively: smoothing eliminates MLE zero-collapse, Dirichlet adapts shrinkage by |D|, RM3 anchors against blind PRF drift, and Heaps/Zipf laws size FST RAM and Lucene μ.',
          visual: <QueryLikelihoodFeedbackLab />,
          notes: (
            <>
              <p>Step through all 4 presets in the lab:</p>
              <ol>
                <li>
                  <strong>Zipf &amp; Zero-Freq MLE:</strong> Watch unsmoothed MLE kill a relevant partial-match doc at{' '}
                  <code>0.0000</code> and Dirichlet smoothing rescue it cleanly.
                </li>
                <li>
                  <strong>Dirichlet μ vs. JM λ:</strong> Compare length-normalization gaps between a 100-word and
                  1,000-word document with identical raw term frequencies.
                </li>
                <li>
                  <strong>RM1 vs. RM3 Drift:</strong> See blind RM1 let &quot;orchard&quot; rival &quot;apple&quot;, then
                  observe RM3 interpolation anchor the original query intent.
                </li>
                <li>
                  <strong>Zipf Skew &amp; Lucene μ:</strong> Compute Heaps vocabulary size (<MathFormula tex="M \approx 2.78\text{M}" />)
                  for <MathFormula tex="10^{10}" /> tokens and pick field-appropriate Dirichlet <MathFormula tex="\mu" />.
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'check-chapter4-ql-prf-sota',
          title: 'Diagnostic Check: Query Verbosity Cliffs, RM3 & Lucene μ Tuning',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.2.3',
          fragments: 0,
          takeaway:
            'Verbose queries break under low JM λ, blind RM1 drifts on noisy top-k hits, and short title fields require smaller Dirichlet μ than 2000.',
          visual: (
            <CheckQuestion
              scenario="An engineering search service switches to Jelinek–Mercer Query Likelihood (λ = 0.1) with blind Pass-1 RM1 pseudo-relevance feedback (top-10 docs, no original query anchor). Soon after, long 14-word troubleshooting questions degrade severely in NDCG@10, and product-title searches (avg 6 words) lose sensitivity to repeated keywords."
              prompt="Which dual diagnosis and fix resolves both regressions?"
              options={[
                {
                  id: 'a',
                  label: 'Lower JM λ to 0.01 for long queries and raise Dirichlet μ to 10,000 for 6-word titles',
                  detail: 'λ=0.01 worsens verbose filler amplification, and μ=10,000 swamps 6-word titles in background priors.',
                },
                {
                  id: 'b',
                  label: 'Switch to Dirichlet / Two-Stage smoothing (μ≈200–500 on short titles; higher λ≈0.6–0.7 for verbose queries) and replace RM1 with anchored RM3',
                  detail: 'Matches smoothing mass to query verbosity + field length while RM3 curbs blind PRF drift.',
                },
                {
                  id: 'c',
                  label: 'Disable smoothing completely (MLE) on verbose queries and expand RM1 to top-200 feedback docs',
                  detail: 'Unsmoothed MLE collapses 14-word queries to zero hits, and top-200 feedback worsens drift.',
                },
                {
                  id: 'd',
                  label: 'Replace FST term dictionaries with Heaps-bounded stopword lists and set Rocchio γ = 5.0',
                  detail: 'Aggressive γ=5.0 destabilizes centroids and Heaps does not bound vocab.',
                },
              ]}
              correctId="b"
              explanation="Short queries behave like keyword filters (small μ=200–500 on short title fields preserves tf sensitivity), whereas verbose 14-word queries carry non-content words that explode at λ=0.1 and require stronger background smoothing (λ≈0.6–0.7 or Two-Stage smoothing). Replacing unanchored RM1 with RM3 (α≥0.5) prevents off-topic Pass-1 noise from hijacking Pass 2."
            />
          ),
          notes: (
            <p>
              With Chapter 4 complete, you understand corpus statistics (Zipf &amp; Heaps), statistical Language Models
              for IR (Query Likelihood, KL-Divergence, Jelinek–Mercer, Bayesian Dirichlet, Two-Stage), and Relevance
              Feedback (Rocchio &amp; RM1/RM3)—ready to scale index construction past node RAM in Chapter 5!
            </p>
          ),
        },
      ],
    },
  ],
};
