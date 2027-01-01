import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
} from '@/primitives';

function TfidfVectorSpaceSvg() {
  return (
    <svg
      viewBox="0 0 840 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Term Frequency-Inverse Document Frequency (TF-IDF) vector space comparison showing query vector Q and documents D1 and D2"
    >
      <defs>
        <marker id="ir-tfidf-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="ir-tfidf-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="12" y="10" width="816" height="200" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="34" fontSize="12" fontWeight="700" fill="var(--text)">
        Vector Space Model: Term Frequency–Inverse Document Frequency (TF-IDF)
      </text>

      {/* Left: 2D Term Axis */}
      <line x1="74" y1="176" x2="364" y2="176" stroke="var(--border-strong)" strokeWidth="1.6" />
      <line x1="74" y1="176" x2="74" y2="54" stroke="var(--border-strong)" strokeWidth="1.6" />
      <text x="364" y="194" textAnchor="end" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        IDF(&quot;rust&quot;) · tf(&quot;rust&quot;) →
      </text>
      <text x="64" y="54" textAnchor="end" fontSize="10.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        &quot;async&quot;
      </text>

      {/* Query Vector Q */}
      <line x1="74" y1="176" x2="220" y2="78" stroke="var(--accent)" strokeWidth="2.4" strokeDasharray="5 3" markerEnd="url(#ir-tfidf-arr)" />
      <rect x="226" y="64" width="128" height="22" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="290" y="79" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Query Q [&quot;rust&quot;, &quot;async&quot;]
      </text>

      {/* Doc 1 Vector */}
      <line x1="74" y1="176" x2="278" y2="104" stroke="var(--ok)" strokeWidth="2.4" markerEnd="url(#ir-tfidf-ok)" />
      <rect x="284" y="96" width="102" height="22" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="335" y="111" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        D1 (small θ)
      </text>

      {/* Right: Component Breakdown */}
      <rect x="420" y="48" width="390" height="146" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.3" />
      <text x="438" y="71" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Two Signals Inside Every Lexical Scorer
      </text>
      <rect x="438" y="83" width="354" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="452" y="101" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        1. Local Signal: Term Frequency (TF)
      </text>
      <text x="452" y="118" fontSize="10" fill="var(--text-secondary)">
        How often term t appears in document D (raw count tf(t, D))
      </text>

      <rect x="438" y="136" width="354" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="452" y="154" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        2. Global Rarity: Inverse Document Frequency (IDF)
      </text>
      <text x="452" y="171" fontSize="10" fill="var(--text-secondary)">
        Downweights ubiquitous terms via log(N / df(t)) across N docs
      </text>
    </svg>
  );
}

function TfidfFailureModesSvg() {
  return (
    <svg
      viewBox="0 0 840 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Two TF-IDF failure modes: unbounded linear TF growth favoring spam and unfair cosine length penalty on long multi-topic documents"
    >
      {/* Left Panel: Unbounded TF */}
      <rect x="12" y="10" width="398" height="216" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="28" y="34" fontSize="11.8" fontWeight="700" fill="var(--danger)">
        Failure 1: Unbounded Term Frequency (Spam Bias)
      </text>
      <text x="28" y="52" fontSize="10" fill="var(--text-muted)">
        Raw TF-IDF grows linearly with tf(t, D) — zero diminishing returns
      </text>

      {/* Mini chart axes */}
      <line x1="60" y1="184" x2="380" y2="184" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="60" y1="184" x2="60" y2="70" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="60" y1="184" x2="364" y2="76" stroke="var(--danger)" strokeWidth="2.5" />
      <circle cx="105" cy="168" r="4.5" fill="var(--ok)" />
      <text x="115" y="166" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--ok)">
        tf=3 (normal guide)
      </text>
      <circle cx="342" cy="84" r="4.5" fill="var(--danger)" />
      <text x="334" y="104" textAnchor="end" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        tf=50 (16.7x score!)
      </text>
      <text x="220" y="204" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        tf(&quot;rust&quot;, D) → 50 repetitions beats matching other query terms!
      </text>

      {/* Right Panel: Unfair Long-Doc Penalty */}
      <rect x="430" y="10" width="398" height="216" rx="10" fill="var(--bg-elevated)" stroke="var(--warn-border)" strokeWidth="1.6" />
      <text x="446" y="34" fontSize="11.8" fontWeight="700" fill="var(--warn)">
        Failure 2: Naive Cosine Length Penalty (dl vs. avgdl)
      </text>
      <text x="446" y="52" fontSize="10" fill="var(--text-muted)">
        Document Length (dl) vs. Average Document Length (avgdl)
      </text>

      <rect x="448" y="68" width="166" height="68" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="531" y="88" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--ok)">
        Short Tweet (dl = 20)
      </text>
      <text x="531" y="106" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1 hit -&gt; ||D|| tiny
      </text>
      <text x="531" y="122" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--ok)">
        Cosine score artificially high
      </text>

      <rect x="628" y="68" width="182" height="68" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="719" y="88" textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--warn)">
        Long Spec (dl = 4,000)
      </text>
      <text x="719" y="106" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        3 hits -&gt; ||D|| huge
      </text>
      <text x="719" y="122" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="var(--warn)">
        Multi-topic scope crushed!
      </text>

      <rect x="448" y="150" width="362" height="58" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="629" y="172" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        Two Hypotheses for Why Long Docs Exist:
      </text>
      <text x="629" y="191" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Verbosity (more fluff) vs. Scope (covers multiple valid subtopics)
      </text>
    </svg>
  );
}

