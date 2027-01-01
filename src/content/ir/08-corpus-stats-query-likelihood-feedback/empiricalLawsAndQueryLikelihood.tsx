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

function ZipfHeapsVisualSvg() {
  return (
    <svg
      viewBox="0 0 840 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Zipf power-law rank-frequency curve on log-log axes alongside Heaps sublinear vocabulary growth curve"
    >
      <rect x="10" y="10" width="820" height="216" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />

      {/* Left: Zipf's Law */}
      <rect x="24" y="24" width="388" height="188" rx="8" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="40" y="46" fontSize="10.4" fontWeight="700" fill="var(--accent)">
        1. Zipf&apos;s Law: cf_r ∝ r⁻ᵅ (Log–Log Power Law)
      </text>
      {/* Axes */}
      <line x1="60" y1="64" x2="60" y2="174" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="60" y1="174" x2="386" y2="174" stroke="var(--border-strong)" strokeWidth="1.5" />
      {/* Power law line (straight on log-log) */}
      <line x1="72" y1="76" x2="372" y2="164" stroke="var(--accent)" strokeWidth="2.5" />
      <circle cx="72" cy="76" r="4" fill="var(--accent)" />
      <circle cx="145" cy="97" r="4" fill="var(--accent)" />
      <circle cx="240" cy="125" r="4" fill="var(--purple)" />
      <circle cx="372" cy="164" r="4" fill="var(--warn)" />
      <text x="82" y="76" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        r=1 (&quot;the&quot;): 6.8%
      </text>
      <text x="155" y="96" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        r=100: 0.068%
      </text>
      <text x="248" y="122" fontSize="8" fontFamily="var(--font-mono)" fill="var(--purple)">
        r=10⁴: long tail
      </text>
      <text x="218" y="165" fontSize="8" fontFamily="var(--font-mono)" fill="var(--warn)" fontWeight="700">
        ~50% hapax (cf=1)
      </text>
      <text x="223" y="196" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        log(rank r) → Top 1K terms hold &gt;40% of postings
      </text>

      {/* Right: Heaps' Law */}
      <rect x="428" y="24" width="388" height="188" rx="8" fill="var(--bg-subtle)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="444" y="46" fontSize="10.4" fontWeight="700" fill="var(--ok)">
        2. Heaps&apos; Law: M(T) = k·Tᵇ (Sublinear Vocab)
      </text>
      <line x1="464" y1="64" x2="464" y2="174" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="464" y1="174" x2="790" y2="174" stroke="var(--border-strong)" strokeWidth="1.5" />
      {/* Linear reference dashed */}
      <line x1="464" y1="174" x2="760" y2="70" stroke="var(--danger)" strokeWidth="1.4" strokeDasharray="5 4" />
      <text x="556" y="82" fontSize="8" fontFamily="var(--font-mono)" fill="var(--danger)">
        Linear O(T) (false!)
      </text>
      {/* Sublinear T^0.49 curve */}
      <path d="M 464 174 Q 540 112 780 96" fill="none" stroke="var(--ok)" strokeWidth="2.6" />
      <circle cx="520" cy="138" r="3.8" fill="var(--ok)" />
      <circle cx="660" cy="108" r="3.8" fill="var(--ok)" />
      <text x="546" y="162" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text)">
        1M tok → 30K terms
      </text>
      <text x="646" y="132" fontSize="8" fontFamily="var(--font-mono)" fill="var(--ok)" fontWeight="700">
        10B tok → ~2.8M terms
      </text>
      <text x="627" y="196" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Total tokens T → Unbounded growth, b ≈ 0.45–0.55
      </text>
    </svg>
  );
}

function UnsmoothedMleTrapSvg() {
  return (
    <svg
      viewBox="0 0 840 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Unsmoothed Maximum Likelihood Query Likelihood multiplying to zero whenever a document lacks one query term"
    >
      <rect x="10" y="10" width="820" height="198" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="34" fontSize="10.8" fontWeight="700" fill="var(--text)">
        Why Unsmoothed MLE Query Likelihood Fails: The Zero-Probability Singularity
      </text>

      <rect x="26" y="50" width="246" height="138" rx="8" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="40" y="72" fontSize="9.6" fontWeight="700" fill="var(--accent)">
        Query Q (3 words)
      </text>
      <text x="40" y="96" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
        &quot;raft consensus latency&quot;
      </text>
      <text x="40" y="122" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        P(Q | θ_D) = ∏ P(t | θ_D)
      </text>
      <text x="40" y="144" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Every query word acts as a
      </text>
      <text x="40" y="162" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--danger)" fontWeight="700">
        strict Boolean AND gate!
      </text>

      <rect x="292" y="50" width="256" height="138" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="306" y="72" fontSize="9.6" fontWeight="700" fill="var(--danger)">
        Doc D1 (Highly Relevant, |D1|=100)
      </text>
      <text x="306" y="96" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        tf(&quot;raft&quot;)=8, tf(&quot;consensus&quot;)=5
      </text>
      <text x="306" y="116" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--danger)" fontWeight="700">
        tf(&quot;latency&quot;)=0 (writes &quot;p99 delay&quot;)
      </text>
      <text x="306" y="142" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--danger)">
        MLE: 0.08 × 0.05 × 0.00 = 0!
      </text>
      <text x="306" y="164" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Ties with spam doc containing 0 matches.
      </text>

      <rect x="568" y="50" width="246" height="138" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="582" y="72" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        Smoothed LM Fix (Dirichlet / JM)
      </text>
      <text x="582" y="96" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        Reserve small mass from D1 to
      </text>
      <text x="582" y="116" fontSize="8.2" fontFamily="var(--text)">
        background collection P(t | C).
      </text>
      <text x="582" y="142" fontSize="8.2" fontFamily="var(--ok)" fontWeight="700" fill="var(--ok)">
        P(&quot;latency&quot;|D1) &gt; 0
      </text>
      <text x="582" y="160" fontSize="8.1" fontFamily="var(--font-mono)" fill="var(--ok)">
        (scaled by collection P(t|C))
      </text>
    </svg>
  );
}

