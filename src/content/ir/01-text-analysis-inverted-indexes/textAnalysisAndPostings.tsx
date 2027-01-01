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

function AnalysisPipelineSvg() {
  const stages = [
    { x: 24, w: 132, title: '1. Raw Bytes', sub: 'UTF-8 / HTML', ex: '"<b>Café</b>-24/7"', tone: 'default' as const },
    { x: 178, w: 144, title: '2. Char Filter', sub: 'Strip markup', ex: '"Café-24/7"', tone: 'accent' as const },
    { x: 344, w: 148, title: '3. Tokenizer', sub: 'Boundary split', ex: '["Café", "24", "7"]', tone: 'purple' as const },
    { x: 514, w: 152, title: '4. Token Filter', sub: 'Normalize + stem', ex: '["cafe", "24", "7"]', tone: 'teal' as const },
    { x: 688, w: 128, title: '5. Postings', sub: 'term → docID[]', ex: '"cafe" → [d4, d19]', tone: 'ok' as const },
  ];

  return (
    <svg
      viewBox="0 0 840 230"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Symmetric text analysis pipeline transforming UTF-8 document text through character filter, tokenizer, and token filter into inverted index postings, alongside query-time analysis"
    >
      <defs>
        <marker id="ir-pipe-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="ir-pipe-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="10" y="10" width="820" height="210" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="26" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Information Retrieval (IR) Symmetric Analysis Pipeline: Document Index-Time &amp; Query-Time
      </text>
      <text x="26" y="48" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Unicode Transformation Format 8-bit (UTF-8) text → O(|term|) Random-Access Memory (RAM) dictionary lookup
      </text>

      {stages.map((st, idx) => {
        const fill =
          st.tone === 'ok'
            ? 'var(--ok-soft)'
            : st.tone === 'purple'
            ? 'var(--purple-soft)'
            : st.tone === 'teal'
            ? 'var(--teal-soft)'
            : st.tone === 'accent'
            ? 'var(--accent-soft)'
            : 'var(--bg-subtle)';
        const stroke =
          st.tone === 'ok'
            ? 'var(--ok)'
            : st.tone === 'purple'
            ? 'var(--purple)'
            : st.tone === 'teal'
            ? 'var(--teal)'
            : st.tone === 'accent'
            ? 'var(--accent)'
            : 'var(--border-strong)';

        return (
          <g key={st.title}>
            <rect x={st.x} y="66" width={st.w} height="86" rx="8" fill={fill} stroke={stroke} strokeWidth="1.6" />
            <text x={st.x + st.w / 2} y="88" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--text)">
              {st.title}
            </text>
            <text x={st.x + st.w / 2} y="105" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
              {st.sub}
            </text>
            <rect x={st.x + 8} y="116" width={st.w - 16} height="26" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
            <text x={st.x + st.w / 2} y="133" textAnchor="middle" fontSize="9.2" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--text)">
              {st.ex}
            </text>

            {idx < stages.length - 1 && (
              <line
                x1={st.x + st.w}
                y1="109"
                x2={stages[idx + 1].x - 2}
                y2="109"
                stroke="var(--accent)"
                strokeWidth="1.8"
                markerEnd="url(#ir-pipe-arr)"
              />
            )}
          </g>
        );
      })}

      {/* Query-Time Symmetric Path */}
      <rect x="24" y="168" width="642" height="36" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="345" y="190" textAnchor="middle" fontSize="10.2" fontWeight="650" fontFamily="var(--font-mono)" fill="var(--ok)">
        Query-Time: &quot;CAFÉ&quot; runs IDENTICAL Char Filter + Tokenizer + Token Filter → &quot;cafe&quot;
      </text>
      <line x1="666" y1="186" x2="752" y2="186" stroke="var(--ok)" strokeWidth="1.8" />
      <line x1="752" y1="186" x2="752" y2="155" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#ir-pipe-arr-ok)" />
    </svg>
  );
}