function Bm25SaturationCurveSvg() {
  // Plot tf in [0..30] on x in [72..520], y in [205..48]
  const x0 = 72;
  const y0 = 205;
  const plotW = 440;
  const plotH = 150;
  const maxTf = 30;
  const maxVal = 4.2;

  const toX = (tf: number) => x0 + (tf / maxTf) * plotW;
  const toY = (v: number) => y0 - Math.min(1, v / maxVal) * plotH;

  const makePath = (fn: (tf: number) => number) => {
    const pts: string[] = [];
    for (let tf = 0; tf <= maxTf; tf += 1) {
      pts.push(`${tf === 0 ? 'M' : 'L'} ${toX(tf).toFixed(1)} ${toY(fn(tf)).toFixed(1)}`);
    }
    return pts.join(' ');
  };

  const bm25Weight = (tf: number, k1: number) =>
    tf === 0 ? 0 : (tf * (k1 + 1)) / (tf + k1);

  return (
    <svg
      viewBox="0 0 840 245"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="BM25 k1 saturation curves showing diminishing returns compared to unbounded linear TF-IDF growth"
    >
      <rect x="12" y="10" width="816" height="225" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="33" fontSize="12" fontWeight="700" fill="var(--text)">
        BM25 Term-Frequency Saturation Curve (dl = avgdl, so length factor B = 1.0)
      </text>

      {/* Axes */}
      <line x1={x0} y1={y0} x2={x0 + plotW + 14} y2={y0} stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1={x0} y1={y0} x2={x0} y2={48} stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x={x0 + plotW / 2} y={226} textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Term Frequency tf(t, D) from 0 to 30
      </text>
      <text x="28" y="130" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)" transform="rotate(-90 28 130)">
        TF Weight
      </text>

      {/* Asymptote line at k1+1 = 2.2 (k1=1.2) */}
      <line x1={x0} y1={toY(2.2)} x2={x0 + plotW} y2={toY(2.2)} stroke="var(--ok)" strokeDasharray="4 3" strokeWidth="1.2" />
      <text x={x0 + plotW + 8} y={toY(2.2) + 4} fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        k₁+1 = 2.2
      </text>

      {/* Asymptote line at k1+1 = 3.0 (k1=2.0) */}
      <line x1={x0} y1={toY(3.0)} x2={x0 + plotW} y2={toY(3.0)} stroke="var(--accent)" strokeDasharray="4 3" strokeWidth="1.2" />
      <text x={x0 + plotW + 8} y={toY(3.0) + 4} fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        k₁+1 = 3.0
      </text>

      {/* Unbounded TF-IDF clipped */}
      <path d={`M ${toX(0)} ${toY(0)} L ${toX(4.2)} ${toY(4.2)}`} fill="none" stroke="var(--danger)" strokeWidth="2.2" strokeDasharray="5 3" />
      <text x={toX(4.4)} y={toY(4.0)} fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Linear TF (unbounded!)
      </text>

      {/* k1 = 2.0 */}
      <path d={makePath((tf) => bm25Weight(tf, 2.0))} fill="none" stroke="var(--accent)" strokeWidth="2.4" />
      {/* k1 = 1.2 */}
      <path d={makePath((tf) => bm25Weight(tf, 1.2))} fill="none" stroke="var(--ok)" strokeWidth="2.6" />
      {/* k1 = 0.0 */}
      <path d={`M ${toX(0)} ${toY(0)} L ${toX(1)} ${toY(1)} L ${toX(30)} ${toY(1)}`} fill="none" stroke="var(--purple)" strokeWidth="2.0" />

      {/* Legend Card */}
      <rect x="606" y="54" width="206" height="162" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="620" y="76" fontSize="11" fontWeight="700" fill="var(--text)">
        Tuning Parameter k₁
      </text>
      <text x="620" y="99" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        k₁ = 0.0 (Binary match)
      </text>
      <text x="620" y="114" fontSize="9.4" fill="var(--text-secondary)">
        tf ≥ 1 saturates immediately at 1.0
      </text>

      <text x="620" y="138" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        k₁ = 1.2 (Default sweet spot)
      </text>
      <text x="620" y="153" fontSize="9.4" fill="var(--text-secondary)">
        Fast saturation, ceiling k₁+1 = 2.2
      </text>

      <text x="620" y="177" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        k₁ = 2.0 (Slower saturation)
      </text>
      <text x="620" y="192" fontSize="9.4" fill="var(--text-secondary)">
        Rewards higher tf longer, cap 3.0
      </text>
    </svg>
  );
}

function Bm25fFieldCombineSvg() {
  return (
    <svg
      viewBox="0 0 840 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of naive post-BM25 field summation breaking saturation versus BM25F combining weighted normalized term frequencies before applying saturation once"
    >
      {/* Left: Naive Sum (Wrong) */}
      <rect x="12" y="10" width="398" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.6" />
      <text x="28" y="34" fontSize="11.6" fontWeight="700" fill="var(--danger)">
        Anti-Pattern: Sum Separate Field BM25 Scores
      </text>
      <text x="28" y="53" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Score = w_title·BM25(title) + w_body·BM25(body) + ...
      </text>
      <rect x="28" y="68" width="366" height="60" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="211" y="88" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--danger)">
        Breaks Non-Linear Saturation!
      </text>
      <text x="211" y="107" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1 hit in 4 fields =&gt; 4x saturated bonus instead of 1x!
      </text>
      <text x="28" y="154" fontSize="9.8" fill="var(--text-muted)">
        Also mixes per-field IDF scales even when term counts are small.
      </text>

      {/* Right: BM25F (Correct) */}
      <rect x="430" y="10" width="398" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="446" y="34" fontSize="11.6" fontWeight="700" fill="var(--ok)">
        BM25F (Best Matching 25 with Fields): Combine First!
      </text>
      <text x="446" y="53" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        tf̃(t,D) = Σ_f w_f · tf(t, D_f) / (1 - b_f + b_f·dl_f/avgdl_f)
      </text>
      <rect x="446" y="68" width="366" height="60" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="629" y="88" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--ok)">
        Apply k₁ Saturation ONCE on Pseudo-Frequency tf̃
      </text>
      <text x="629" y="107" textAnchor="middle" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        BM25F(t,D) = IDF(t) · tf̃(t,D) / (k₁ + tf̃(t,D))
      </text>
      <text x="446" y="154" fontSize="9.8" fill="var(--text-muted)">
        Preserves diminishing returns across title, anchor, and body fields.
      </text>
    </svg>
  );
}