const QL_SCORING_CODE = `import math
from typing import Dict

def score_query_likelihood(
    doc_tf: Dict[str, int],
    doc_len: int,
    query_tf: Dict[str, int],
    coll_prob: Dict[str, float],
    mode: str = "dirichlet",
    mu: float = 2000.0,
    lam: float = 0.2,
) -> float:
    """
    Algebraically rewritten Log Query Likelihood in O(|Q cap D|) posting steps!
    Instead of iterating missing terms, factor out doc-length term once.
    """
    score = 0.0
    q_len = sum(query_tf.values())

    if mode == "dirichlet":
        # Sum only over query terms present in the document (posting hit!)
        for term, qtf in query_tf.items():
            tf = doc_tf.get(term, 0)
            if tf > 0:
                pc = coll_prob[term]
                score += qtf * math.log1p(tf / (mu * pc))
        # Single O(1) document-length normalization term across all |Q| tokens
        score += q_len * math.log(mu / (doc_len + mu))
        return score

    if mode == "jelinek_mercer":
        # Algebraic rewrite: sum log(1 + ((1-lam)/lam) * (tf / (|D| * P(t|C))))
        ratio = (1.0 - lam) / lam
        for term, qtf in query_tf.items():
            tf = doc_tf.get(term, 0)
            if tf > 0:
                pc = coll_prob[term]
                score += qtf * math.log1p(ratio * (tf / (doc_len * pc)))
        return score  # Notice no standalone |D| penalty outside the ratio!

    # Two-Stage Smoothing (Zhai & Lafferty, 2002): Dirichlet + JM
    for term, qtf in query_tf.items():
        pc = coll_prob[term]
        tf = doc_tf.get(term, 0)
        p_dir = (tf + mu * pc) / (doc_len + mu)
        p_two_stage = (1.0 - lam) * p_dir + lam * pc
        score += qtf * math.log(p_two_stage)
    return score`;

