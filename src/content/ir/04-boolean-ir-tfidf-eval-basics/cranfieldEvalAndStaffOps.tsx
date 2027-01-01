import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  StateTrace,
} from '@/primitives';
import { BooleanTfidfEvalLab } from './labs/BooleanTfidfEvalLab';

function CranfieldConfusionSvg() {
  return (
    <svg
      viewBox="0 0 840 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Cranfield evaluation triad combining Corpus, Queries, and qrels judgments with the 2x2 Retrieval Confusion Matrix for Precision, Recall, and F1"
    >
      <rect x="10" y="10" width="820" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="26" y="33" fontSize="11.6" fontWeight="700" fill="var(--text)">
        The Cranfield Test Collection &amp; Retrieval Confusion Matrix
      </text>

      {/* Left: Cranfield Triad */}
      <rect x="24" y="48" width="330" height="160" rx="8" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="40" y="70" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        1. Cranfield Paradigm (Cleverdon 1967)
      </text>
      <rect x="40" y="84" width="298" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="52" y="103" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        Corpus D + Information Needs (Queries Q)
      </text>
      <rect x="40" y="122" width="298" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="52" y="141" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        Query Relevance Judgments (qrels):
      </text>
      <text x="40" y="172" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Binary: &#123;0, 1&#125;  |  Graded: &#123;0, 1, 2, 3&#125;
      </text>
      <text x="40" y="192" fontSize="9.2" fill="var(--text-muted)">
        0=Irrel, 1=Marginal, 2=Rel, 3=Gold Exact
      </text>

      {/* Right: 2x2 Matrix */}
      <rect x="372" y="48" width="444" height="160" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="388" y="70" fontSize="10.8" fontWeight="700" fill="var(--text)">
        2. Binary Confusion Matrix (TP, FP, FN, TN)
      </text>

      <text x="576" y="92" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">Relevant</text>
      <text x="726" y="92" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">Non-Relevant</text>

      <text x="388" y="126" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">Retrieved</text>
      <rect x="510" y="102" width="132" height="40" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="576" y="120" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">True Pos (TP)</text>
      <text x="576" y="135" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">P = TP/(TP+FP)</text>

      <rect x="660" y="102" width="136" height="40" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="728" y="120" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">False Pos (FP)</text>
      <text x="728" y="135" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">False Alarms</text>

      <text x="388" y="176" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">Not Retr.</text>
      <rect x="510" y="152" width="132" height="40" rx="5" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="576" y="170" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">False Neg (FN)</text>
      <text x="576" y="185" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">R = TP/(TP+FN)</text>

      <rect x="660" y="152" width="136" height="40" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="728" y="170" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">True Neg (TN)</text>
      <text x="728" y="185" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">Huge in IR (~99.9%)</text>
    </svg>
  );
}

function UnjudgedPoolingSvg() {
  return (
    <svg
      viewBox="0 0 840 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Cranfield depth-k pooling bias treating unjudged documents from new retrievers as zero versus bpref evaluating strictly over judged pairs"
    >
      <rect x="10" y="10" width="820" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="26" y="33" fontSize="11.5" fontWeight="700" fill="var(--text)">
        The Unjudged Document Trap: Pooling Bias vs. bpref &amp; LLM-as-a-Judge
      </text>

      <rect x="24" y="48" width="386" height="154" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="40" y="69" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        1. Depth-k Pooling Blind Spot
      </text>
      <text x="40" y="92" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        Old qrels pool: judged top-50 from BM25 / VSM only
      </text>
      <text x="40" y="112" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        New SPLADE/Neural model retrieves unpooled synonyms
      </text>
      <rect x="40" y="126" width="354" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="54" y="146" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        Naive MAP / NDCG@10 assumes unjudged == rel 0!
      </text>
      <text x="54" y="165" fontSize="9.3" fill="var(--text-secondary)">
        Better new retrievers falsely score LOWER than old baselines.
      </text>

      <rect x="430" y="48" width="386" height="154" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="446" y="69" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        2. Binary Preference (bpref) &amp; 2024–2026 SOTA
      </text>
      <text x="446" y="92" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--ok)">
        bpref drops unjudged docs, comparing ONLY judged pairs
      </text>
      <text x="446" y="112" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text)">
        Stable down to ~10% judgment completeness!
      </text>
      <rect x="446" y="126" width="354" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="460" y="146" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--purple)">
        2024–2026: LLM-as-a-Judge fills unjudged qrels (0–3)
      </text>
      <text x="460" y="165" fontSize="9.3" fill="var(--text-secondary)">
        Must calibrate against human gold labels &amp; swap prompt order.
      </text>
    </svg>
  );
}