function MorphologyStopwordSvg() {
  return (
    <svg
      viewBox="0 0 840 226"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Snowball algorithmic suffix stemming, Part-of-Speech lemmatization, and stopword removal breaking exact phrase queries"
    >
      <rect x="10" y="10" width="820" height="206" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="26" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Morphological Normalization &amp; The Stopword Deletion Trap
      </text>

      {/* Left Box: Snowball vs Lemma */}
      <rect x="24" y="48" width="388" height="152" rx="8" fill="var(--bg-subtle)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="40" y="70" fontSize="11" fontWeight="700" fill="var(--accent)">
        A. Snowball (Porter2) Stemmer vs. Lemmatizer
      </text>
      <text x="40" y="92" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        Snowball (&quot;university&quot;) → &quot;univers&quot;  (over-stems!)
      </text>
      <text x="40" y="110" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        Snowball (&quot;universe&quot;)   → &quot;univers&quot;  (false collision)
      </text>
      <text x="40" y="128" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        Snowball (&quot;better&quot;)     → &quot;better&quot;   (misses &quot;good&quot;)
      </text>
      <line x1="40" y1="140" x2="396" y2="140" stroke="var(--border)" />
      <text x="40" y="160" fontSize="10" fontFamily="var(--font-mono)" fill="var(--ok)">
        Lemma (&quot;better&quot;, POS=ADJ) → &quot;good&quot;    (lexicon lookup)
      </text>
      <text x="40" y="178" fontSize="10" fontFamily="var(--font-mono)" fill="var(--ok)">
        Lemma (&quot;saw&quot;, POS=VERB)   → &quot;see&quot;     (vs. NOUN &quot;saw&quot;)
      </text>

      {/* Right Box: Stopword Hazard */}
      <rect x="428" y="48" width="388" height="152" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="444" y="70" fontSize="11" fontWeight="700" fill="var(--danger)">
        B. Stopword Dropping Hazard (Recall Destruction)
      </text>
      <text x="444" y="94" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        Input phrase: &quot;to be or not to be&quot;
      </text>
      <text x="444" y="114" fontSize="10" fontFamily="var(--font-mono)" fill="var(--danger)">
        Naive drop:   []  (ALL 6 tokens deleted → 0 hits!)
      </text>
      <text x="444" y="134" fontSize="10" fontFamily="var(--font-mono)" fill="var(--danger)">
        &quot;not guilty&quot; → &quot;guilty&quot; (negation inverted!)
      </text>
      <line x1="444" y1="146" x2="800" y2="146" stroke="var(--danger-border)" />
      <text x="444" y="166" fontSize="10" fontFamily="var(--font-mono)" fill="var(--ok)">
        Modern IR: Keep stopwords; let BM25 &amp; WAND prune
      </text>
      <text x="444" y="184" fontSize="10" fontFamily="var(--font-mono)" fill="var(--ok)">
        (or Common-Terms two-tier query for rare + frequent)
      </text>
    </svg>
  );
}