export const empiricalLawsAndQueryLikelihoodTopic: Topic = {
  id: 'empirical-laws-and-query-likelihood',
  number: '4.1',
  title: 'Empirical Text Laws, Query Likelihood & Smoothing Foundations',
  summary:
    'Connect Zipf’s power-law skew and Heaps’ sublinear vocabulary growth to the zero-frequency failure of unsmoothed MLE Query Likelihood, derive Bayes-inverted Multinomial Language Models and KL-Divergence retrieval, and prove how Jelinek–Mercer and Bayesian Dirichlet smoothing unify with Okapi BM25.',
  status: 'ready',
  sections: [
    {
      id: 'zipf-heaps-and-zero-frequency',
      number: '4.1.1',
      title: 'Zipf’s Law, Heaps’ Law & The Zero-Frequency Singularity',
      depth: 'concept',
      summary:
        'Measure real-world term-frequency power laws and sublinear dictionary growth, and trace why unsmoothed Maximum Likelihood Query Likelihood collapses to zero on relevant partial matches.',
      prerequisites: [
        'ir-04-boolean-tfidf (Boolean Postings, TF-IDF VSM & Evaluation)',
        'ir-01-indexes (Tokenization, Term Dictionaries & Posting Lists)',
        'ir-02-bm25-wand (Okapi BM25 & Block-Max WAND)',
      ],
      terms: [
        "Zipf's Law",
        "Heaps' Law",
        'Hapax Legomena',
        'Zero-Frequency Problem',
        'Query Likelihood Model',
      ],
      slides: [
        {
          id: 'zipf-and-heaps-intuition',
          title: 'First-Principles Corpus Laws: Zipf’s Skew & Heaps’ Sublinear Growth',
          subtitle:
            'Natural language is violently skewed—a handful of head terms dominate postings while new tokens keep appearing sublinearly',
          tag: 'Concept · Empirical Laws',
          fragments: 2,
          takeaway:
            'Zipf’s Law explains why a tiny fraction of words generate most inverted-list bytes, while Heaps’ Law proves vocabulary grows as O(T^b) with b ≈ 0.5 rather than saturating.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ZipfHeapsVisualSvg />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Worked 8-Doc Mini-Corpus Check</div>
                    <p style={{ margin: '0 0 0.45rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Rank words by total collection count <MathFormula tex="cf_r" /> (where <MathFormula tex="r" /> is
                      frequency rank and <MathFormula tex="\alpha \approx 1" /> is Zipf&apos;s decay exponent) in a{' '}
                      <MathFormula tex="T = 10{,}000" />-token corpus, and <MathFormula tex="M(T) = k T^b" /> tracks
                      unique vocabulary size:
                    </p>
                    <div className="kv-list" style={{ fontSize: '0.79rem', gap: '0.3rem' }}>
                      <div>
                        <code>r=1 (&quot;the&quot;)</code>: <MathFormula tex="cf_1 \approx 680" /> (~6.8%)
                      </div>
                      <div>
                        <code>r=2 (&quot;of&quot;)</code>: <MathFormula tex="cf_2 \approx 340" /> (~3.4%)
                      </div>
                      <div>
                        <code>r=10</code>: <MathFormula tex="cf_{10} \approx 68" />, while ~50% of distinct terms appear
                        only once (<strong>hapax legomena</strong>, <MathFormula tex="cf=1" />).
                      </div>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why Both Laws Govern Search Architecture
                    </div>
                    <div className="kv-list" style={{ fontSize: '0.79rem', gap: '0.35rem' }}>
                      <div>
                        <strong>Zipf → Posting Compression:</strong> Top 1,000 head terms have dense docID gaps (ideal
                        for <code>FOR</code>/Bitset); millions of tail terms have 1–3 postings (inlined in FST metadata).
                      </div>
                      <div>
                        <strong>Heaps → Dictionary Growth:</strong> Vocabulary never truly caps—typos, UUIDs, and URLs
                        push <MathFormula tex="M(T) \propto T^{0.5}" />, making unbounded RAM term tables crash (Ch 5).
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
                Look closely at the two empirical curves above—they govern almost every memory and compression trade-off
                in Information Retrieval:
              </p>
              <ul>
                <li>
                  <strong>Left Panel (Zipf&apos;s Law):</strong> On log–log axes, word frequency <MathFormula tex="cf_r" />{' '}
                  against rank <MathFormula tex="r" /> forms a straight line: the 1st-ranked word (<code>&quot;the&quot;</code>)
                  occurs roughly twice as often as rank 2, ten times as often as rank 10, and so on. That means the top
                  1,000 words generate over 40% of all posting entries, while ~50% of unique dictionary words appear just
                  once (<em>hapax legomena</em>)!
                </li>
                <li>
                  <strong>Right Panel (Heaps&apos; Law):</strong> As total ingested tokens <MathFormula tex="T" /> grow,
                  unique vocabulary <MathFormula tex="M(T)" /> never levels off completely—it grows sublinearly like{' '}
                  <MathFormula tex="T^{0.5}" /> (because new domain names, typos, and IDs keep arriving). That explains
                  why Chapter 5 cannot hold a flat global vocabulary table in RAM forever!
                </li>
              </ul>
            </>
          ),
          terms: ["Zipf's Law", "Heaps' Law", 'Hapax Legomena'],
        },
        {
          id: 'formal-zipf-mandelbrot-heaps',
          title: 'Formalizing Zipf–Mandelbrot & Connecting α to Heaps’ Exponent b',
          subtitle:
            'Exact power-law parameterizations and the asymptotic derivation showing why Heaps exponent b ≈ 1/α',
          tag: 'Foundations · Power Laws',
          fragments: 2,
          takeaway:
            'Zipf exponent α > 1 forces Heaps’ sublinear vocabulary exponent b ≈ 1/α (typically 0.45–0.65), while Zipf–Mandelbrot fixes head-rank flattening.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Zipf &amp; Zipf–Mandelbrot Laws</div>
                    <MathFormula tex="cf_r = \frac{C}{(r + \beta)^{\alpha}} \quad (\alpha \approx 1.0\text{–}1.15,\; \beta \approx 2.7)" display />
                    <p style={{ margin: '0.35rem 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Here <MathFormula tex="cf_r" /> = count at rank <MathFormula tex="r" />, <MathFormula tex="C" /> =
                      scaling constant, <MathFormula tex="\alpha" /> = decay slope, <MathFormula tex="\beta" /> = head-rank
                      shift (flattening top stopwords), and <MathFormula tex="p_r = cf_r / T" /> = term probability.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Heaps’ Law &amp; Zipf Link</div>
                    <MathFormula tex="M(T) = k \, T^{b} \quad (k \in [10, 100],\; b \approx \frac{1}{\alpha} \in [0.45, 0.65])" display />
                    <p style={{ margin: '0.35rem 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Where <MathFormula tex="M(T)" /> = unique terms after <MathFormula tex="T" /> tokens, and{' '}
                      <MathFormula tex="k, b" /> are corpus constants. Setting expected count{' '}
                      <MathFormula tex="T \cdot C r^{-\alpha} \approx 1" /> yields{' '}
                      <MathFormula tex="r_{\max} \propto T^{1/\alpha}" />—directly deriving <MathFormula tex="b \approx 1/\alpha" />!
                    </p>
                  </div>
                </Fragment>
              </div>
              <Callout kind="invariant" title="Empirical Consequence for Statistical Language Models">
                Because <MathFormula tex="M(T)" /> keeps growing indefinitely and ~50% of all observed types occur only
                once, <strong>every finite document is overwhelmingly sparse</strong>: over 99.9% of vocabulary words
                have <MathFormula tex="tf(t, D) = 0" /> in any given 500-word passage!
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how the two cards connect mathematically (van Leijenhorst &amp; van der Weide, 2005):
              </p>
              <ul>
                <li>
                  <strong>Why Mandelbrot Added <MathFormula tex="\beta" /> (Left Card):</strong> Pure Zipf (
                  <MathFormula tex="\beta=0, \alpha=1" />) predicts rank 1 is way too huge compared to real English text.
                  Shifting <MathFormula tex="r + \beta" /> (<MathFormula tex="\beta \approx 2.7" />) slightly flattens the
                  top handful of stopwords while keeping the long tail power-law exact.
                </li>
                <li>
                  <strong>Deriving <MathFormula tex="b \approx 1/\alpha" /> (Right Card):</strong> A word of probability{' '}
                  <MathFormula tex="p_r \propto r^{-\alpha}" /> tends to appear at least once after{' '}
                  <MathFormula tex="T" /> tokens when <MathFormula tex="T \cdot p_r \ge 1" />, giving largest seen rank{' '}
                  <MathFormula tex="r_{\max} \propto T^{1/\alpha}" />. Steeper Zipf decay (larger{' '}
                  <MathFormula tex="\alpha" />) puts more mass in common words, slowing new-word discovery (smaller{' '}
                  <MathFormula tex="b" />). And because 99.9%+ of vocabulary words have <MathFormula tex="\text{tf}=0" />{' '}
                  in any single passage, raw probability estimates crash immediately without smoothing!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'zero-frequency-mle-singularity',
          title: 'Why Unsmoothed MLE Query Likelihood Collapses on Missing Terms',
          subtitle:
            'Unlike VSM cosine or BM25 additive sums, raw generative likelihood multiplies zero into the entire document score',
          tag: 'Concept · Zero-Frequency Trap',
          fragments: 2,
          takeaway:
            'Unsmoothed MLE P(Q|D) = ∏ (tf(t,D)/|D|) assigns P(Q|D) = 0 to any document missing a single query word, silently collapsing ranked retrieval into strict conjunctive AND.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <UnsmoothedMleTrapSvg />
              <Fragment index={1} focusMode="highlight">
                <MetricChart
                  title="Query: 'raft consensus latency' — Unsmoothed MLE vs. Smoothed Log-Likelihood"
                  defaultScale="linear"
                  allowScaleToggle={false}
                  items={[
                    {
                      label: 'Doc A (matches all 3)',
                      sublabel: '|D|=100, tf=(5, 4, 2)',
                      value: 92,
                      displayValue: 'MLE = 0.000040',
                      tone: 'ok',
                    },
                    {
                      label: 'Doc B (misses "latency")',
                      sublabel: '|D|=100, tf=(8, 5, 0) — uses "p99 delay"',
                      value: 1,
                      displayValue: 'MLE = 0.000000 (DROPPED!)',
                      tone: 'danger',
                    },
                    {
                      label: 'Doc C (spam/irrelevant)',
                      sublabel: '|D|=100, tf=(0, 0, 0)',
                      value: 1,
                      displayValue: 'MLE = 0.000000 (Tied with B)',
                      tone: 'warn',
                    },
                  ]}
                  footnote="Without smoothing, an authoritative 8-hit Raft doc missing 1 synonym ties at zero with an unrelated page."
                />
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <Callout kind="pitfall" title="The Conjunctive Trap of Unsmoothed MLE">
                  In Chapter 3, Okapi BM25 <em>added</em> per-term scores so missing 1 of 3 query terms merely lost that
                  term&apos;s partial sum. Under a generative product{' '}
                  <MathFormula tex="\prod_{t \in Q} \hat{P}_{\text{MLE}}(t \mid D)" />, a single zero factor annihilates
                  all evidence—turning ranked search into brittle Boolean AND!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Follow the three boxes in the diagram and the bar chart below it to see why raw Maximum Likelihood
                Estimation (<code>MLE</code>, simply setting <MathFormula tex="\hat{P}(t \mid \theta_D) = \text{tf}(t, D) / |D|" />)
                breaks ranked search:
              </p>
              <ul>
                <li>
                  <strong>The Zero-Product Singularity:</strong> In Query Likelihood, a document&apos;s score multiplies
                  per-word probabilities <MathFormula tex="\prod_{t \in Q} P(t \mid \theta_D)" />. In our example,
                  authoritative <code>Doc B</code> (100 words) mentions <code>&quot;raft&quot;</code> 8 times and{' '}
                  <code>&quot;consensus&quot;</code> 5 times, yet uses <code>&quot;p99 delay&quot;</code> instead of{' '}
                  <code>&quot;latency&quot;</code>. Because <code>0.08 × 0.05 × 0.00 = 0</code>, <code>Doc B</code>{' '}
                  collapses to score zero—tying completely with off-topic spam <code>Doc C</code>!
                </li>
                <li>
                  <strong>Why Smoothing Is More Than Avoiding <MathFormula tex="\log(0)" />:</strong> Borrowing tiny
                  probability mass from the background corpus <MathFormula tex="P(t \mid C)" /> solves missing words{' '}
                  <em>and</em> automatically creates IDF weighting and document-length normalization (proven next!).
                </li>
              </ul>
            </>
          ),
          terms: ['Zero-Frequency Problem', 'Query Likelihood Model'],
        },
        {
          id: 'check-zipf-heaps-mle',
          title: 'Diagnostic Check: Zipf, Heaps & Unsmoothed Query Likelihood',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.1.1',
          fragments: 0,
          takeaway:
            'Heaps predicts sublinear vocabulary growth M = k·T^b, Zipf guarantees extreme sparsity per document, and unsmoothed MLE collapses partial matches to zero.',
          visual: (
            <CheckQuestion
              scenario="An engineer builds a raw Query Likelihood ranker using P(t|D) = tf(t,D)/|D| with no smoothing. On the query 'kubernetes ingress timeout', Doc 1 contains 'kubernetes' 12 times, 'ingress' 7 times, and 'deadline' 4 times (never 'timeout'). Doc 2 contains each query word once inside a 400-word off-topic footnote."
              prompt="How does the unsmoothed MLE ranker order Doc 1 vs. Doc 2, and why does Heaps' Law guarantee this bug persists regardless of corpus size?"
              options={[
                {
                  id: 'a',
                  label: 'Doc 1 beats Doc 2 because high tf on two terms outweighs one zero; Heaps’ Law caps vocabulary at 100K words',
                  detail: 'Multiplication by zero annihilates high tf on other terms, and Heaps’ Law never caps vocabulary.',
                },
                {
                  id: 'b',
                  label: 'Both tie at 1.0 after L2 normalization; Zipf’s Law forces rare terms to equal uniform probabilities',
                  detail: 'Probability simplexes sum to 1 (L1), not L2, and Zipf is strongly non-uniform.',
                },
                {
                  id: 'c',
                  label: 'Doc 2 beats Doc 1 because Doc 1 gets P(Q|D1) = 0; Heaps’ M = k·T^b keeps adding rare synonyms forever',
                  detail: 'Unsmoothed product turns 0/tf into 0 total probability, while unbounded vocab guarantees misses.',
                },
                {
                  id: 'd',
                  label: 'Doc 1 wins via RSJ IDF floor; Heaps’ exponent b = 1.5 shrinks vocabulary as T grows',
                  detail: 'Unsmoothed MLE has no RSJ IDF floor, and Heaps’ exponent is sublinear b ≈ 0.5.',
                },
              ]}
              correctId="c"
              explanation="Under unsmoothed MLE, P('timeout' | D1) = 0 forces the entire product P(Q | D1) = 0, so the irrelevant footnote Doc 2 ranks strictly above the authoritative Doc 1. Because Heaps' Law M = k·T^b expands the active vocabulary endlessly alongside Zipf's long tail of synonyms, finite documents will always miss valid query words—making background smoothing essential."
            />
          ),
          notes: (
            <p>
              With the empirical motivation clear, Section 4.1.2 derives Bayes&apos; inversion, KL-divergence retrieval,
              and the exact algebra of Jelinek–Mercer and Bayesian Dirichlet smoothing.
            </p>
          ),
        },
      ],
    },
    {
      id: 'multinomial-lm-kl-and-smoothing',
      number: '4.1.2',
      title: 'Multinomial Unigram LMs, KL-Divergence & JM vs. Dirichlet Smoothing',
      depth: 'mechanism',
      summary:
        'Derive Query Likelihood via Bayes inversion, generalize to KL-Divergence scoring, prove how Dirichlet prior smoothing encodes IDF and BM25-like length normalization, and trace O(|Q ∩ D|) sparse scoring.',
      prerequisites: ['Section 4.1.1 (Zipf, Heaps & Zero-Frequency Singularity)'],
      terms: [
        'Multinomial Unigram LM',
        'KL-Divergence Retrieval',
        'Jelinek-Mercer Smoothing',
        'Dirichlet Prior Smoothing',
        'Two-Stage Smoothing',
      ],
      slides: [
        {
          id: 'bayes-inversion-and-kl-divergence',
          title: 'Bayes Inversion & The KL-Divergence Retrieval Framework',
          subtitle:
            'Rank documents by the probability that their unigram generative model emitted query Q—or equivalently by negative KL divergence',
          tag: 'Foundations · Generative IR',
          fragments: 2,
          takeaway:
            'Bayes’ Theorem turns P(D|Q) into ranking by P(Q|D)·P(D); Lafferty & Zhai’s KL-Divergence unifies Query Likelihood (when θ_Q is MLE) with feedback-expanded query models.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Query Likelihood via Bayes (Ponte &amp; Croft, 1998)</div>
                    <MathFormula
                      tex="P(D \mid Q) = \frac{P(Q \mid D)\,P(D)}{P(Q)} \stackrel{\text{rank}}{=} \log P(Q \mid \theta_D) + \log P(D)"
                      display
                    />
                    <p style={{ margin: '0.35rem 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Here <MathFormula tex="\theta_D" /> is document <MathFormula tex="D" />&apos;s unigram word
                      distribution, <MathFormula tex="P(D)" /> is a static document prior (e.g. PageRank in Ch 6), and{' '}
                      <MathFormula tex="\text{tf}(t, Q)" /> is term count in query <MathFormula tex="Q" />:
                    </p>
                    <MathFormula tex="\log P(Q \mid \theta_D) = \sum_{t \in Q} tf(t, Q) \log P(t \mid \theta_D)" display />
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. KL-Divergence Generalization (Lafferty &amp; Zhai, 2001)
                    </div>
                    <MathFormula
                      tex="-D_{\mathrm{KL}}(\theta_Q \| \theta_D) = -\sum_{t \in V} P(t \mid \theta_Q) \log \frac{P(t \mid \theta_Q)}{P(t \mid \theta_D)}"
                      display
                    />
                    <p style={{ margin: '0.35rem 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Where <MathFormula tex="\theta_Q" /> is a query language model over vocabulary <MathFormula tex="V" />.
                      Dropping constant query entropy <MathFormula tex="-\sum P(t|\theta_Q)\log P(t|\theta_Q)" /> leaves
                      cross-entropy <MathFormula tex="\sum_t P(t \mid \theta_Q) \log P(t \mid \theta_D)" />—reducing
                      identically to Query Likelihood when <MathFormula tex="\theta_Q = \text{tf}(t,Q)/|Q|" />, while
                      letting Topic 4.2 plug in feedback-expanded <MathFormula tex="\theta_Q" />!
                    </p>
                  </div>
                </Fragment>
              </div>
              <Callout kind="research" title="Why Cross-Entropy Beats Raw Likelihood for Feedback">
                Query Likelihood assumes a deterministic query string, giving no clean way to inject expansion words.
                KL-Divergence elevates the query into a full probability distribution <MathFormula tex="\theta_Q" /> over{' '}
                <MathFormula tex="V" />, unifying Query Likelihood, Rocchio-style expansion, and Relevance Models (<code>RM1</code>/<code>RM3</code>).
              </Callout>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the two panels side by side to see how generative Language Modeling evolved into the
                general KL-Divergence framework:
              </p>
              <ul>
                <li>
                  <strong>Panel 1 (Bayes Inversion):</strong> Users want documents ranked by{' '}
                  <MathFormula tex="P(D \mid Q)" />. Bayes&apos; theorem flips this into{' '}
                  <MathFormula tex="P(Q \mid D) P(D) / P(Q)" />. Because denominator <MathFormula tex="P(Q)" /> is
                  identical for every document, dropping it and taking logarithms gives a clean additive score over query
                  tokens!
                </li>
                <li>
                  <strong>Panel 2 (KL-Divergence):</strong> Lafferty &amp; Zhai (2001) generalized the query from a fixed
                  string into a probability model <MathFormula tex="\theta_Q" /> and ranked documents by negative{' '}
                  <strong>Kullback–Leibler (KL) divergence</strong> (smaller distance between <MathFormula tex="\theta_Q" />{' '}
                  and <MathFormula tex="\theta_D" /> = higher score). When <MathFormula tex="\theta_Q" /> is just raw
                  word proportions, it reproduces Query Likelihood identically—and when Topic 4.2 adds feedback words to{' '}
                  <MathFormula tex="\theta_Q" />, the exact same formula handles query expansion seamlessly.
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'A Language Modeling Approach to Information Retrieval',
              authors: 'Ponte, J. M. & Croft, W. B.',
              venue: 'Proceedings of the 21st ACM SIGIR, pp. 275–281',
              year: 1998,
            },
            {
              label: 'Document Language Models, Query Models, and Risk Minimization for IR',
              authors: 'Lafferty, J. & Zhai, C.',
              venue: 'Proceedings of the 24th ACM SIGIR, pp. 111–119',
              year: 2001,
            },
          ],
          terms: ['Multinomial Unigram LM', 'KL-Divergence Retrieval'],
        },
        {
          id: 'jm-vs-dirichlet-and-bm25-bridge',
          title: 'Jelinek–Mercer (λ) vs. Dirichlet Prior (μ) & The Bridge to BM25',
          subtitle:
            'Step through the exact algebraic decomposition revealing implicit TF saturation, collection IDF, and document-length normalization',
          tag: 'Mechanism · Smoothing Algebra',
          fragments: 1,
          takeaway:
            'Smoothing automatically creates IDF weighting and length normalization: Dirichlet α_d = μ/(|D|+μ) scales with doc length like BM25 b, whereas JM uses a fixed λ.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Algebraic Decomposition of Smoothed Query Likelihood (Zhai & Lafferty, 2004)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: 'Jelinek–Mercer (JM) Linear Interpolation (λ ∈ (0,1))',
                    tex: String.raw`P_{\lambda}(t \mid D) = (1 - \lambda)\frac{tf(t, D)}{|D|} + \lambda P(t \mid C)`,
                    note: 'Where |D| = doc length in tokens, P(t|C) = corpus background probability of t, and λ = fixed background smoothing weight.',
                  },
                  {
                    label: 'Bayesian Dirichlet Prior (μ > 0) Conjugate Posterior',
                    tex: String.raw`P_{\mu}(t \mid D) = \frac{tf(t, D) + \mu P(t \mid C)}{|D| + \mu} = (1 - \alpha_D)\frac{tf(t,D)}{|D|} + \alpha_D P(t \mid C), \quad \alpha_D = \frac{\mu}{|D| + \mu}`,
                    note: 'Where μ = pseudo-count prior strength (e.g. 2,000) and α_D = doc-dependent shrinkage weight: short docs shrink strongly toward P(t|C).',
                  },
                  {
                    label: 'Factor Out Missing Terms (O(|Q ∩ D|) Posting Rewrite!)',
                    tex: String.raw`\log P(Q \mid D) \stackrel{\text{rank}}{=} \sum_{t \in Q \cap D} tf(t,Q)\,\log\!\left(1 + \frac{1-\alpha_D}{\alpha_D}\frac{tf(t,D)}{|D|\,P(t \mid C)}\right) + |Q|\,\log \alpha_D`,
                    note: 'Here |Q| = query length. Example (μ=2000, |D|=100, tf=2, P(t|C)=0.001): log(1 + 2/(2000*0.001)) = log(2) = 0.693 plus length offset |Q|*log(2000/2100).',
                  },
                  {
                    label: 'Two-Stage Smoothing (Zhai & Lafferty, 2002)',
                    tex: String.raw`P_{\mu,\lambda}(t \mid D) = (1 - \lambda)\frac{tf(t, D) + \mu P(t \mid C)}{|D| + \mu} + \lambda P(t \mid C)`,
                    note: 'Separates document estimation smoothing (Dirichlet μ, matching corpus/doc lengths) from query noise smoothing (JM λ, matching query verbosity).',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <Callout kind="invariant" title="Exact Structural Bridge to Okapi BM25 (Chapter 3)">
                  Compare Step 3 for Dirichlet (<MathFormula tex="\frac{1-\alpha_D}{\alpha_D |D|} = \frac{1}{\mu}" />): the
                  inner ratio <MathFormula tex="\frac{tf(t,D)}{\mu \, P(t \mid C)}" /> divides by collection probability{' '}
                  <MathFormula tex="P(t \mid C)" /> (acting exactly like <strong>IDF</strong> inside a concave{' '}
                  <MathFormula tex="\log(1+\cdot)" /> <strong>TF-saturation</strong> curve), while{' '}
                  <MathFormula tex="|Q| \log \frac{\mu}{|D| + \mu}" /> supplies smooth <strong>document-length normalization</strong>!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through all 4 steps of Zhai &amp; Lafferty&apos;s (2004) algebraic decomposition—this is one of the
                most unifying proofs in Information Retrieval:
              </p>
              <ul>
                <li>
                  <strong>Steps 1–2 (JM vs. Dirichlet):</strong> Jelinek–Mercer mixes every document with the corpus
                  background using a fixed weight <MathFormula tex="\lambda" />. By contrast, Bayesian Dirichlet adds{' '}
                  <MathFormula tex="\mu" /> imaginary &quot;background words&quot; to each document, making its shrinkage
                  ratio <MathFormula tex="\alpha_D = \frac{\mu}{|D| + \mu}" /> shrink dynamically for longer documents
                  (e.g., at <MathFormula tex="\mu = 2000" />, a 100-word doc has <MathFormula tex="\alpha_D = 0.95" />{' '}
                  while a 2,000-word doc has <MathFormula tex="\alpha_D = 0.50" />).
                </li>
                <li>
                  <strong>Step 3 (Why Inverted Indexes Still Work!):</strong> A naive sum over all{' '}
                  <MathFormula tex="t \in Q" /> looks like you must evaluate missing query terms too. Subtracting the
                  query-constant baseline <MathFormula tex="\sum tf(t,Q)\log(\alpha_D P(t|C))" /> leaves zero whenever{' '}
                  <MathFormula tex="tf(t,D) = 0" />—so you only visit posting hits <MathFormula tex="t \in Q \cap D" />{' '}
                  and add <MathFormula tex="|Q|\log\alpha_D" /> once!
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'A Study of Smoothing Methods for Language Models Applied to Information Retrieval',
              authors: 'Zhai, C. & Lafferty, J.',
              venue: 'ACM Transactions on Information Systems (TOIS), 22(2), pp. 179–214',
              year: 2004,
            },
            {
              label: 'Two-Stage Language Models for Information Retrieval',
              authors: 'Zhai, C. & Lafferty, J.',
              venue: 'Proceedings of the 25th ACM SIGIR, pp. 49–56',
              year: 2002,
            },
          ],
          terms: ['Jelinek-Mercer Smoothing', 'Dirichlet Prior Smoothing', 'Two-Stage Smoothing'],
        },
        {
          id: 'sparse-ql-codewalkthrough',
          title: 'Implementing Sparse O(|Q ∩ D|) Query Likelihood Without Underflow',
          subtitle:
            'Walk through the exact log-space rewrite used by Lucene LMDirichletSimilarity and Indri so WAND/BMW pruning still works',
          tag: 'Internals · Sparse Scoring',
          fragments: 1,
          takeaway:
            'Factoring out ∑ log P(t|C) keeps per-term contributions strictly non-negative, preserving Block-Max WAND upper-bound monotonicity (except for the global |Q|·log α_D offset).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <CodeWalkthrough
                title="Sparse Log-Space Query Likelihood Scorer (JM, Dirichlet & Two-Stage)"
                filename="query_likelihood.py"
                language="python"
                code={QL_SCORING_CODE}
                steps={[
                  {
                    title: 'Dirichlet Posting-Hit Loop',
                    lines: [18, 19, 20, 21, 22, 23],
                    tag: 'O(|Q ∩ D|)',
                    explanation:
                      'Because log(1 + tf / (μ·P(t|C))) is 0 whenever tf=0, we only compute logs for query terms actually present in the posting list.',
                  },
                  {
                    title: 'Constant-Time Length Penalty',
                    lines: [24, 25, 26],
                    tag: 'Length Norm',
                    explanation:
                      'Adding |Q|·log(μ / (|D| + μ)) once per candidate doc penalizes long documents cleanly without touching missing vocabulary terms.',
                  },
                  {
                    title: 'Jelinek–Mercer Fixed-λ Ratio',
                    lines: [28, 29, 30, 31, 32, 33, 34, 35],
                    tag: 'Fixed λ',
                    explanation:
                      'Because α_D = λ is independent of |D|, JM has no standalone |Q|·log α_D offset—all length effect lives inside tf / (|D|·P(t|C)).',
                  },
                  {
                    title: 'Two-Stage Document + Query Smoothing',
                    lines: [37, 38, 39, 40, 41, 42, 43],
                    tag: 'Zhai & Lafferty',
                    explanation:
                      'Computes Dirichlet estimate p_dir first, then linearly mixes with background P(t|C) at rate λ to absorb verbose query noise.',
                  },
                ]}
              />
              <Fragment index={1} focusMode="highlight">
                <Callout kind="production" title="Block-Max WAND Compatibility Note">
                  Wait: notice that <MathFormula tex="|Q|\log(\mu / (|D|+\mu))" /> is negative! In Apache Lucene&apos;s{' '}
                  <code>LMDirichletSimilarity</code>, scores are shifted or bounded with{' '}
                  <MathFormula tex="\max(0, \text{score})" /> per block / minimum doc length in the segment so{' '}
                  <code>WANDScorer</code> upper bounds remain valid and never underestimate a candidate!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the 4 highlighted blocks of <code>query_likelihood.py</code> above to see how production
                search engines avoid both slow vocabulary scans and floating-point underflow:
              </p>
              <ul>
                <li>
                  <strong>Log-Space &amp; <code>math.log1p(x)</code>:</strong> Multiplying 10 small word probabilities
                  underflows standard 64-bit floats around <MathFormula tex="10^{-35}" /> (or even <MathFormula tex="10^{-320}" />{' '}
                  on long queries!). Summing logarithms in log-space keeps numbers well-scaled, and{' '}
                  <code>math.log1p(x)</code> computes <MathFormula tex="\ln(1 + x)" /> accurately even when{' '}
                  <MathFormula tex="x" /> is tiny.
                </li>
                <li>
                  <strong>Dirichlet vs. Jelinek–Mercer Loops:</strong> Both skip terms with <code>tf == 0</code>, looping
                  strictly over <MathFormula tex="t \in Q \cap D" />. Notice that Dirichlet adds{' '}
                  <code>q_len * math.log(mu / (doc_len + mu))</code> at line 25, while Jelinek–Mercer (lines 28–35) has no
                  separate length offset because <MathFormula tex="\alpha_D = \lambda" /> is constant across all
                  documents.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'check-dirichlet-vs-jm',
          title: 'Diagnostic Check: Dirichlet Smoothing vs. Jelinek–Mercer & BM25',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 4.1.2',
          fragments: 0,
          takeaway:
            'Dirichlet’s α_D = μ/(|D|+μ) adapts shrinkage to document length, while factoring out collection probabilities yields O(|Q ∩ D|) scoring with built-in IDF and length penalties.',
          visual: (
            <CheckQuestion
              scenario="You inspect two documents matching query Q='raft consensus': Doc S (|S|=100 words, tf_raft=2, tf_cons=1) and Doc L (|L|=2,000 words, tf_raft=2, tf_cons=1). You switch your search ranker from Jelinek–Mercer (λ=0.2) to Bayesian Dirichlet Prior (μ=2,000)."
              prompt="How does the algebraic form of Dirichlet smoothing behave differently from Jelinek–Mercer on Doc S vs. Doc L?"
              options={[
                {
                  id: 'a',
                  label: 'Dirichlet’s shrinkage weight α_D = μ/(|D|+μ) varies by document length, softening the short-vs-long penalty via pseudo-counts μ',
                  detail: 'With μ=2000, |S|+μ=2100 vs |L|+μ=4000 (~1.9x ratio), instead of JM’s raw 20x tf/|D| dilution.',
                },
                {
                  id: 'b',
                  label: 'Dirichlet drops all collection probability P(t|C) terms, leaving pure unweighted term frequency tf(t,D)',
                  detail: 'P(t|C) sits directly inside the denominator of log(1 + tf/(μ·P(t|C))), acting as IDF.',
                },
                {
                  id: 'c',
                  label: 'Jelinek–Mercer requires iterating over all M vocabulary words per document, while Dirichlet iterates over |Q|',
                  detail: 'Both factor out ∑ tf(t,Q)·log P(t|C) and score in O(|Q ∩ D|) posting-list steps.',
                },
                {
                  id: 'd',
                  label: 'Setting μ -> ∞ in Dirichlet gives maximum TF weight and eliminates all document-length normalization',
                  detail: 'As μ -> ∞, α_D -> 1 and every document collapses toward the background collection prior P(t|C).',
                },
              ]}
              correctId="a"
              explanation="In Dirichlet smoothing, α_D = μ/(|D|+μ) shrinks short documents heavily toward μ·P(t|C) pseudo-counts while smoothly attenuating long documents via |Q|·log(μ/(|D|+μ)). By contrast, JM divides tf(t,D)/|D| directly inside the mixture, producing a much harsher raw length penalty when λ is small."
            />
          ),
          notes: (
            <p>
              Topic 4.1 established corpus statistics and first-pass Query Likelihood scoring. Next, Topic 4.2 explores
              how to refine the query model <MathFormula tex="\theta_Q" /> via Relevance Feedback (Rocchio &amp;
              <code>RM1</code>/<code>RM3</code>), tame query drift, and size real Lucene clusters using Zipf &amp; Heaps!
            </p>
          ),
        },
      ],
    },
  ],
};