function InterleavingPositionBiasSvg() {
  return (
    <svg
      viewBox="0 0 840 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Search Engine Results Page position bias versus coin-flip Team-Draft Interleaving comparing Ranker A and Ranker B on the same user screen"
    >
      <rect x="10" y="10" width="820" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="26" y="33" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Online Evaluation: Eliminating SERP Position Bias via Team-Draft Interleaving
      </text>

      {/* Left: Position Bias */}
      <rect x="24" y="48" width="276" height="160" rx="8" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="40" y="70" fontSize="10.6" fontWeight="700" fill="var(--warn)">
        Position Bias in Raw CTR
      </text>
      {[
        { r: 'Slot #1', pct: '32% CTR', w: 156 },
        { r: 'Slot #2', pct: '16% CTR', w: 84 },
        { r: 'Slot #3', pct: '9% CTR', w: 48 },
        { r: 'Slot #4', pct: '5% CTR', w: 28 },
      ].map((row, idx) => (
        <g key={row.r}>
          <text x="40" y={98 + idx * 24} fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">{row.r}</text>
          <rect x="94" y={87 + idx * 24} width={row.w} height="13" rx="3" fill="var(--warn)" />
          <text x={102 + row.w} y={98 + idx * 24} fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">{row.pct}</text>
        </g>
      ))}
      <text x="40" y="196" fontSize="9.2" fill="var(--text-muted)">Users scan top-down regardless of quality</text>

      {/* Right: Team Draft Interleaving */}
      <rect x="318" y="48" width="498" height="160" rx="8" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="334" y="70" fontSize="10.6" fontWeight="700" fill="var(--accent)">
        Team-Draft Interleaving (Coin Flip -&gt; Shared SERP)
      </text>

      <rect x="334" y="84" width="128" height="106" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="346" y="102" fontSize="9.6" fontWeight="700" fill="var(--accent)">Ranker A</text>
      <text x="346" y="122" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">1. d10 (picked)</text>
      <text x="346" y="140" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">2. d42 (skipped)</text>
      <text x="346" y="158" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">3. d77 (picked)</text>

      <rect x="478" y="84" width="128" height="106" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="490" y="102" fontSize="9.6" fontWeight="700" fill="var(--ok)">Ranker B</text>
      <text x="490" y="122" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">1. d42 (picked)</text>
      <text x="490" y="140" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">2. d10 (dup!)</text>
      <text x="490" y="158" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">3. d88 (picked)</text>

      <rect x="622" y="84" width="178" height="106" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="634" y="102" fontSize="9.6" fontWeight="700" fill="var(--ok)">Shared User SERP</text>
      <text x="634" y="122" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--accent)">1. d10 -&gt; Team A</text>
      <text x="634" y="140" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--ok)">2. d42 -&gt; Team B</text>
      <text x="634" y="158" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--accent)">3. d77 -&gt; Team A</text>
      <text x="634" y="176" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--ok)">4. d88 -&gt; Team B</text>
    </svg>
  );
}