export const textAnalysisAndPostingsTopic: Topic = {
  id: 'text-analysis-and-postings',
  number: '2.1',
  title: 'Text Analysis Pipelines & The Inverted Index Core',
  summary:
    'Trace how raw UTF-8 text flows through Unicode ICU normalization, UAX #29 tokenization, Snowball stemming vs. lemmatization, and stopword handling into sorted, delta-encoded inverted posting lists.',
  status: 'ready',
  sections: [
    {
      id: 'text-analysis-pipelines',
      number: '2.1.1',
      title: 'Text Analysis: Unicode ICU, Tokenization & Morphological Reduction',
      depth: 'concept',
      summary:
        'Understand why linear scans fail at scale, how Unicode ICU normalization and tokenization canonicalize text symmetrically, and why naive stopword removal breaks phrases and negation.',
      prerequisites: ['ir-04-boolean-tfidf (Boolean Postings Merge, TF-IDF VSM & Cranfield Evaluation)'],
      terms: [
        'Inverted Index',
        'Unicode ICU Normalization',
        'NFKC vs. NFC',
        'Snowball Stemming',
        'Lemmatization',
        'Stopword Hazard',
      ],
      slides: [
        {
          id: 'ir-why-linear-scan-fails',
          title: 'Why Linear Scans Collapse: 3-Doc Worked Trace & Symmetric Analysis',
          subtitle:
            'Information Retrieval (IR) turns raw documents into canonical tokens and sorted Document Identifier (docID) posting lists via an identical index-time and query-time pipeline',
          tag: 'Concept · IR Foundations',
          fragments: 2,
          takeaway:
            'An Inverted Index replaces O(N · |doc|) grep byte scans with O(|term|) dictionary lookups, provided index-time and query-time text analysis produce identical canonical tokens.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <AnalysisPipelineSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Worked 3-Doc Corpus (Doc 1..3)</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Suppose <code>Doc 1 = &quot;Café search&quot;</code>, <code>Doc 2 = &quot;cafes index&quot;</code>,
                      and <code>Doc 3 = &quot;Linear grep scan&quot;</code>. Linear <code>grep</code> scans every byte of
                      all <MathFormula tex="N" /> docs per query (minutes at 400 GB). Normalizing + inverting yields{' '}
                      <code>&quot;cafe&quot; → [1, 2]</code> (<MathFormula tex="\text{df}=2" />) so Boolean{' '}
                      <code>AND</code>, <code>TF-IDF</code>, and <code>NDCG</code> run without touching Doc 3!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Index–Query Analyzer Symmetry Invariant
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      If index-time lowercases and strips accents (<code>&quot;Café&quot; → &quot;cafe&quot;</code>) using{' '}
                      <code>UTF-8</code> case-folding, query-time MUST apply the exact same steps—or querying{' '}
                      <code>&quot;CAFÉ&quot;</code> silently returns zero matches!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Trace the pipeline diagram above from left to right on our 3-document example (<code>Doc 1: &quot;Café
                search&quot;</code>, <code>Doc 2: &quot;cafes index&quot;</code>, <code>Doc 3: &quot;Linear grep
                scan&quot;</code>) to see why real search engines never run raw <code>grep</code> at query time:
              </p>
              <ul>
                <li>
                  <strong>Top Row (Index Time, Stages 1 → 5):</strong> Raw <code>UTF-8</code> / HTML bytes first pass
                  through a <strong>Char Filter</strong> (stripping <code>&lt;b&gt;</code> tags), then a{' '}
                  <strong>Tokenizer</strong> (splitting on spaces/hyphens into <code>[&quot;Café&quot;, &quot;24&quot;,
                  &quot;7&quot;]</code>), then <strong>Token Filters</strong> (lowercasing, accent-folding, stemming{' '}
                  <code>&quot;cafes&quot; → &quot;cafe&quot;</code>). Only then do tokens enter the sorted inverted
                  posting list <code>&quot;cafe&quot; → [1, 2]</code>.
                </li>
                <li>
                  <strong>Bottom Green Bar (Query Time):</strong> When a user types <code>&quot;CAFÉ&quot;</code>, the
                  query runs through the <em>identical</em> Char Filter, Tokenizer, and Token Filter to emit{' '}
                  <code>&quot;cafe&quot;</code>, matching Doc 1 and Doc 2 immediately for Boolean intersections, TF-IDF
                  scoring, and NDCG ranking.
                </li>
              </ul>
              <Callout kind="invariant" title="Asymmetry Exception: Synonyms">
                While normalization, tokenization, and stemming must match on both sides, heavy{' '}
                <strong>synonym expansion</strong> (e.g., <code>ny → new york</code>) is normally applied at query time
                only (or via carefully weighted index graphs) so adding a new synonym never requires re-indexing the
                entire corpus.
              </Callout>
            </>
          ),
          terms: ['Inverted Index'],
          references: [
            {
              label: 'Introduction to Information Retrieval (Ch. 1 & Ch. 2)',
              authors: 'Manning, C. D., Raghavan, P., & Schütze, H.',
              venue: 'Cambridge University Press',
              year: 2008,
            },
          ],
        },
        {
          id: 'ir-unicode-icu-tokenization',
          title: 'Unicode ICU Normalization & Tokenization Boundaries',
          subtitle:
            'International Components for Unicode (ICU), NFC vs. NFKC, UAX #29 segmentation & Chinese/Japanese/Korean (CJK)',
          tag: 'Concept · Text Canonicalization',
          fragments: 0,
          takeaway:
            'NFKC normalization + full Unicode case-folding collapses visually identical code points and ligatures, while UAX #29 and language-specific segmenters define token boundaries.',
          visual: (
            <StateTrace
              title="Tracing Unicode ICU (International Components for Unicode) & UAX #29 Tokenization"
              columns={['Pipeline Stage', 'Active Buffer / State', 'Transformation']}
              steps={[
                {
                  label: 'Raw UTF-8',
                  summary:
                    'Input mixes precomposed "é" (U+00E9), decomposed "e" + combining accent (U+0301), compatibility ligature "ﬁ" (U+FB01), and "C++".',
                  state: {
                    'raw_bytes': '"Café  e\\u0301  ﬁle  C++"',
                    'codepoints': '[0043,0061,0066,00E9, ..., FB01, ...]',
                    'tokens': '(unsegmented)',
                  },
                },
                {
                  label: 'NFC vs NFKC',
                  summary:
                    'Normalization Form Canonical Composition (NFC) keeps ligatures distinct; Compatibility Composition (NFKC) splits "ﬁ" → "fi" and unifies "e+U+0301" → "é".',
                  state: {
                    'raw_bytes': '"Café  é  file  C++"',
                    'codepoints': 'NFKC: "ﬁ" (U+FB01) → "fi", both "é" → U+00E9',
                    'tokens': '(ready for case-fold)',
                  },
                },
                {
                  label: 'ICU Fold',
                  summary:
                    'Full Unicode ICU case-folding handles multi-char expansions ("ß" → "ss", "CAFÉ" → "café") and optional accent stripping.',
                  state: {
                    'raw_bytes': '"café  é  file  c++"',
                    'codepoints': 'ICU CaseFold (locale-aware for tr/az)',
                    'tokens': '(normalized stream)',
                  },
                },
                {
                  label: 'UAX #29 Split',
                  summary:
                    'Unicode Standard Annex #29 (UAX #29) StandardTokenizer splits on whitespace/punctuation, stripping "++" from "C++" unless custom pattern rules preserve it.',
                  status: 'ok',
                  state: {
                    'raw_bytes': '"café  é  file  c++"',
                    'codepoints': 'UAX #29 word boundaries applied',
                    'tokens': '["café", "é", "file", "c"] (trap: ++ dropped!)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk down the four rows in the <code>StateTrace</code> above—this exact 4-step pipeline runs inside
                production analyzers like Elasticsearch&apos;s <code>icu_analyzer</code>:
              </p>
              <ul>
                <li>
                  <strong>Step 1–2 (<code>Raw UTF-8 → NFC vs NFKC</code>):</strong> Two strings that look identical on
                  screen can hold completely different Unicode bytes: <code>U+00E9</code> (precomposed <code>é</code>)
                  vs. <code>U+0065 U+0301</code> (decomposed <code>e</code> + combining acute). Canonical composition (
                  <code>NFC</code>) aligns those accents, while <strong>Compatibility Composition (<code>NFKC</code>)</strong>{' '}
                  also splits PDF ligatures (<code>ﬁ → fi</code>) and full-width ASCII (<code>Ａ → A</code>).
                </li>
                <li>
                  <strong>Step 3–4 (<code>ICU Fold → UAX #29 Split</code>):</strong> Full Unicode case-folding maps
                  multi-character expansions (<code>ß → ss</code>, <code>CAFÉ → café</code>) cleanly. Then{' '}
                  <code>UAX #29</code> splits on word boundaries—which silently strips <code>++</code> from{' '}
                  <code>C++</code> unless you keep a custom rule!
                </li>
              </ul>
              <Callout kind="pitfall" title="UAX #29 & CJK Segmentation Traps">
                <code>UAX #29</code> splits <code>C++</code> into <code>c</code> and strips <code>++</code>; code search
                engines add a custom char/whitespace rule before standard tokenization. For{' '}
                <strong>Chinese, Japanese, and Korean (CJK)</strong> scripts without spaces, standard tokenizers emit
                single characters (unigrams) or overlapping bigrams—production search uses dictionary/CRF segmenters
                (e.g., Kuromoji, IK, Jieba) to avoid false matches across word boundaries.
              </Callout>
            </>
          ),
          terms: ['Unicode ICU Normalization', 'NFKC vs. NFC'],
          references: [
            {
              label: 'Unicode Standard Annex #15 (Normalization Forms) & #29 (Text Segmentation)',
              authors: 'The Unicode Consortium',
              venue: 'Unicode Technical Standard',
              year: 2024,
            },
          ],
        },
        {
          id: 'ir-stemming-lemmatization-stopwords',
          title: 'Snowball Stemming vs. Lemmatization & Stopword Hazards',
          subtitle:
            'Suffix stripping vs. Part-of-Speech (POS) lexicons, and why Best Matching 25 (BM25) / Weak-AND (WAND) replace stopword deletion',
          tag: 'Mechanism · Morphological Reduction',
          fragments: 2,
          takeaway:
            'Snowball stemming trades morphological precision for O(|word|) speed, whereas modern engines keep stopwords in the index so phrase queries and negation remain intact.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MorphologyStopwordSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Stemming vs. Lemmatization Tradeoff</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Snowball (Porter2)</strong> runs deterministic suffix rules in microseconds with zero
                      dictionary RAM, but risks <em>over-stemming</em> (<code>university/universe → univers</code>) and{' '}
                      <em>under-stemming</em> (<code>alumnus/alumni</code>). <strong>Lemmatization</strong> needs{' '}
                      <code>POS</code> tagging to map <code>better → good</code>, adding 10–50× CPU cost.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      2. Why Dropping Stopwords Is Dangerous
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Deleting closed-class words (<code>to</code>, <code>be</code>, <code>not</code>, <code>the</code>)
                      collapses <code>&quot;to be or not to be&quot;</code> to an empty query and flips{' '}
                      <code>&quot;not guilty&quot;</code> into <code>&quot;guilty&quot;</code>. With delta compression,
                      keeping stopwords costs little while <code>BM25</code> and <code>WAND</code> (Ch 3) down-weight
                      and skip them.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Inspect both halves of the diagram above to understand two classic text-normalization trade-offs:
              </p>
              <ul>
                <li>
                  <strong>Panel A (Snowball Stemming vs. Lemmatization):</strong> Snowball (Porter2) uses fast
                  deterministic suffix rules with zero dictionary RAM, making it stateless across single-word queries
                  where sentence Part-of-Speech (<code>POS</code>) context does not exist. The price is occasional{' '}
                  <em>over-stemming</em> (merging unrelated <code>university</code> and <code>universe</code> into{' '}
                  <code>&quot;univers&quot;</code>) or <em>under-stemming</em> (missing irregular pairs like{' '}
                  <code>better / good</code>).
                </li>
                <li>
                  <strong>Panel B (Why Dropping Stopwords Is Dangerous):</strong> Deleting frequent function words (
                  <code>to, be, or, not</code>) deletes all 6 tokens of <code>&quot;to be or not to be&quot;</code> and
                  turns <code>&quot;not guilty&quot;</code> into <code>&quot;guilty&quot;</code>! Because modern gap-delta
                  compression packs frequent terms down to ~1–2 bits per occurrence, Apache Lucene keeps stopwords in the
                  index and lets <strong>BM25 IDF</strong> down-weight them while <strong>Block-Max WAND</strong> (Ch 3)
                  skips them when rare terms match.
                </li>
              </ul>
            </>
          ),
          terms: ['Snowball Stemming', 'Lemmatization', 'Stopword Hazard'],
          references: [
            {
              label: 'An algorithm for suffix stripping (Porter / Snowball)',
              authors: 'Porter, M. F.',
              venue: 'Program, 14(3), pp. 130–137',
              year: 1980,
            },
          ],
        },
        {
          id: 'ir-check-text-analysis',
          title: 'Diagnostic Check: Text Normalization & Stopword Traps',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.1.1',
          fragments: 0,
          takeaway:
            'Index-time and query-time analyzers must share normalization and stemming, and retaining stopwords protects phrase queries and negation.',
          visual: (
            <CheckQuestion
              scenario='A legal search engine indexes contracts with NFKC + Snowball stemming + an aggressive English stopword filter ("not", "to", "be", "of"). Users report that exact phrase search "not liable" returns contracts stating "liable".'
              prompt="What caused this polarity inversion, and how do modern IR engines eliminate it without sacrificing latency?"
              options={[
                {
                  id: 'a',
                  label: 'NFKC folded "not" into a ligature; disable Unicode normalization',
                  detail: 'Canonical composition merges short words into adjacent tokens.',
                },
                {
                  id: 'b',
                  label: 'Stopword removal dropped "not"; retain stopwords and let BM25/WAND prune',
                  detail: 'Delta compression keeps storage low while inverse document frequency down-weights.',
                },
                {
                  id: 'c',
                  label: 'Snowball stemmed "not" to "no"; switch to NFC without case-folding',
                  detail: 'Algorithmic stemmers truncate three-letter negations at index time.',
                },
                {
                  id: 'd',
                  label: 'UAX #29 split "liable" on whitespace; apply CJK bigram segmentation',
                  detail: 'Standard tokenizers fail to group ASCII characters into whole words.',
                },
              ]}
              correctId="b"
              explanation='Removing "not" as a stopword at both index and query time turns the phrase query "not liable" into a single-term search for "liable", inverting the legal meaning. Keeping stopwords in the compressed index preserves exact phrases and negation while BM25 inverse document frequency (IDF) and WAND/Block-Max skipping avoid wasted scoring work.'
            />
          ),
          notes: (
            <>
              <p>
                Notice why stopword removal was an artifact of 1990s uncompressed disk indexes: with{' '}
                <code>PFOR-DELTA</code> / <code>SIMD-BP128</code> compression (Topic 2.2), a dense posting list averages
                just ~1–2 bits per occurrence, making stopword retention cheap and safe.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'inverted-index-postings-deltas',
      number: '2.1.2',
      title: 'Inverted Index Architecture: Posting Lists, Gap Deltas & VByte',
      depth: 'mechanism',
      summary:
        'Examine the physical layout of a posting list (sorted docIDs, term frequency tf, positional offsets pos) and derive docID gap-delta encoding with Variable-Byte (VByte) trade-offs.',
      prerequisites: ['Section 2.1.1 (Text Analysis Pipelines)'],
      terms: [
        'Posting List',
        'Term Frequency (tf)',
        'Positional Offset',
        'Gap-Delta Encoding',
        'Variable-Byte (VByte)',
      ],
      slides: [
        {
          id: 'ir-inverted-index-anatomy',
          title: 'Anatomy of a Posting List: Sorted docIDs, tf & Positions',
          subtitle:
            'Term Dictionary maps term → Document Frequency (df), Posting List of docIDs, Term Frequency (tf) & Positional Offsets (pos)',
          tag: 'Mechanism · Posting Structure',
          fragments: 0,
          takeaway:
            'Strictly ascending docID order enables O(|A| + |B|) merge intersection, while inline positional offsets enable exact phrase and proximity ("a b"~k) queries.',
          visual: (
            <CodeWalkthrough
              title="Positional Inverted Index & Two-Pointer Phrase Intersection"
              filename="positional_index.py"
              language="python"
              code={`# Inverted index: term -> sorted [(docID, tf, [pos_offsets...]), ...]
POSTINGS = {
    "apache": [(12, 2, [0, 14]), (45, 1, [3]), (108, 1, [7])],
    "lucene": [(12, 1, [1]),     (88, 1, [5]), (108, 1, [8])],
}

def phrase_match(term_a: str, term_b: str) -> list[int]:
    a, b = POSTINGS[term_a], POSTINGS[term_b]
    i, j, hits = 0, 0, []
    while i < len(a) and j < len(b):          # 1. O(|A|+|B|) sorted docID merge
        doc_a, _, pos_a = a[i]
        doc_b, _, pos_b = b[j]
        if doc_a == doc_b:
            if any((p + 1) in pos_b for p in pos_a):  # 2. Adjacent pos check
                hits.append(doc_a)
            i += 1; j += 1
        elif doc_a < doc_b: i += 1            # 3. Advance trailing cursor
        else:               j += 1
    return hits                               # Returns [12, 108]`}
              steps={[
                {
                  title: '1. Sorted Posting Tuple Layout',
                  lines: [2, 3, 4],
                  tag: 'Invariant',
                  explanation:
                    'Every posting list stores Document Identifiers (docID) in strictly ascending order alongside Term Frequency (tf) and token Positional Offsets (pos). Notice doc 12 has "apache" at pos 0 and 14, and "lucene" at pos 1.',
                },
                {
                  title: '2. Linear Merge Intersection',
                  lines: [9, 10, 11, 15, 16],
                  tag: 'O(|A| + |B|)',
                  explanation:
                    'Because both lists are sorted by docID, two cursors find matching documents in a single linear pass—never sorting or hashing at query time.',
                },
                {
                  title: '3. Positional Adjacency Check',
                  lines: [12, 13, 14],
                  tag: 'Phrase / Proximity',
                  explanation:
                    'When doc_a == doc_b, check whether pos_b contains p + 1 (or |pos_b - pos_a| ≤ k for slop ~k). Doc 12 matches (0+1=1) and doc 108 matches (7+1=8).',
                },
                {
                  title: '4. Separate .doc vs .pos Streams',
                  lines: [2, 3, 17],
                  tag: 'Storage Split',
                  explanation:
                    'In production engines like Lucene, .doc stores (docID, tf) separately from .pos (positional offsets) so non-phrase boolean/BM25 queries never pay I/O to read positions.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through the 4 highlighted steps in the <code>CodeWalkthrough</code> above to see how a real engine
                turns posting lists into phrase search:
              </p>
              <ul>
                <li>
                  <strong>Step 1 (Tuple Layout):</strong> Every entry in <code>POSTINGS[term]</code> stores{' '}
                  <code>(docID, tf, [pos_offsets...])</code> sorted strictly ascending by <code>docID</code>. Here{' '}
                  <code>tf</code> is Term Frequency (occurrences in that doc) and <code>pos</code> records the 0-based
                  word index of every occurrence.
                </li>
                <li>
                  <strong>Steps 2–3 (<code>O(|A| + |B|)</code> Merge + Adjacency):</strong> Lines 9–16 walk cursors{' '}
                  <code>i</code> and <code>j</code> in a single linear pass. Only when <code>doc_a == doc_b</code> do we
                  check if any <code>p + 1</code> sits in <code>pos_b</code> (for exact phrase{' '}
                  <code>&quot;apache lucene&quot;</code>, matching docs <code>12</code> and <code>108</code>).
                </li>
                <li>
                  <strong>Step 4 (Physical File Split):</strong> Storing <code>pos</code> offsets doubles or triples
                  index size, so Lucene stores <code>(docID, tf)</code> in <code>.doc</code> and positions in{' '}
                  <code>.pos</code>—meaning non-phrase BM25 queries never pay disk/RAM bandwidth to read positions!
                </li>
              </ul>
            </>
          ),
          terms: ['Posting List', 'Term Frequency (tf)', 'Positional Offset'],
          references: [
            {
              label: 'Managing Gigabytes: Compressing and Indexing Documents and Images (Ch. 3 & 4)',
              authors: 'Witten, I. H., Moffat, A., & Bell, T. C.',
              venue: 'Morgan Kaufmann (2nd ed.)',
              year: 1999,
            },
          ],
        },
        {
          id: 'ir-docid-delta-encoding',
          title: 'Gap-Delta Encoding & Variable-Byte (VByte) Tradeoffs',
          subtitle:
            'Converting large monotonic docIDs into tiny gaps, and why Variable-Byte (VByte) continuation bits stall CPU pipelines',
          tag: 'Mechanism · Gap Compression',
          fragments: 0,
          takeaway:
            'Gap-deltas shrink 32-bit docIDs to O(log(N/df)) bits on average, yet VByte’s per-byte continuation branch triggers ~15% CPU branch mispredictions—motivating SIMD bit-packing.',
          visual: (
            <Derivation
              title="From Raw 32-Bit docIDs to Gap-Deltas and Variable-Byte (VByte) Encoding"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Monotonic Posting List → Strictly Positive Gap-Deltas',
                  tex: 'D = [104, 107, 115, 116, 130] \\implies \\Delta_i = D_i - D_{i-1} = [104, 3, 8, 1, 14]',
                  note: 'Raw 32-bit docIDs waste high bits even when postings sit right next to each other. Subtracting consecutive docIDs turns huge IDs into small positive gaps ≥ 1.',
                },
                {
                  label: 'Expected Gap Bound from Document Frequency (df_t)',
                  tex: '\\bar{\\Delta}_t \\approx \\frac{N}{\\text{df}_t} \\implies \\text{bits/docID} \\approx \\log_2\\!\\left(\\frac{N}{\\text{df}_t}\\right) + c',
                  note: 'For a term appearing in 1% of 100M docs (df = 1M), mean gap Δ̄ = 100 (~7 bits), vs. 32 bits uncompressed—a 4.5× reduction even before clustering.',
                },
                {
                  label: 'Variable-Byte (VByte): 7 Payload Bits + 1 Continuation Bit',
                  tex: '\\Delta = 3 \\to \\texttt{0x03} \\;(1\\text{ B}), \\quad \\Delta = 300 \\to [\\texttt{0xAC}, \\texttt{0x02}] \\;(2\\text{ B})',
                  note: 'Each byte uses bit 7 as a stop/continue flag (1 = more bytes follow, 0 = final byte) and bits 6..0 as 7-bit little-endian payload.',
                },
                {
                  label: 'VByte Bottleneck: Unpredictable Continuation Branches',
                  tex: '\\text{while } (b \\;\\&\\; \\texttt{0x80}) \\implies \\text{branch mispredicts on mixed } 1\\text{B}/2\\text{B gaps}',
                  note: 'Data-dependent loops on the 0x80 bit stall modern CPU pipelines (~300M ints/sec), motivating branchless Single Instruction, Multiple Data (SIMD) block packing in Topic 2.2.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Step through the 4-step derivation above to see why gap-delta encoding shrinks posting lists dramatically—and
                why VByte hits a CPU wall (where <MathFormula tex="D_i" /> is the <MathFormula tex="i" />-th sorted docID,{' '}
                <MathFormula tex="\Delta_i" /> is the gap to <MathFormula tex="D_{i-1}" />, <MathFormula tex="N" /> is
                total corpus docs, and <MathFormula tex="\text{df}_t" /> is document frequency of term{' '}
                <MathFormula tex="t" />):
              </p>
              <ul>
                <li>
                  <strong>Steps 1–2 (Small Gaps + Clustering Bonus):</strong> Subtracting consecutive ascending{' '}
                  <code>docID</code>s turns <code>[104, 107, 115, 116, 130]</code> into small positive gaps{' '}
                  <code>[104, 3, 8, 1, 14]</code>. Even uniformly, average gap{' '}
                  <MathFormula tex="\bar{\Delta}_t \approx N/\text{df}_t" /> cuts 32 bits down to ~7 bits at 1% density—and
                  real web crawls cluster similar topics together, producing long runs of <code>gap = 1</code>!
                </li>
                <li>
                  <strong>Steps 3–4 (VByte&apos;s Branch Misprediction Cliff):</strong> Variable-Byte (<code>VByte</code>)
                  packs 7 payload bits + 1 continuation bit (<code>0x80</code>) per byte. Testing{' '}
                  <code>while (b &amp; 0x80)</code> on unpredictable 1-byte/2-byte gaps stalls CPU branch predictors
                  (~300M ints/sec), motivating fixed-width 128-integer <code>SIMD</code> blocks in Topic 2.2!
                </li>
              </ul>
              <Callout kind="production" title="From VByte to SIMD Block Packing">
                <code>VByte</code> is still used for short tail posting lists (&lt; 128 postings) where a 128-integer
                block header would add overhead. For longer lists, Lucene and Tantivy switch to 128-integer{' '}
                <code>FOR</code> / <code>PFOR-DELTA</code> / <code>SIMD-BP128</code> blocks.
              </Callout>
            </>
          ),
          terms: ['Gap-Delta Encoding', 'Variable-Byte (VByte)'],
          references: [
            {
              label: 'Managing Gigabytes (Ch. 3: Index Compression — Elias, Golomb, VByte)',
              authors: 'Witten, I. H., Moffat, A., & Bell, T. C.',
              venue: 'Morgan Kaufmann (2nd ed.)',
              year: 1999,
            },
          ],
        },
        {
          id: 'ir-check-postings-deltas',
          title: 'Diagnostic Check: Posting Lists, Positions & Gap-Deltas',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 2.1.2',
          fragments: 0,
          takeaway:
            'Sorted docIDs enable O(|A|+|B|) merge intersection and positive gap-deltas, while VByte’s data-dependent continuation branch caps CPU decode throughput.',
          visual: (
            <CheckQuestion
              scenario='Term "index" appears in docIDs [500, 502, 505, 800]. A search engine switches from raw 32-bit docIDs to gap-delta Variable-Byte (VByte) encoding, while storing positional offsets in a separate .pos file.'
              prompt="What is the encoded gap sequence (with docID₀ = 0), and why does VByte still bottleneck modern CPUs on long posting lists?"
              options={[
                {
                  id: 'a',
                  label: 'Gaps [500, 2, 3, 295]; 0x80 continuation bit causes branch mispredicts',
                  detail: 'Mixed 1-byte and 2-byte gaps break speculative branch prediction.',
                },
                {
                  id: 'b',
                  label: 'Gaps [500, 2, 3, 295]; gap-deltas break O(|A|+|B|) sorted list merges',
                  detail: 'Delta decoding prevents scanning two posting lists concurrently.',
                },
                {
                  id: 'c',
                  label: 'Gaps [500, 502, 3, 295]; .pos offset lookup stalls on 7-bit payloads',
                  detail: 'Separating .doc and .pos forces random reads for every term.',
                },
                {
                  id: 'd',
                  label: 'Gaps [500, 2, 3, 800]; VByte uses 8 payload bits with fixed padding',
                  detail: 'Byte alignment expands tiny gaps to full 32-bit machine words.',
                },
              ]}
              correctId="a"
              explanation="With base 0, the gap-deltas are [500, 502−500=2, 505−502=3, 800−505=295]. In VByte, 2 and 3 fit in 1 byte (< 128) while 500 and 295 need 2 bytes (≥ 128). Testing the 0x80 continuation bit per byte creates unpredictable branches on mixed gap widths, stalling superscalar CPU pipelines."
            />
          ),
          notes: (
            <>
              <p>
                Notice why Option B is false: decoding gap-deltas is a trivial running sum <code>docID += gap</code>, so
                two-pointer sorted merge intersection stays <MathFormula tex="O(|A| + |B|)" />!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