const BM25_PYTHON_CODE = `import math

def bm25_score(tf: int, df: int, dl: int, avgdl: float, n_docs: int,
               k1: float = 1.2, b: float = 0.75) -> float:
    if tf <= 0:
        return 0.0
    # 1. Non-negative Lucene IDF floor (prevents negative weights when df > N/2)
    idf = math.log(1.0 + (n_docs - df + 0.5) / (df + 0.5))

    # 2. Pivoted document-length normalization factor B
    #    dl == avgdl => norm = 1.0; b = 0 => length ignored; b = 1 => full scaling
    norm = 1.0 - b + b * (dl / avgdl)

    # 3. k1 saturation: single hit at avgdl yields weight 1.0; asymptote is (k1 + 1)
    tf_weight = (tf * (k1 + 1.0)) / (tf + k1 * norm)
    return idf * tf_weight`;

export const probabilisticRankingBm25Topic: Topic = {
  id: 'probabilistic-ranking-and-bm25',
  number: '3.1',
  title: 'Probabilistic Ranking: From TF-IDF to Okapi BM25',
  summary:
    'Diagnose why raw Term Frequency–Inverse Document Frequency (TF-IDF) fails under keyword stuffing and document-length skew, then derive Okapi Best Matching 25 (BM25) saturation (k₁), pivoted length normalization (b), IDF floors, and multi-field BM25F.',
  status: 'ready',
  sections: [
    {
      id: 'tfidf-flaws-and-probabilistic-foundation',
      number: '3.1.1',
      title: 'TF-IDF Limitations & Probabilistic Eliteness',
      depth: 'concept',
      summary:
        'Connect inverted index posting lists from Chapter 2 to ranked retrieval: inspect Vector Space TF-IDF, expose unbounded TF and document-length bias, and motivate the Robertson–Sparck Jones (RSJ) eliteness model.',
      prerequisites: [
        'Chapter 2 (ir-01-indexes): Inverted index posting lists storing (docID, tf) pairs',
      ],
      terms: [
        'Term Frequency–Inverse Document Frequency (TF-IDF)',
        'Document Length Bias',
        'Robertson–Sparck Jones (RSJ) Model',
        'Eliteness Hypothesis',
      ],
      slides: [
        {
          id: 'tfidf-vector-space-baseline',
          title: 'Ranked Retrieval & Term Frequency–Inverse Document Frequency (TF-IDF)',
          subtitle: 'Moving from unordered Boolean set matching to scored top-K Information Retrieval (IR)',
          tag: 'Concept · Vector Space Baseline',
          fragments: 2,
          takeaway:
            'Every lexical ranker combines two core signals from Chapter 2 posting lists: local Term Frequency tf(t, D) and global Inverse Document Frequency IDF(t) = log(N / df(t)).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <TfidfVectorSpaceSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Boolean Matching Breaks at Scale</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In Chapter 2, Roaring Bitmaps intersected posting lists for Boolean queries. On 100M web pages,
                      &quot;rust async&quot; matches 500,000 documents—users only read the top 10, requiring a real-valued
                      relevance score per Document Identifier (<code>docID</code>).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">2. Vector Space Cosine &amp; TF-IDF Weights</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Each document <MathFormula tex="D" /> and query <MathFormula tex="Q" /> becomes a sparse vector over
                      vocabulary terms where coordinate <MathFormula tex="t" /> holds{' '}
                      <MathFormula tex="\text{tf}(t, D) \cdot \text{IDF}(t)" /> (here <MathFormula tex="\text{tf}(t, D)" />{' '}
                      = count of <MathFormula tex="t" /> in <MathFormula tex="D" />, <MathFormula tex="\text{df}(t)" /> =
                      docs containing <MathFormula tex="t" />, and <MathFormula tex="N" /> = total corpus docs).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the two halves of the diagram above to see how Chapter 2&apos;s inverted index feeds
                Chapter 3&apos;s ranking formulas:
              </p>
              <ul>
                <li>
                  <strong>Left Panel (Vector Space Geometry):</strong> Query <MathFormula tex="Q" /> (<code>[&quot;rust&quot;,
                  &quot;async&quot;]</code>) and Document <MathFormula tex="D_1" /> sit as vectors in a 2D coordinate
                  plane. Smaller angle <MathFormula tex="\theta" /> means <MathFormula tex="D_1" /> uses the query words
                  in similar proportions to <MathFormula tex="Q" />.
                </li>
                <li>
                  <strong>Right Panel (Two Core Signals):</strong> Every lexical ranker multiplies two numbers stored in
                  your inverted index: <strong>Term Frequency (<code>tf(t, D)</code>)</strong> from each posting entry{' '}
                  <code>(docID, tf)</code>, and <strong>Inverse Document Frequency (<code>IDF(t)</code>)</strong>{' '}
                  computed from the term dictionary&apos;s Document Frequency <code>df(t)</code> across all{' '}
                  <MathFormula tex="N" /> documents.
                </li>
              </ul>
              <Callout kind="invariant" title="Rare Terms Dominate Relevance">
                A match on <code>&quot;the&quot;</code> (appearing in 95% of documents, <code>IDF ≈ 0.05</code>) carries
                almost zero topical discrimination compared to a match on <code>&quot;pfor-delta&quot;</code>{' '}
                (<code>df = 120</code> in a 10M corpus, <code>IDF ≈ 11.3</code>).
              </Callout>
            </>
          ),
          terms: ['Term Frequency–Inverse Document Frequency (TF-IDF)'],
          references: [
            {
              label: 'A Statistical Interpretation of Term Specificity and Its Application in Retrieval',
              authors: 'Sparck Jones, K.',
              venue: 'Journal of Documentation, 28(1), pp. 11–21',
              year: 1972,
            },
            {
              label: 'Term-Weighting Approaches in Automatic Text Retrieval',
              authors: 'Salton, G. & Buckley, C.',
              venue: 'Information Processing & Management, 24(5), pp. 513–523',
              year: 1988,
            },
          ],
        },
        {
          id: 'tfidf-two-failure-modes',
          title: 'Two Fatal Flaws of Naive TF-IDF: Unbounded TF & Length Bias',
          subtitle: 'Why linear term counts invite keyword stuffing and Euclidean vector norms punish thorough articles',
          tag: 'Concept · Failure Modes',
          fragments: 2,
          takeaway:
            'Linear TF rewards repeating one keyword 50 times over matching all query terms, while raw cosine normalization penalizes multi-topic long documents.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <TfidfFailureModesSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Unbounded TF Breaks Multi-Term Queries
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      With linear <MathFormula tex="\text{tf}(t,D)" />, a spam footer repeating{' '}
                      <code>&quot;rust&quot;</code> 45 times earns <MathFormula tex="15\times" /> the score of{' '}
                      <code>tf = 3</code>—outranking a clean guide that matches <em>every</em> query term. Even{' '}
                      <MathFormula tex="1 + \ln(\text{tf})" /> ignores corpus length context.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Why Cosine Norm Hurts Long Documents
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Dividing by Euclidean norm <MathFormula tex="\|D\|_2" /> assumes long documents are merely bloated
                      copies of short ones (<strong>verbosity</strong>). In reality, long documents also cover multiple
                      valid subtopics (<strong>scope</strong>)—they need gentler, pivoted normalization around{' '}
                      <code>avgdl</code>.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Inspect both panels of the SVG above—they capture the two classic failure modes that forced IR researchers
                to invent Okapi BM25:
              </p>
              <ul>
                <li>
                  <strong>Failure 1 (Left — Unbounded Linear <code>tf</code>):</strong> Because the red line rises linearly
                  without a ceiling, repeating <code>&quot;rust&quot;</code> 50 times yields <MathFormula tex="16.7\times" />{' '}
                  the score of a clean guide with <code>tf = 3</code>—letting single-term keyword spam beat a document
                  that actually matches <em>every</em> word in the user&apos;s query!
                </li>
                <li>
                  <strong>Failure 2 (Right — Naive Cosine Length Penalty):</strong> Here <MathFormula tex="\text{dl}" />{' '}
                  is Document Length (token count) and <MathFormula tex="\text{avgdl}" /> is Average Document Length
                  across the corpus. Euclidean L2 normalization divides by <MathFormula tex="\|D\|_2" />, treating a
                  4,000-word multi-topic engineering spec as if it were just bloated fluff rather than broader{' '}
                  <em>scope</em>. Singhal, Buckley &amp; Mitra (1996) proved on TREC corpora that relevance drops unfairly
                  past <code>avgdl</code> without <strong>pivoted length normalization</strong>.
                </li>
              </ul>
              <Callout kind="pitfall" title="Production SEO Spam & Log Dumps">
                In real enterprise search (issue trackers, chat logs, web pages), verbose stack traces and search-engine
                optimization (SEO) footers have skewed term distributions. Any unbounded linear TF ranker lets 20KB log
                dumps hijack top-3 results on single-word matches.
              </Callout>
            </>
          ),
          terms: ['Document Length Bias'],
        },
        {
          id: 'rsj-eliteness-probabilistic-model',
          title: 'Robertson–Sparck Jones (RSJ) Model & The Eliteness Hypothesis',
          subtitle: 'Replacing ad-hoc vector geometry with a probabilistic relevance hypothesis per term',
          tag: 'Concept · Probabilistic Model',
          fragments: 2,
          takeaway:
            'In the 2-Poisson / Eliteness model, each document is either "elite" (about term t) or not: the 1st match signals eliteness strongly, while the 20th repetition adds almost zero new evidence.',
          visual: (
            <div className="lab-grid-2">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">1. Probability Ranking Principle (PRP)</div>
                  <p style={{ margin: '0 0 0.5rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Robertson&apos;s <strong>Probability Ranking Principle (PRP)</strong> states that optimal retrieval
                    ranks documents in decreasing order of <MathFormula tex="P(\text{Rel}=1 \mid D, Q)" />. Using
                    log-odds under term independence yields the <strong>Robertson–Sparck Jones (RSJ)</strong> weight:
                  </p>
                    <MathFormula
                      display
                      tex="\text{IDF}_{\text{RSJ}}(t) = \log \frac{N - \text{df}(t) + 0.5}{\text{df}(t) + 0.5}"
                    />
                    <p style={{ margin: '0.35rem 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Where <MathFormula tex="N" /> = corpus doc count, <MathFormula tex="\text{df}(t)" /> = docs
                      containing <MathFormula tex="t" />, and <MathFormula tex="0.5" /> avoids division by zero.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Latent Eliteness (2-Poisson Intuition)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Why does TF saturate? Suppose a document is either <strong>about</strong> term{' '}
                      <MathFormula tex="t" /> (<em>elite</em>, average rate <MathFormula tex="\lambda_1" />) or{' '}
                      <em>non-elite</em> (accidental mention rate <MathFormula tex="\lambda_0 \ll \lambda_1" />). Seeing{' '}
                      <MathFormula tex="t" /> go from 0 to 1 jumps posterior eliteness dramatically; going from 10 to 50
                      barely changes it because the document is already ~99% likely to be elite!
                    </p>
                  </div>
                </Fragment>
              </div>
          ),
          notes: (
            <>
              <p>
                Pause and appreciate the core idea here: instead of guessing ad-hoc vector geometry formulas, Robertson
                &amp; Sparck Jones grounded ranking in probability theory:
              </p>
              <ul>
                <li>
                  <strong>Left Card (RSJ Log-Odds):</strong> Under the <strong>Probability Ranking Principle (PRP)</strong>,
                  ranking by <MathFormula tex="P(\text{Rel}=1 \mid D, Q)" /> turns into adding log-odds weights for
                  each matching query term—producing the classic <MathFormula tex="\text{IDF}_{\text{RSJ}}(t)" />{' '}
                  formula.
                </li>
                <li>
                  <strong>Right Card (Why 2-Poisson Becomes <MathFormula tex="\text{tf}/(\text{tf}+k_1)" />):</strong>{' '}
                  Estimating hidden Poisson rates (<MathFormula tex="\lambda_0, \lambda_1" />) per vocabulary word
                  without relevance labels is impractical. Robertson et al. (1994) noticed that the exact posterior
                  eliteness curve looks just like the simple rational function{' '}
                  <MathFormula tex="\frac{\text{tf}}{\text{tf} + k_1}" />, where <MathFormula tex="k_1" /> controls how
                  quickly extra repetitions level off—giving birth to <strong>Okapi BM25</strong>!
                </li>
              </ul>
            </>
          ),
          terms: ['Robertson–Sparck Jones (RSJ) Model', 'Eliteness Hypothesis'],
          references: [
            {
              label: 'The Probabilistic Relevance Framework: BM25 and Beyond',
              authors: 'Robertson, S. & Zaragoza, H.',
              venue: 'Foundations and Trends in Information Retrieval, 3(4), pp. 333–389',
              year: 2009,
            },
          ],
        },
        {
          id: 'check-tfidf-flaws',
          title: 'Diagnostic Check: TF-IDF Failure Modes & Eliteness',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.1.1',
          fragments: 0,
          takeaway:
            'Raw TF-IDF rewards unbounded single-term repetition and lacks pivoted length scaling, whereas probabilistic eliteness treats additional occurrences with rapidly diminishing marginal evidence.',
          visual: (
            <CheckQuestion
              scenario='A user searches for ["kubernetes", "ingress"]. Document X is a 180-word architectural note matching "kubernetes" 2 times and "ingress" 2 times. Document Y is a 2,400-word scraped error log mentioning "kubernetes" 40 times and "ingress" 0 times.'
              prompt="Why does raw TF-IDF mistakenly rank Document Y above Document X, and what probabilistic principle corrects this?"
              options={[
                {
                  id: 'a',
                  label: 'Raw TF-IDF divides by document frequency twice; RSJ normalizes every term to binary presence',
                  detail: 'Dropping term frequencies altogether ignores useful signal between 1 and 5 hits.',
                },
                {
                  id: 'b',
                  label: 'Linear TF lets 40x "kubernetes" overpower missing "ingress"; eliteness saturates marginal TF gains',
                  detail: 'After a few occurrences establish eliteness, extra repetitions yield diminishing weight.',
                },
                {
                  id: 'c',
                  label: 'Cosine TF-IDF ignores Inverse Document Frequency; RSJ removes IDF on documents longer than avgdl',
                  detail: 'Both TF-IDF and BM25 retain IDF as the primary global term rarity multiplier.',
                },
                {
                  id: 'd',
                  label: 'Raw TF-IDF uses Roaring Bitmaps instead of floats; RSJ fixes precision via 64-bit accumulators',
                  detail: 'Precision width does not alter the unbounded linear growth of tf(t, D).',
                },
              ]}
              correctId="b"
              explanation='Under linear TF-IDF, tf("kubernetes") = 40 contributes roughly 20x the weight of tf = 2, easily drowning out Document X matching both query terms. Under the 2-Poisson eliteness intuition (formalized by BM25), TF saturates rapidly so matching a second distinct query term ("ingress") outweighs spamming a single term 40 times.'
            />
          ),
          notes: (
            <p>
              This exact scenario motivates why production engines never expose raw linear TF-IDF on multi-term user
              queries. Even logarithmic sublinear scaling <code>1 + ln(tf)</code> still lacks length pivoting against{' '}
              <code>avgdl</code>.
            </p>
          ),
        },
      ],
    },
    {
      id: 'okapi-bm25-saturation-and-length-norm',
      number: '3.1.2',
      title: 'Okapi BM25: Saturation (k₁), Pivoted Normalization (b) & BM25F',
      depth: 'mechanism',
      summary:
        'Derive the exact Okapi BM25 (Best Matching 25) formula, visualize the k₁ saturation asymptote, implement pivoted length normalization (b) and Lucene’s non-negative IDF floor, and avoid the BM25F multi-field saturation bug.',
      prerequisites: ['Section 3.1.1 (TF-IDF failure modes, RSJ log-odds, Eliteness)'],
      terms: [
        'Okapi BM25 (Best Matching 25)',
        'Saturation Parameter k₁',
        'Pivoted Length Normalization (b)',
        'Lucene IDF Floor',
        'BM25F (Multi-Field BM25)',
      ],
      slides: [
        {
          id: 'bm25-formal-derivation',
          title: 'Deriving Okapi BM25 (Best Matching 25) Step by Step',
          subtitle: 'Combining Robertson–Sparck Jones IDF, rational TF saturation (k₁), and pivoted length B',
          tag: 'Mechanism · Formula Derivation',
          fragments: 0,
          takeaway:
            'BM25 caps single-term contribution at IDF(t) · (k₁ + 1), pivots document length dl around avgdl via b ∈ [0, 1], and evaluates to exactly IDF(t) when tf = 1 and dl = avgdl.',
          visual: (
            <Derivation
              title="Okapi BM25 (Best Matching 25) Scoring Formula"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Step 1 — Saturating Rational TF Approximation',
                  tex: 'w_{\\text{sat}}(\\text{tf}) = \\frac{\\text{tf} \\cdot (k_1 + 1)}{\\text{tf} + k_1}',
                  note: 'Here tf = tf(t, D) and k_1 = saturation parameter (default 1.2). Equals 1.0 when tf = 1, and approaches ceiling (k_1 + 1) as tf -> inf.',
                },
                {
                  label: 'Step 2 — Pivoted Document-Length Scaling Factor B',
                  tex: 'B = (1 - b) + b \\cdot \\frac{\\text{dl}}{\\text{avgdl}}, \\quad b \\in [0, 1]',
                  note: 'Here dl = doc token length, avgdl = corpus mean length, and b = length-norm strength (default 0.75). Long docs (dl > avgdl) raise k_1*B, demanding more hits.',
                },
                {
                  label: 'Step 3 — Combine Length-Adjusted TF with Non-Negative IDF',
                  tex: '\\text{BM25}(D, Q) = \\sum_{t \\in Q} \\text{IDF}(t) \\cdot \\frac{\\text{tf}(t, D) \\cdot (k_1 + 1)}{\\text{tf}(t, D) + k_1 \\cdot \\left(1 - b + b \\cdot \\frac{\\text{dl}}{\\text{avgdl}}\\right)}',
                  note: 'Worked check: tf=3, df=100, N=1000 (IDF=2.26), dl=200, avgdl=100, k1=1.2, b=0.75 => B=1.75 => 2.26 * (3*2.2)/(3+1.2*1.75) = 2.93.',
                },
                {
                  label: 'Step 4 — Check Global Per-Term Upper Bound (Crucial for WAND!)',
                  tex: '\\text{BM25}(t, D) < \\text{IDF}(t) \\cdot (k_1 + 1) \\quad \\forall\\, D',
                  note: 'Because TF weight strictly saturates below (k_1 + 1), every term has a finite upper bound U_t — enabling exact dynamic pruning in Topic 3.2!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through all 4 derivation steps with our worked numerical example (<MathFormula tex="\text{tf}=3" />,{' '}
                <MathFormula tex="\text{df}=100" />, <MathFormula tex="N=1000" />, <MathFormula tex="\text{dl}=200" />,{' '}
                <MathFormula tex="\text{avgdl}=100" />, <MathFormula tex="k_1=1.2" />, <MathFormula tex="b=0.75" />):
              </p>
              <ul>
                <li>
                  <strong>Step 1–2 (Saturation + Length Factor <MathFormula tex="B" />):</strong> Because the document is
                  twice the average length (<MathFormula tex="\text{dl}/\text{avgdl} = 2" />),{' '}
                  <MathFormula tex="B = (1 - 0.75) + 0.75 \cdot 2 = 1.75" />. That scales effective{' '}
                  <MathFormula tex="k_1 \cdot B = 1.2 \cdot 1.75 = 2.10" />—a 2× longer document needs 2× as many matches
                  just to earn the same TF weight!
                </li>
                <li>
                  <strong>Step 3–4 (Exact Score &amp; Upper Bound <MathFormula tex="U_t" />):</strong> Plugging in{' '}
                  <MathFormula tex="\text{IDF} = \ln(1 + 900.5/100.5) \approx 2.26" /> yields{' '}
                  <MathFormula tex="2.26 \times \frac{3 \times 2.2}{3 + 2.10} \approx 2.93" />. Notice that no matter how
                  large <code>tf</code> grows, the TF multiplier stays strictly below <MathFormula tex="k_1 + 1 = 2.2" />
                  —giving WAND and Block-Max WAND a tight finite upper bound <MathFormula tex="U_t" />!
                </li>
              </ul>
              <Callout kind="production" title="Why Lucene 8+ Dropped (k₁ + 1) From the Numerator">
                In Apache Lucene 8+, <code>BM25Similarity</code> omits the constant <code>(k1 + 1)</code> numerator
                factor, scoring <code>idf * tf / (tf + k1 * B)</code> so per-term weights normalize cleanly in{' '}
                <code>[0, idf)</code>. Note that for a fixed <code>k1</code> across all terms, multiplying every score
                by <code>1 / (k1 + 1)</code> preserves exact document ranking!
              </Callout>
            </>
          ),
          terms: ['Okapi BM25 (Best Matching 25)', 'Saturation Parameter k₁', 'Pivoted Length Normalization (b)'],
          references: [
            {
              label: 'Okapi at TREC-3',
              authors: 'Robertson, S. E., Walker, S., Jones, S., Hancock-Beaulieu, M. M., & Gatford, M.',
              venue: 'NIST Special Publication 500-225, pp. 109–126',
              year: 1995,
            },
          ],
        },
        {
          id: 'bm25-k1-saturation-curve',
          title: 'Visualizing k₁ Saturation: Controlling Diminishing Returns',
          subtitle: 'How k₁ tunes the transition between binary presence (k₁=0) and unbounded TF (k₁→∞)',
          tag: 'Mechanism · Saturation Geometry',
          fragments: 2,
          takeaway:
            'At dl = avgdl, tf = k₁ reaches exactly 50% of the asymptotic ceiling (k₁ + 1); typical text search uses k₁ ∈ [1.2, 2.0], while short titles or tweets often tune k₁ lower (0.4–0.9).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Bm25SaturationCurveSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Half-Saturation Meaning of k₁</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      When <MathFormula tex="\text{dl} = \text{avgdl}" /> (<MathFormula tex="B = 1" />), setting{' '}
                      <MathFormula tex="\text{tf} = k_1" /> yields{' '}
                      <MathFormula tex="\frac{k_1}{2k_1} (k_1+1) = \frac{1}{2}(k_1+1)" />. So{' '}
                      <strong>k₁ is literally the term count achieving 50% of maximum possible TF credit!</strong>
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Tuning k₁ Across Domains
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Short fields (product titles, queries) saturate fast (<MathFormula tex="k_1 \approx 0.5\text{--}0.9" />)
                      because repeating a word twice in a 6-word title is redundant. Long legal/code docs may raise{' '}
                      <MathFormula tex="k_1 \approx 1.5\text{--}2.0" />.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the four curves in the plot above from bottom to top to build intuition for the saturation knob{' '}
                <MathFormula tex="k_1" /> (assuming an average-length document where <MathFormula tex="B = 1.0" />):
              </p>
              <ul>
                <li>
                  <strong>Purple Flat Step (<MathFormula tex="k_1 = 0.0" />):</strong> Every term occurrence with{' '}
                  <MathFormula tex="\text{tf} \ge 1" /> jumps immediately to <code>1.0</code> and stops growing—pure
                  binary presence matching!
                </li>
                <li>
                  <strong>Green Sweet Spot (<MathFormula tex="k_1 = 1.2" />):</strong> A single hit (<MathFormula tex="\text{tf}=1" />)
                  scores <code>1.0</code>; at <MathFormula tex="\text{tf} = k_1 = 1.2" />, the curve sits at exactly half
                  of its horizontal asymptote (<MathFormula tex="k_1 + 1 = 2.2" />), and beyond{' '}
                  <MathFormula tex="\text{tf} = 10" /> extra repetitions barely move the needle.
                </li>
                <li>
                  <strong>Blue Curve (<MathFormula tex="k_1 = 2.0" />) vs. Red Dashed Line:</strong> Raising{' '}
                  <MathFormula tex="k_1" /> lets high-TF matches keep climbing toward <MathFormula tex="3.0" />. As{' '}
                  <MathFormula tex="k_1 \to \infty" />, <MathFormula tex="\frac{\text{tf}(k_1+1)}{\text{tf}+k_1 B} \to \frac{\text{tf}}{B}" />,
                  recovering the unbounded linear red line!
                </li>
              </ul>
            </>
          ),
          terms: ['Saturation Parameter k₁'],
        },
        {
          id: 'bm25-b-normalization-and-idf-floor',
          title: 'Pivoted Length Normalization (b) & The Lucene IDF Floor',
          subtitle: 'Implementing exact BM25 in Python without negative stopword scores or short-doc bias',
          tag: 'Mechanism · Reference Implementation',
          fragments: 0,
          takeaway:
            'Parameter b ∈ [0, 1] interpolates between no length penalty (b=0) and proportional scaling (b=1) pivoted at avgdl, while adding +1 inside Lucene’s IDF log prevents negative scores when df > N/2.',
          visual: (
            <CodeWalkthrough
              title="Exact Okapi BM25 with Lucene Non-Negative IDF Floor"
              filename="bm25_scorer.py"
              language="python"
              code={BM25_PYTHON_CODE}
              steps={[
                {
                  title: 'Lucene Non-Negative IDF Floor',
                  lines: [7, 8],
                  tag: 'IDF Guard',
                  explanation:
                    'Raw RSJ IDF = log((N - df + 0.5) / (df + 0.5)) turns NEGATIVE whenever df > N/2 (common words like "the" or domain stopwords like "error" in logs). Adding 1.0 inside log(1 + ...) guarantees IDF > 0 for every term.',
                },
                {
                  title: 'Pivoted Length Factor B',
                  lines: [10, 12],
                  tag: 'Length Norm',
                  explanation:
                    'Pivots around dl / avgdl: at average length, B = 1.0 regardless of b. Setting b = 0 disables length normalization (useful for fixed-length chunks); b = 0.75 penalizes bloated docs gently without crushing long multi-topic articles.',
                },
                {
                  title: 'Quantized Length Norms in Production',
                  lines: [14, 16],
                  tag: 'Storage Tradeoff',
                  explanation:
                    'Instead of storing a 4-byte float dl per doc, Lucene 7+ quantizes document length into a single 1-byte SmallFloat norm (4-bit mantissa, 4-bit exponent) kept in Random-Access Memory (RAM)—cutting memory 4x with negligible Normalized Discounted Cumulative Gain (NDCG) impact.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through the three highlighted regions of <code>bm25_scorer.py</code> above—each solves a real
                production failure mode:
              </p>
              <ul>
                <li>
                  <strong>Lines 7–8 (Non-Negative IDF Floor):</strong> Raw RSJ IDF turns <em>negative</em> whenever a
                  term appears in more than half of the corpus (<MathFormula tex="\text{df} &gt; N/2" />), such as{' '}
                  <code>&quot;error&quot;</code> in a crash-log index! Negative IDF would push documents{' '}
                  <em>containing</em> the query word below documents missing it, and would break WAND pruning. Adding{' '}
                  <code>1.0</code> inside <code>math.log(1.0 + ...)</code> guarantees <MathFormula tex="\text{IDF} &gt; 0" />.
                </li>
                <li>
                  <strong>Lines 10–12 (Pivoted Length <MathFormula tex="B" />):</strong> Setting <MathFormula tex="b = 0" />{' '}
                  sets <code>norm = 1.0</code> (ignoring length completely, useful for uniform fixed-size RAG chunks);{' '}
                  <MathFormula tex="b = 0.75" /> gently discounts bloated documents relative to <code>avgdl</code>.
                </li>
                <li>
                  <strong>Lines 14–16 (1-Byte Quantized Norms):</strong> Lucene packs each document&apos;s length into a
                  single 1-byte <code>SmallFloat</code> in RAM—cutting memory 4× with virtually zero ranking loss.
                </li>
              </ul>
              <Callout kind="invariant" title="Monotonic Non-Negativity for Dynamic Pruning">
                WAND and Block-Max WAND assume every term posting contributes a non-negative score{' '}
                <MathFormula tex="s(t, D) \ge 0" />. Lucene&apos;s{' '}
                <MathFormula tex="\ln(1 + \frac{N - \text{df} + 0.5}{\text{df} + 0.5}) > 0" /> guarantees strict
                monotonicity so adding more matching query terms never lowers a document&apos;s upper bound.
              </Callout>
            </>
          ),
          terms: ['Pivoted Length Normalization (b)', 'Lucene IDF Floor'],
        },
        {
          id: 'bm25f-multifield-pitfall',
          title: 'Multi-Field Ranking: Why BM25F Combines Before Saturation',
          subtitle: 'Ranking structured records (title, anchor text, body) without breaking diminishing returns',
          tag: 'Mechanism · Structured Documents',
          fragments: 2,
          takeaway:
            'Never sum separate per-field BM25 scores: BM25F normalizes each field by its own (b_f, avgdl_f), takes the weighted sum tf̃, and applies k₁ saturation exactly once.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Bm25fFieldCombineSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Why Naive Per-Field BM25 Over-Scores
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If a product page repeats <code>&quot;nike&quot;</code> once in <code>title</code>,{' '}
                      <code>url</code>, <code>h1</code>, and <code>body</code>, naive linear combination adds 4
                      separate saturated BM25 bonuses—effectively multiplying <MathFormula tex="k_1 + 1" /> by 4!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. BM25F Preserves Eliteness Across Fields
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Best Matching 25 with Fields (BM25F)</strong> combines each field <MathFormula tex="f" />{' '}
                      using field weight <MathFormula tex="w_f" /> and field length norm{' '}
                      <MathFormula tex="(1 - b_f + b_f \cdot \text{dl}_f/\text{avgdl}_f)" /> into one pseudo-frequency{' '}
                      <MathFormula tex="\tilde{\text{tf}}" />, then applies <MathFormula tex="k_1" /> saturation once!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare the red anti-pattern box on the left against the green BM25F box on the right to see why field
                combination order matters:
              </p>
              <ul>
                <li>
                  <strong>Left (Anti-Pattern):</strong> If you compute separate BM25 scores for <code>title</code>,{' '}
                  <code>url</code>, <code>h1</code>, and <code>body</code> and add them up, seeing{' '}
                  <code>&quot;nike&quot;</code> once in 4 fields bypasses saturation and collects 4× the single-term
                  saturation bonus—letting a mediocre 4-field repeat beat a page matching every query word!
                </li>
                <li>
                  <strong>Right (BM25F):</strong> First normalize each field&apos;s raw count{' '}
                  <MathFormula tex="\text{tf}(t, D_f)" /> by that field&apos;s own length ratio (<MathFormula tex="b_f, \text{dl}_f, \text{avgdl}_f" />),
                  weight by <MathFormula tex="w_f" /> (e.g., <MathFormula tex="w_{\text{title}} = 3" />), sum into a
                  single pseudo-frequency <MathFormula tex="\tilde{\text{tf}}" />, and saturate <em>once</em>.
                  Elasticsearch&apos;s <code>combined_fields</code> and Vespa&apos;s native rank profile implement this
                  directly.
                </li>
              </ul>
            </>
          ),
          terms: ['BM25F (Multi-Field BM25)'],
          references: [
            {
              label: 'The Probabilistic Relevance Framework: BM25 and Beyond',
              authors: 'Robertson, S. & Zaragoza, H.',
              venue: 'Foundations and Trends in Information Retrieval, 3(4), Section 5 (BM25F)',
              year: 2009,
            },
          ],
        },
        {
          id: 'check-bm25-parameters',
          title: 'Diagnostic Check: BM25 Saturation (k₁), Normalization (b) & BM25F',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 3.1.2',
          fragments: 0,
          takeaway:
            'Setting b = 0 disables length normalization, k₁ caps per-term TF weight below (k₁ + 1), and BM25F must combine normalized field counts BEFORE applying saturation.',
          visual: (
            <CheckQuestion
              scenario="An e-commerce search team sets BM25 k₁ = 1.2, b = 0.75 across products with avgdl = 40 words. A 40-word product description matches query term t once (tf = 1), while a spammy 40-word competitor repeats t 200 times (tf = 200). Both have identical IDF(t) = 3.0."
              prompt="Using standard Okapi BM25, approximately how much higher is the tf = 200 spam score than the tf = 1 score?"
              options={[
                {
                  id: 'a',
                  label: 'Roughly 200x higher, because BM25 scales linearly with raw term frequency until b = 1.0',
                  detail: 'Only raw TF-IDF scales linearly; BM25 uses rational saturation governed by k₁.',
                },
                {
                  id: 'b',
                  label: 'Exactly 1.0x (identical score), because k₁ = 1.2 collapses all tf >= 1 to binary',
                  detail: 'Binary collapse only happens when k₁ = 0.0, not when k₁ = 1.2.',
                },
                {
                  id: 'c',
                  label: 'Roughly 6.6x higher, because log(200) scales logarithmically without an asymptote',
                  detail: 'Sublinear log TF has no finite upper bound, unlike BM25 saturation.',
                },
                {
                  id: 'd',
                  label: 'At most 2.2x higher, because TF weight starts at 1.0 and saturates below k₁ + 1 = 2.2',
                  detail: 'At dl = avgdl, tf = 1 gives weight 1.0 while tf = 200 gives 200*2.2 / 201.2 ≈ 2.19.',
                },
              ]}
              correctId="d"
              explanation="At dl = avgdl (so B = 1.0), tf = 1 yields (1 * 2.2) / (1 + 1.2) = 1.00 (score 3.00). At tf = 200, BM25 yields (200 * 2.2) / (200 + 1.2) = 2.187 < k₁ + 1 = 2.20 (score 6.56). Repeating a word 200 times buys at most a 2.2x boost—never 200x!"
            />
          ),
          notes: (
            <p>
              This exact bounded ceiling <MathFormula tex="\text{IDF}(t) \cdot (k_1 + 1)" /> is the mathematical anchor
              for Topic 3.2: without a tight per-term ceiling, WAND could never skip posting blocks safely!
            </p>
          ),
        },
      ],
    },
  ],
};