export const cranfieldEvalAndStaffOpsTopic: Topic = {
  id: 'cranfield-eval-and-staff-ops',
  number: '1.2',
  title: 'Cranfield Evaluation Metrics, Offline Traps & Staff Operations',
  summary:
    'Measure retrieval quality from binary Precision/Recall/F1 and Precision-Recall curves to Mean Average Precision (MAP), Mean Reciprocal Rank (MRR), and NDCG@K; avoid unjudged-document traps (bpref), position bias (Team-Draft Interleaving), and debug production Lucene with explain=true.',
  status: 'ready',
  sections: [
    {
      id: 'cranfield-metrics-map-and-ndcg',
      number: '1.2.1',
      title: 'Cranfield Evaluation: Precision–Recall, MAP, MRR & NDCG@K',
      depth: 'mechanism',
      summary:
        'Build offline retrieval benchmarks using the Cranfield paradigm, avoid the Accuracy trap with Precision, Recall, and F1, trace interpolated Precision-Recall curves and MAP/MRR, and derive graded NDCG@K.',
      prerequisites: ['Section 1.1.2 (Ranked Retrieval Scores)'],
      terms: [
        'Cranfield Paradigm & qrels',
        'Precision, Recall & F1 Harmonic Mean',
        'Mean Average Precision (MAP)',
        'Mean Reciprocal Rank (MRR)',
        'Normalized Discounted Cumulative Gain (NDCG@K)',
      ],
      slides: [
        {
          id: 'ir04-eval-three-doc-onramp',
          title: 'Measuring Search Quality: Hand-Computed Precision, Recall & NDCG@3',
          subtitle:
            'Why raw Accuracy lies when 99.9% of documents are irrelevant, and how rank-aware metrics grade a 3-result list by hand',
          tag: 'Concept · Evaluation On-Ramp',
          fragments: 2,
          takeaway:
            'Accuracy is useless when non-relevant docs dominate; Precision/Recall measure set purity and coverage, while NDCG@K grades both relevance tier (0..3) and rank position.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <StateTrace
                title='Hand Trace on 3 Results for "search index" (2 Total Relevant Docs in Corpus: Doc 1 rel=3, Doc 2 rel=2; Doc 3 rel=0)'
                columns={['Metric', 'Hand Calculation (Ranker Output: [Doc 1, Doc 3, Doc 2])', 'Value']}
                steps={[
                  {
                    label: '1. Accuracy Trap',
                    summary: 'Suppose the corpus actually has 1,000,000 docs and only 10 are relevant. Returning ZERO results gets 999,990 / 1,000,000 right!',
                    status: 'fault',
                    state: {
                      'Naive Accuracy': '(0 + 999,990) / 1,000,000 = 99.999% (worthless!)',
                      'True Positives (TP)': '0 relevant hits returned',
                    },
                  },
                  {
                    label: '2. Precision & Recall',
                    summary: 'Precision@3 = relevant hits in top 3 divided by 3; Recall@3 = relevant hits returned divided by total relevant docs in corpus (2).',
                    state: {
                      'Precision@3 (P)': '2 hits (Doc 1, Doc 2) / 3 shown = 0.667',
                      'Recall@3 (R)': '2 hits found / 2 total relevant = 1.000',
                      'F1 Harmonic Mean': '2 * P * R / (P + R) = 2 * 0.667 * 1.0 / 1.667 = 0.800',
                    },
                  },
                  {
                    label: '3. DCG@3 (Graded Order)',
                    summary: 'Assign gain = 2^rel - 1 (rel=3->7, rel=2->3, rel=0->0) and divide by rank discount log2(i + 1).',
                    status: 'ok',
                    state: {
                      'Rank 1 (Doc 1, rel=3)': '7 / log2(1+1) = 7 / 1.000 = 7.000',
                      'Rank 2 (Doc 3, rel=0)': '0 / log2(2+1) = 0 / 1.585 = 0.000',
                      'Rank 3 (Doc 2, rel=2)': '3 / log2(3+1) = 3 / 2.000 = 1.500 -> DCG@3 = 8.500',
                    },
                  },
                  {
                    label: '4. Ideal IDCG@3 -> NDCG@3',
                    summary: 'Ideal ranking puts Doc 1 (#1) and Doc 2 (#2) ahead of Doc 3 (#3): IDCG@3 = 7/1 + 3/1.585 = 8.893.',
                    status: 'ok',
                    state: {
                      'Ideal Order [Doc 1, Doc 2, Doc 3]': 'IDCG@3 = 7.000 + 1.893 + 0 = 8.893',
                      'NDCG@3 = DCG@3 / IDCG@3': '8.500 / 8.893 = 0.956 (penalizes Doc 3 at rank 2!)',
                    },
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">Why Precision@3 Cannot Tell Order Apart</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      If a worse ranker swaps results to <code>[Doc 3 (rel=0), Doc 2 (rel=2), Doc 1 (rel=3)]</code>,{' '}
                      <code>Precision@3</code> stays <code>0.667</code>—even though the irrelevant doc sits at rank #1!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      How NDCG@3 Exposes That Swap
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Putting <code>Doc 3</code> at #1 drops <code>DCG@3</code> to{' '}
                      <MathFormula tex="0 + 3/1.585 + 7/2 = 5.393" />, crashing <code>NDCG@3</code> from{' '}
                      <code>0.956</code> down to <code>0.606</code>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Before memorizing formulas, trace this concrete 3-result example by hand. Suppose a search engine returns{' '}
                <code>[Doc 1, Doc 3, Doc 2]</code> at ranks 1, 2, and 3, where human raters graded{' '}
                <code>Doc 1 = 3</code> (exact gold match), <code>Doc 2 = 2</code> (good match), and{' '}
                <code>Doc 3 = 0</code> (off-topic).
              </p>
              <ul>
                <li>
                  <strong>Why Accuracy fails (Step 1):</strong> In web or enterprise search, 99.99% of documents are
                  irrelevant. Returning an empty page gets 99.999% Accuracy because <em>True Negatives</em> drown
                  everything else—so IR drops True Negatives and measures <strong>Precision</strong> and{' '}
                  <strong>Recall</strong> instead (Step 2).
                </li>
                <li>
                  <strong>Why set metrics miss rank order (Steps 3–4):</strong> Precision@3 and Recall@3 ignore whether
                  the off-topic <code>Doc 3</code> appeared at rank 1 or rank 3. <strong>NDCG@3</strong> fixes this by
                  turning each grade <MathFormula tex="\text{rel}_i" /> into exponential gain{' '}
                  <MathFormula tex="2^{\text{rel}_i} - 1" />, dividing by <MathFormula tex="\log_2(i+1)" /> so deep ranks
                  count less, and dividing by the best possible score (<MathFormula tex="\text{IDCG@3}" />) so{' '}
                  <MathFormula tex="1.0" /> always means &quot;perfect ordering.&quot;
                </li>
              </ul>
            </>
          ),
          terms: ['Precision, Recall & F1 Harmonic Mean', 'Normalized Discounted Cumulative Gain (NDCG@K)'],
        },
        {
          id: 'ir04-cranfield-confusion-f1',
          title: 'Cranfield Collections, Binary vs. Graded qrels & Precision / Recall / F1',
          subtitle:
            'Why raw Accuracy is useless when 99.9% of documents are True Negatives (TN), and why F1 uses the harmonic mean instead of arithmetic mean',
          tag: 'Concept -> Mechanism · Eval',
          fragments: 2,
          takeaway:
            'In Information Retrieval, True Negatives dwarf hits 1,000:1, making Accuracy meaningless; Precision, Recall, and their harmonic mean F1 force a ranker to achieve both.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CranfieldConfusionSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Precision, Recall &amp; The Accuracy Trap</div>
                    <MathFormula
                      tex="P = \frac{TP}{TP + FP}, \qquad R = \frac{TP}{TP + FN}"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Here <MathFormula tex="TP" /> = relevant retrieved, <MathFormula tex="FP" /> = irrelevant retrieved,{' '}
                      <MathFormula tex="FN" /> = relevant missed, <MathFormula tex="P" /> = Precision (hit purity),{' '}
                      <MathFormula tex="R" /> = Recall (relevant coverage). Returning 0 of 10 relevant docs in 1M docs gets
                      99.999% Accuracy!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why F1 Uses Harmonic Mean
                    </div>
                    <MathFormula
                      tex="F_1 = \frac{2PR}{P + R}, \qquad F_\beta = \frac{(1 + \beta^2)PR}{\beta^2 P + R}"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Where <MathFormula tex="\beta" /> weights Recall vs. Precision (<MathFormula tex="\beta=1" /> is
                      balanced <MathFormula tex="F_1" />). Returning all docs gives <MathFormula tex="R=1, P=0.0001" />:
                      arithmetic mean = <code>0.50</code>, while harmonic <MathFormula tex="F_1=0.0002" /> exposes the
                      collapse!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the two halves of the diagram above to see how IR standardized offline testing:
              </p>
              <ul>
                <li>
                  <strong>Left Panel (The Cranfield Triad):</strong> Cyril Cleverdon&apos;s 1967 Cranfield paradigm
                  evaluates any search engine reproducibly using three fixed artifacts: a document <strong>Corpus</strong>,
                  a set of test <strong>Queries</strong>, and human-labeled <strong>Query Relevance Judgments (qrels)</strong>{' '}
                  (either binary <code>0/1</code> or graded <code>0..3</code>).
                </li>
                <li>
                  <strong>Right Panel (Confusion Matrix &amp; Harmonic Mean):</strong> Notice the bottom-right cell{' '}
                  <code>True Negatives (TN)</code> (~99.9% of the corpus). Neither Precision{' '}
                  <MathFormula tex="P = TP/(TP+FP)" /> nor Recall <MathFormula tex="R = TP/(TP+FN)" /> uses{' '}
                  <code>TN</code>. Combining them with the <em>harmonic mean</em> (<MathFormula tex="F_1" />) guarantees
                  that cheating on either metric (e.g., returning the entire corpus for 100% Recall) pulls the combined
                  score toward zero. When recall dominates (legal e-discovery, patent search), use{' '}
                  <MathFormula tex="F_2" /> (<MathFormula tex="\beta = 2" />), weighting Recall <MathFormula tex="2^2 = 4\times" />{' '}
                  Precision.
                </li>
              </ul>
            </>
          ),
          terms: ['Cranfield Paradigm & qrels', 'Precision, Recall & F1 Harmonic Mean'],
          references: [
            {
              label: 'The Cranfield Tests on Index Language Devices',
              authors: 'Cleverdon, C.',
              venue: 'Aslib Proceedings, 19(6), pp. 173–194',
              year: 1967,
            },
            {
              label: 'Introduction to Information Retrieval (Ch. 8: Evaluation in Information Retrieval)',
              authors: 'Manning, C. D., Raghavan, P., & Schütze, H.',
              venue: 'Cambridge University Press',
              year: 2008,
            },
          ],
        },
        {
          id: 'ir04-pr-curve-map-mrr',
          title: 'Rank-Aware Binary Metrics: Precision–Recall Curve, MAP & MRR',
          subtitle:
            'Summarizing an entire ranked list via 11-point interpolated Precision–Recall curves, Mean Average Precision (MAP), and Mean Reciprocal Rank (MRR)',
          tag: 'Mechanism · Ranked Eval',
          fragments: 0,
          takeaway:
            'Average Precision (AP) averages Precision@k strictly at relevant hit ranks and divides by total relevant docs |R_q|, penalizing every missed relevant document as 0.',
          visual: (
            <StateTrace
              title="Worked Average Precision (AP) & 11-Point Precision–Recall (P–R) Trace: |R_q| = 4 relevant docs; hits at ranks 1, 3, 6 (4th missed!)"
              columns={['Metric / Rank', 'Calculation', 'Interpretation']}
              steps={[
                {
                  label: 'Rank 1 (Hit R1)',
                  summary: '1st relevant doc at rank 1 -> Precision@1 = 1/1 = 1.000, Recall = 1/4 = 0.25.',
                  status: 'ok',
                  state: {
                    'Precision@1': '1 / 1 = 1.000',
                    'Recall': '1 / 4 = 0.250',
                    'P_interp(0.0..0.25)': 'max P(r >= 0.25) = 1.000',
                    'AP running sum': '1.000',
                  },
                },
                {
                  label: 'Rank 2 (Miss)',
                  summary: 'Non-relevant doc at rank 2 -> Precision drops to 1/2 = 0.500; NOT added to AP numerator.',
                  state: {
                    'Precision@2': '1 / 2 = 0.500',
                    'Recall': '1 / 4 = 0.250 (unchanged)',
                    'P_interp': 'Unchanged',
                    'AP running sum': '1.000 (skip miss)',
                  },
                },
                {
                  label: 'Rank 3 (Hit R2)',
                  summary: '2nd relevant doc at rank 3 -> Precision@3 = 2/3 = 0.667, Recall = 2/4 = 0.50.',
                  status: 'ok',
                  state: {
                    'Precision@3': '2 / 3 = 0.667',
                    'Recall': '2 / 4 = 0.500',
                    'P_interp(0.3..0.5)': 'max P(r >= 0.50) = 0.667 (sawtooth smoothed!)',
                    'AP running sum': '1.000 + 0.667 = 1.667',
                  },
                },
                {
                  label: 'Rank 6 (Hit R3) & Final AP',
                  summary: '3rd relevant doc at rank 6 -> Precision@6 = 3/6 = 0.500. R4 missed -> adds 0! Divide by |R_q|=4.',
                  status: 'ok',
                  state: {
                    'Precision@6': '3 / 6 = 0.500 (Recall = 0.750)',
                    'Missed R4': 'Contributes 0.000 to numerator',
                    'AP (this query)': '(1.000 + 0.667 + 0.500 + 0) / 4 = 0.542',
                    'Reciprocal Rank (RR)': '1 / rank_1 = 1 / 1 = 1.000 (MRR averages over Q)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk down the 4 rows in the <code>StateTrace</code> above—every number reveals a critical design rule of
                binary rank evaluation:
              </p>
              <ul>
                <li>
                  <strong>Rows 1–3 (How <code>AP</code> Accumulates):</strong> At Rank 1 (Hit 1), Precision is{' '}
                  <code>1/1 = 1.000</code>. At Rank 2 (Miss), Precision drops to <code>1/2 = 0.500</code>, and we{' '}
                  <em>skip</em> adding it to the numerator. At Rank 3 (Hit 2), Precision is <code>2/3 = 0.667</code>, so
                  the running sum becomes <code>1.667</code>.
                </li>
                <li>
                  <strong>Row 4 (The <code>|R_q|</code> Denominator Trap):</strong> Hit 3 arrives at Rank 6 (
                  <code>3/6 = 0.500</code>), while the 4th relevant document was missed completely. Average Precision (
                  <code>AP</code>) adds <code>0</code> for that missed doc and divides by total judged relevant docs{' '}
                  <MathFormula tex="|R_q| = 4" />—yielding <code>0.542</code>. Never divide only by retrieved hits (3), or
                  returning 1 good doc would falsely score <code>1.0</code>!
                </li>
                <li>
                  <strong>11-Point P–R &amp; MRR:</strong> Interpolated precision{' '}
                  <MathFormula tex="P_{\text{interp}}(r) = \max_{r' \ge r} P(r')" /> smooths sawtooth dips across recall
                  ticks <MathFormula tex="0.0..1.0" />, whereas <strong>Mean Reciprocal Rank (MRR)</strong>{' '}
                  <MathFormula tex="\frac{1}{|Q|}\sum 1/\text{rank}_1" /> looks <em>only</em> at the first relevant hit
                  (<MathFormula tex="\text{rank}_1" />)—ideal for navigational queries, blind to recall below rank 1.
                </li>
              </ul>
            </>
          ),
          terms: ['Mean Average Precision (MAP)', 'Mean Reciprocal Rank (MRR)'],
        },
        {
          id: 'ir04-ndcg-worked-derivation',
          title: 'Graded Relevance: Normalized Discounted Cumulative Gain (NDCG@K)',
          subtitle:
            'Rewarding gold hits (rel=3) exponentially while discounting deep ranks logarithmically against the Ideal ranking',
          tag: 'Formal Derivation · NDCG@K',
          fragments: 0,
          takeaway:
            'NDCG@K = DCG@K / IDCG@K maps graded relevance (0–3) across heterogeneous queries onto [0, 1] using exponential gain 2^rel - 1 and logarithmic discount log2(i + 1).',
          visual: (
            <Derivation
              title="Worked NDCG@4 Derivation (Järvelin & Kekäläinen 2002)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Exponential Relevance Gain (rel in {0, 1, 2, 3})',
                  tex: '\\text{gain}(i) = 2^{\\text{rel}_i} - 1 \\implies \\{0,\\; 1,\\; 3,\\; 7\\}',
                  note: 'Gold exact docs (rel=3) earn 7x the gain of marginal docs (rel=1), emphasizing top-tier answer quality.',
                },
                {
                  label: 'Discounted Cumulative Gain (DCG@4) for Output [3, 0, 2, 1]',
                  tex: '\\text{DCG@4} = \\sum_{i=1}^{4} \\frac{2^{\\text{rel}_i} - 1}{\\log_2(i+1)} = \\frac{7}{1} + \\frac{0}{1.585} + \\frac{3}{2} + \\frac{1}{2.322} = 8.931',
                  note: 'Denominator log2(i+1) starts at log2(2) = 1 at rank 1, softly penalizing relevant results buried down the page.',
                },
                {
                  label: 'Ideal DCG (IDCG@4) from Sorted Truth [3, 2, 1, 0]',
                  tex: '\\text{IDCG@4} = \\frac{7}{\\log_2(2)} + \\frac{3}{\\log_2(3)} + \\frac{1}{\\log_2(4)} + 0 = 7 + 1.893 + 0.500 = 9.393',
                  note: 'Sort all judged documents for the query in descending relevance order and take top-K.',
                },
                {
                  label: 'Normalize Across Queries (NDCG@4)',
                  tex: '\\text{NDCG@4} = \\frac{\\text{DCG@4}}{\\text{IDCG@4}} = \\frac{8.931}{9.393} = 0.951 \\in [0, 1]',
                  note: 'Normalizing by IDCG@K ensures a query with only 1 relevant document can still score 1.000—making mean NDCG fair!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through all 4 derivation steps above and verify every symbol on the worked example{' '}
                <code>[3, 0, 2, 1]</code>:
              </p>
              <ul>
                <li>
                  <strong>Step 1 (Exponential Gain <MathFormula tex="2^{\text{rel}_i} - 1" />):</strong> Here{' '}
                  <MathFormula tex="\text{rel}_i \in \{0, 1, 2, 3\}" /> is the human relevance grade at rank{' '}
                  <MathFormula tex="i" />. An exact gold doc (<MathFormula tex="\text{rel}=3" />) earns gain{' '}
                  <MathFormula tex="2^3 - 1 = 7" />, which is 7× a marginal hit (<MathFormula tex="\text{rel}=1" />).
                </li>
                <li>
                  <strong>Steps 2–3 (Logarithmic Discount <MathFormula tex="\log_2(i+1)" /> &amp; Ideal Sort):</strong>{' '}
                  Discounted Cumulative Gain (<code>DCG@4</code>) divides each position&apos;s gain by{' '}
                  <MathFormula tex="\log_2(i+1)" /> (so rank <MathFormula tex="i=1" /> has discount{' '}
                  <MathFormula tex="\log_2(2)=1" />, rank 2 has <MathFormula tex="1.585" />, rank 3 has{' '}
                  <MathFormula tex="2" />). Sorting all judged docs in descending relevance (<code>[3, 2, 1, 0]</code>)
                  gives the maximum achievable <strong>Ideal DCG (<code>IDCG@4</code>)</strong> = <code>9.393</code>.
                </li>
                <li>
                  <strong>Step 4 (Cross-Query Fairness):</strong> Dividing <code>8.931 / 9.393 = 0.951</code> maps every
                  query onto <MathFormula tex="[0, 1]" /> so queries with 1 relevant doc and queries with 20 relevant
                  docs can be averaged fairly across a benchmark.
                </li>
              </ul>
            </>
          ),
          terms: ['Normalized Discounted Cumulative Gain (NDCG@K)'],
          references: [
            {
              label: 'Cumulated Gain-Based Evaluation of IR Techniques',
              authors: 'Järvelin, K., & Kekäläinen, J.',
              venue: 'ACM Transactions on Information Systems (TOIS), 20(4), pp. 422–446',
              year: 2002,
            },
          ],
        },
        {
          id: 'ir04-check-map-ndcg',
          title: 'Diagnostic Check: MAP Denominator & NDCG@K Sensitivity',
          subtitle: 'Predict -> Observe -> Explain',
          tag: 'Retrieval Check · Section 1.2.1',
          fragments: 0,
          takeaway:
            'Average Precision always divides by total relevant documents |R_q| (counting missed hits as 0), while NDCG@K separates graded quality and rank placement that tie Precision@K.',
          visual: (
            <CheckQuestion
              scenario="A query has 4 judged relevant documents in the corpus. Your ranker returns 10 results where ONLY 2 relevant documents appear, at Rank 1 and Rank 4 (no other relevant docs are retrieved)."
              prompt="What is the exact Average Precision (AP) for this query—and why does MAP use this denominator?"
              options={[
                {
                  id: 'a',
                  label: 'AP = (1/1 + 2/4) / 4 = 0.375; dividing by total |R_q|=4 penalizes missing the other 2 relevant docs',
                  detail: 'Each retrieved relevant hit contributes Precision@k, while missed relevant docs contribute 0 to the sum over |R_q|.',
                },
                {
                  id: 'b',
                  label: 'AP = (1/1 + 2/4) / 2 = 0.750; AP only averages over the relevant docs actually retrieved',
                  detail: 'Dividing by 2 instead of 4 would let a system with 25% recall claim AP = 1.0 by returning just 1 doc.',
                },
                {
                  id: 'c',
                  label: 'AP = (1/1 + 1/4) / 4 = 0.3125; the numerator uses 1/rank instead of cumulative Precision@k',
                  detail: '1/rank is Reciprocal Rank (for MRR), whereas AP accumulates Precision@k = (#rel up to k)/k.',
                },
                {
                  id: 'd',
                  label: 'AP = 2 / 10 = 0.200; AP equals Precision@10 whenever relevant docs are in top 10',
                  detail: 'Precision@10 ignores rank positions 1 and 4 completely.',
                },
              ]}
              correctId="a"
              explanation="Average Precision sums Precision@k at each retrieved relevant rank (Rank 1 gives 1/1 = 1.0; Rank 4 gives 2/4 = 0.5) and divides by the TOTAL number of relevant documents |R_q| = 4 (treating the 2 unretrieved relevant docs as 0 precision). Thus AP = (1.0 + 0.5 + 0 + 0) / 4 = 0.375."
            />
          ),
          notes: (
            <p>
              Always double-check your evaluation library (e.g., <code>trec_eval</code> vs custom scripts) to ensure
              missed relevant documents stay in the <code>|R_q|</code> denominator!
            </p>
          ),
        },
      ],
    },
    {
      id: 'eval-traps-interleaving-and-staff-ops',
      number: '1.2.2',
      title: 'Eval Traps, Team-Draft Interleaving, LLM Judges & Lucene Explain',
      depth: 'sota',
      summary:
        'Overcome incomplete Cranfield pools with bpref and calibrated 2024–2026 LLM judges, eliminate SERP position bias via Team-Draft Interleaving, debug production scoring with Lucene explain=true and dfs_query_then_fetch, and apply your intuition in the Interactive Lab.',
      prerequisites: ['Section 1.2.1 (Cranfield Metrics, MAP & NDCG@K)'],
      terms: [
        'Binary Preference (bpref)',
        'LLM-as-a-Judge',
        'Position Bias & CTR',
        'Team-Draft Interleaving',
        'Lucene explain=true',
      ],
      slides: [
        {
          id: 'ir04-unjudged-bpref-and-llm-judges',
          title: 'Evaluation Traps: Unjudged Documents, bpref & 2024–2026 LLM Judges',
          subtitle:
            'Why incomplete Cranfield pools punish new retrievers—and how bpref and calibrated Large Language Model (LLM) judges solve it',
          tag: 'Trade-Offs · SOTA',
          fragments: 2,
          takeaway:
            'Naive NDCG/MAP penalizes unpooled retrievers by assuming unjudged == rel 0; bpref evaluates strictly over judged pairs, while 2024–2026 LLM-as-a-Judge pipelines backfill graded qrels.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <UnjudgedPoolingSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. bpref (Buckley &amp; Voorhees 2004)</div>
                    <MathFormula
                      tex="\text{bpref} = \frac{1}{|R|}\sum_{r \in R} \left(1 - \frac{|\{n \in N \text{ ranked above } r\}|}{\min(|R|, |N|)}\right)"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Where <MathFormula tex="R" /> = judged relevant docs, <MathFormula tex="N" /> = judged non-relevant
                      docs, and <MathFormula tex="r \in R, n \in N" />. Unjudged docs are omitted completely—preserving
                      ranker order even when 90% of new candidates lack human <code>qrels</code>!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. 2024–2026 SOTA: LLM-as-a-Judge Guardrails
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Modern search &amp; Retrieval-Augmented Generation (<code>RAG</code>) teams use{' '}
                      <strong>Large Language Model (LLM)</strong> assessors to label unjudged pairs—calibrated via
                      inter-annotator agreement Cohen&apos;s <MathFormula tex="\kappa" /> against human gold sets plus
                      prompt-order swaps to defeat position &amp; verbosity bias.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the two panels of the SVG above to understand why static test collections fail modern neural
                and synonym-expanding rankers:
              </p>
              <ul>
                <li>
                  <strong>Panel 1 (The Depth-k Pooling Trap):</strong> Classic benchmarks only ask humans to judge the
                  top-50 results pooled from older baselines (like BM25). When a new retriever finds genuine relevant
                  documents via synonyms, those hits were never in the pool—so naive <code>MAP</code> and{' '}
                  <code>NDCG@10</code> assume <code>unjudged == rel 0</code> and score the better system <em>lower</em>!
                </li>
                <li>
                  <strong>Panel 2 (<code>bpref</code> &amp; Calibrated LLM Judges):</strong> Buckley &amp; Voorhees (2004)
                  solved incomplete pools with <strong>Binary Preference (<code>bpref</code>)</strong>: for each judged
                  relevant document <MathFormula tex="r \in R" />, count only judged non-relevant docs{' '}
                  <MathFormula tex="n \in N" /> ranked above it, ignoring unjudged docs completely. Today (2024–2026),
                  teams also backfill missing <code>qrels</code> with LLM-as-a-Judge—always calibrating Cohen&apos;s{' '}
                  <MathFormula tex="\kappa" /> against a blinded human audit slice.
                </li>
              </ul>
            </>
          ),
          terms: ['Binary Preference (bpref)', 'LLM-as-a-Judge'],
          references: [
            {
              label: 'Retrieval Evaluation with Incomplete Information',
              authors: 'Buckley, C., & Voorhees, E. M.',
              venue: 'Proceedings of the 27th ACM SIGIR, pp. 25–32',
              year: 2004,
            },
            {
              label: 'Variations in Relevance Judgments and the Measurement of Retrieval Effectiveness',
              authors: 'Voorhees, E. M.',
              venue: 'Information Processing & Management, 36(5), pp. 697–716',
              year: 2000,
            },
          ],
        },
        {
          id: 'ir04-position-bias-team-draft-interleaving',
          title: 'Online Measurement: Position Bias & Team-Draft Interleaving',
          subtitle:
            'Why raw Click-Through Rate (CTR) confounds slot order with quality, and how interleaved Search Engine Results Pages (SERPs) cut A/B traffic 10x–100x',
          tag: 'SOTA · Online Eval',
          fragments: 2,
          takeaway:
            'Team-Draft Interleaving pits Ranker A and B inside the same user SERP via coin-flip turns, cancelling inter-user variance and position bias—while full A/B tests remain needed for UI/session KPIs.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <InterleavingPositionBiasSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Cascade &amp; Position Bias Traps</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Because users examine Slot 1 first, a mediocre doc at #1 collects ~30% raw{' '}
                      <strong>Click-Through Rate (CTR)</strong>. Worse, clickbait snippets spike clicks followed by fast
                      back-clicks (<em>pogo-sticking</em>)—so Staff pipelines weight clicks by dwell time (&gt; 30s).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Interleaving vs. Full Bucketed A/B
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Team-Draft Interleaving</strong> isolates pure ranking-order wins with 10x–100x less
                      traffic. However, only full user-bucketed A/B tests can measure UI cards, snippet changes, latency
                      regressions, or 7-day retention!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Follow the two panels in the diagram above to see why online experimentation needs interleaving:
              </p>
              <ul>
                <li>
                  <strong>Left Panel (Position Bias):</strong> Users scan a Search Engine Results Page (SERP) from top to
                  bottom, so Slot #1 gets ~32% Click-Through Rate (CTR) even when Slot #3 holds a better answer.
                  Comparing raw CTR across two separate user buckets also suffers from huge user-to-user variance.
                </li>
                <li>
                  <strong>Right Panel (Team-Draft Interleaving):</strong> Both Ranker A and Ranker B face the{' '}
                  <em>exact same user and query</em> on one merged SERP. Each round flips a coin to pick who drafts
                  first: here A drafts <code>d10</code> into Slot 1, B skips duplicate <code>d10</code> and drafts{' '}
                  <code>d42</code> into Slot 2, then A drafts <code>d77</code> and B drafts <code>d88</code>. Because
                  both rankers get equal 50/50 shot at top slots, assigning click credit to whichever team drafted the
                  clicked item isolates pure ranking quality using 10×–100× less traffic!
                </li>
              </ul>
              <Callout kind="invariant" title="Coin-Flip Fairness in Team-Draft Interleaving">
                Assigning click credit strictly to whichever ranker drafted the clicked slot guarantees that if Ranker A
                and Ranker B output identical lists, expected wins tie at an exact 50/50!
              </Callout>
            </>
          ),
          terms: ['Position Bias & CTR', 'Team-Draft Interleaving'],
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
          id: 'ir04-staff-lucene-explain-diagnostics',
          title: 'Staff/Principal Operations: Lucene explain=true & Production Sizing Math',
          subtitle:
            'Inspecting per-document tf, idf, and norm traces in JavaScript Object Notation (JSON) via Command-Line Interface (CLI) while diagnosing shard df skew',
          tag: 'Staff App · Production Ops',
          fragments: 0,
          takeaway:
            'Use explain=true on single failing queries (never hot traffic!) to audit tf, idf, and quantized norm weights, and enable dfs_query_then_fetch when small shards distort global df.',
          visual: (
            <CodeWalkthrough
              title="Debugging Ranking Regressions & Shard df Skew in Lucene / OpenSearch"
              filename="debug_search_explain.sh"
              language="bash"
              code={`# 1. Inspect exact tf, idf, and norm breakdown for one doc (never run on hot prod traffic!)
curl -s -X POST "https://search.internal:9200/docs/_search?explain=true" \\
  -H "Content-Type: application/json" \\
  -d '{
    "query": { "match": { "body": "vector index" } },
    "size": 5
  }' | jq '.hits.hits[0]._explanation'

# 2. Verify whether shard-local df skew is inverting rankings across small shards
curl -s -X POST "https://search.internal:9200/docs/_search?search_type=dfs_query_then_fetch" \\
  -H "Content-Type: application/json" \\
  -d '{ "query": { "match": { "body": "vector index" } } }'

# 3. Check shard doc counts & segment count before sizing heap / page-cache SLOs
curl -s "https://search.internal:9200/_cat/shards/docs?v&h=index,shard,prirep,docs,store"
curl -s "https://search.internal:9200/_cat/segments/docs?v&h=shard,segment,docs.count,size,size.memory"`}
              steps={[
                {
                  title: '1. Audit Exact Scoring Tree with explain=true',
                  lines: [1, 2, 3, 4, 5, 6, 7],
                  tag: 'Root-Cause Trace',
                  explanation:
                    '_explanation prints the exact Lucene weight tree: queryBoost, idf = log(1 + (N - df + 0.5)/(df + 0.5)), tf saturation, and 1-byte quantized fieldNorm. Immediately reveals if a multi-field boost or short-field norm hijacked rank #1. Keep explain=false in production—building explanation strings allocates 5x–10x more heap!',
                },
                {
                  title: '2. Fix Shard-Local df Skew with dfs_query_then_fetch',
                  lines: [9, 10, 11, 12],
                  tag: 'Distributed IR Trap',
                  explanation:
                    'Default query_then_fetch computes idf using each shard’s local df. If a tiny or unevenly routed shard has 2 docs with "vector", its local idf spikes and beats well-matched docs on dense shards! Distributed Frequency Search (dfs_query_then_fetch) adds 1 extra coordinator round-trip to unify global df.',
                },
                {
                  title: '3. Sizing Math: Postings Page Cache & Segment Count',
                  lines: [14, 15, 16],
                  tag: 'Capacity & SLOs',
                  explanation:
                    'Rule of thumb: keep OS page cache >= 1.5x compressed postings + FST dictionary size so p99 query latency stays under a 50 ms Service-Level Objective (SLO). Too many unmerged tiny segments (> 100/shard) multiply postings merge overhead and tail latency.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through the three diagnostic commands in the <code>CodeWalkthrough</code> above—these are the exact
                tools Staff search engineers run when debugging ranking regressions or latency incidents:
              </p>
              <ul>
                <li>
                  <strong>Command 1 (<code>explain=true</code>):</strong> Prints the exact JSON score breakdown (
                  <code>tf</code>, <code>idf</code>, and 1-byte quantized <code>fieldNorm</code>) for a single query.
                  Never enable <code>explain=true</code> on live production traffic because building the explanation tree
                  allocates 5×–10× more heap per request.
                </li>
                <li>
                  <strong>Command 2 (<code>dfs_query_then_fetch</code>):</strong> When documents are routed unevenly across
                  shards, default <code>query_then_fetch</code> uses each shard&apos;s local <code>df</code>. Switching
                  to Distributed Frequency Search (<code>dfs_query_then_fetch</code>) adds one pre-scatter round trip to
                  gather exact global <code>df</code> across all shards before scoring.
                </li>
                <li>
                  <strong>Command 3 (<code>_cat/shards</code> &amp; <code>_cat/segments</code>):</strong> Confirms shard
                  balance and segment counts so the operating system&apos;s kernel file cache (OS <code>mmap</code> page
                  cache) stays at least 1.5× larger than compressed postings + term dictionaries.
                </li>
              </ul>
              <Callout kind="production" title="Staff Pre-Ship Checklist for Ranking Changes">
                Before promoting a new weighting or tokenization change: (1) check offline <code>NDCG@10</code> &amp;{' '}
                <code>bpref</code> across head, torso, and tail query slices; (2) inspect the top-20 largest rank flips
                with <code>explain=true</code>; (3) run Team-Draft Interleaving for rank-order win; and (4) validate
                p99 latency &amp; 7-day conversion in a bucketed A/B test.
              </Callout>
            </>
          ),
          terms: ['Lucene explain=true'],
        },
        {
          id: 'ir04-lab-boolean-tfidf-eval',
          title: 'Interactive Lab: Postings Merge, TF-IDF Cosine & NDCG@K / bpref',
          subtitle:
            'Predict–Observe–Explain (POE) across Boolean ascending df intersections, sublinear L2 Cosine normalization, MAP/NDCG@4 sensitivity, and incomplete qrels bpref',
          tag: 'Foundations · Interactive Lab',
          fragments: 0,
          takeaway:
            'Step through all 4 scenarios: rarest-df ordering + skip pointers cut pointer work, L2 Cosine defeats length & keyword spam, NDCG@4 exposes buried gold hits, and bpref protects unpooled rankers.',
          visual: <BooleanTfidfEvalLab />,
          notes: (
            <>
              <p>Walk through all 4 scenarios in the lab:</p>
              <ol>
                <li>
                  <strong>Postings Merge &amp; df:</strong> Compare 18 naive pointer checks against 12 checks via ascending{' '}
                  <code>df</code> ordering + stride-2 skip pointers.
                </li>
                <li>
                  <strong>TF-IDF &amp; L2 Cosine:</strong> Watch raw dot product reward 100x keyword spam (102.0 vs 3.0),
                  while sublinear <code>1+log10(tf)</code> + L2 normalization restores focused Doc A (0.949 vs 0.500).
                </li>
                <li>
                  <strong>MAP &amp; NDCG@4:</strong> See two rankers tied at <code>Precision@4 = 0.750</code> split
                  sharply under <code>AP</code> (0.806 vs 0.639) and <code>NDCG@4</code> (0.951 vs 0.548).
                </li>
                <li>
                  <strong>Unjudged Pool &amp; bpref:</strong> Observe naive <code>NDCG@4</code> flip the true winner when
                  new hits are unjudged, while <code>bpref</code> evaluates cleanly over judged pairs (1.000 vs 0.500).
                </li>
              </ol>
            </>
          ),
        },
        {
          id: 'ir04-check-staff-eval-traps',
          title: 'Diagnostic Check: Evaluation Traps, Interleaving & Shard df Skew',
          subtitle: 'Predict -> Observe -> Explain',
          tag: 'Retrieval Check · Section 1.2.2',
          fragments: 0,
          takeaway:
            'Use bpref (or calibrated LLM judges) when new retrievers hit unjudged pool gaps, dfs_query_then_fetch when shard-local df skews scores, and bucketed A/B tests for UI/retention KPIs.',
          visual: (
            <CheckQuestion
              scenario="You deploy a SPLADE retriever across a 12-shard OpenSearch cluster where documents are routed by tenant_id (uneven topic mix per shard). On an old Cranfield benchmark built solely from BM25 pools, SPLADE's naive NDCG@10 drops 4% even though manual spot-checks look much better."
              prompt="Which pair of diagnoses explains BOTH the offline NDCG@10 drop and the production cross-shard score distortion?"
              options={[
                {
                  id: 'a',
                  label: 'bpref penalizes unjudged docs as rel=0; Team-Draft Interleaving fixes tenant shard df skew',
                  detail: 'Actually naive NDCG@10—not bpref—treats unjudged docs as rel=0, and interleaving is an online test protocol.',
                },
                {
                  id: 'b',
                  label: 'L2 Cosine causes shard df skew; explain=true must be enabled on 100% of production traffic',
                  detail: 'Never enable explain=true on hot production traffic (heavy heap/CPU overhead).',
                },
                {
                  id: 'c',
                  label: 'Naive NDCG@10 penalizes SPLADE’s unpooled synonym hits as rel=0 (use bpref/new qrels); tenant routing skews local shard df (audit via dfs_query_then_fetch)',
                  detail: 'bpref ignores unjudged documents, and dfs_query_then_fetch synchronizes global df before scoring.',
                },
                {
                  id: 'd',
                  label: 'Precision@10 rewards unjudged synonyms; switch from Team-Draft Interleaving to raw slot-1 CTR',
                  detail: 'Precision@10 also treats unjudged hits as non-relevant, and raw slot-1 CTR is heavily position-biased.',
                },
              ]}
              correctId="c"
              explanation="Old BM25-pooled qrels leave SPLADE's newly surfaced synonym matches unjudged, so naive NDCG@10 treats them as rel=0—evaluating with bpref (or judging the new top-k pool with calibrated human/LLM labels) removes this bias. In production, uneven tenant routing gives each shard skewed local df values, which dfs_query_then_fetch fixes by gathering global df before scoring."
            />
          ),
          notes: (
            <p>
              You now hold the complete foundation of Information Retrieval—ready for Chapter 2’s compressed FST/PFOR
              indexes and Chapter 3’s Okapi BM25 + Block-Max WAND pruning!
            </p>
          ),
        },
      ],
    },
  ],
};
