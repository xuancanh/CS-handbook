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

function ThreeDocCorpusSvg() {
  return (
    <svg
      viewBox="0 0 840 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Three tiny documents tokenized and normalized into a term-document matrix and inverted posting lists for Boolean AND intersection"
    >
      <defs>
        <marker id="ir04-3d-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="ir04-3d-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>
      <rect x="10" y="10" width="820" height="216" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="26" y="32" fontSize="11.4" fontWeight="700" fill="var(--text)">
        Worked 3-Document Corpus: Raw Text -&gt; Normalized Tokens -&gt; Inverted Posting Lists
      </text>

      {/* Panel 1: Raw Docs */}
      <rect x="24" y="46" width="248" height="166" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="38" y="66" fontSize="10.4" fontWeight="700" fill="var(--accent)">
        1. Raw Corpus (N = 3 Docs)
      </text>
      <text x="38" y="88" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text)">
        Doc 1: &quot;Fast Search indexes text&quot;
      </text>
      <text x="38" y="108" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text)">
        Doc 2: &quot;Search index maps words&quot;
      </text>
      <text x="38" y="128" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text)">
        Doc 3: &quot;Linear grep scans bytes&quot;
      </text>
      <rect x="38" y="146" width="220" height="52" rx="5" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="48" y="164" fontSize="8.9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        Linear grep scan: O(N * L) bytes
      </text>
      <text x="48" y="182" fontSize="8.6" fill="var(--text-secondary)">
        1M docs x 4 KB = 4 GB read/query!
      </text>

      <line x1="274" y1="128" x2="300" y2="128" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#ir04-3d-arr)" />

      {/* Panel 2: Tokenize + Normalize */}
      <rect x="306" y="46" width="232" height="166" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="320" y="66" fontSize="10.4" fontWeight="700" fill="var(--accent)">
        2. Tokenize + Normalize
      </text>
      <text x="320" y="88" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text)">
        1 -&gt; [fast, search, index, text]
      </text>
      <text x="320" y="108" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text)">
        2 -&gt; [search, index, map, word]
      </text>
      <text x="320" y="128" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text)">
        3 -&gt; [linear, grep, scan, byte]
      </text>
      <rect x="320" y="146" width="204" height="52" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="330" y="164" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--text)">
        Lowercase + stem both docs
      </text>
      <text x="330" y="182" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--accent)">
        (&quot;indexes&quot; -&gt; &quot;index&quot;)
      </text>

      <line x1="540" y1="128" x2="566" y2="128" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#ir04-3d-ok)" />

      {/* Panel 3: Inverted Postings */}
      <rect x="572" y="46" width="244" height="166" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="586" y="66" fontSize="10.4" fontWeight="700" fill="var(--ok)">
        3. Inverted Posting Lists
      </text>
      <text x="586" y="88" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text)">
        &quot;index&quot;  (df=2) -&gt; [1, 2]
      </text>
      <text x="586" y="106" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text)">
        &quot;search&quot; (df=2) -&gt; [1, 2]
      </text>
      <text x="586" y="124" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        &quot;grep&quot;   (df=1) -&gt; [3]
      </text>
      <text x="586" y="142" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        &quot;linear&quot; (df=1) -&gt; [3]
      </text>
      <rect x="586" y="154" width="216" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="596" y="171" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Query: &quot;search AND index&quot;
      </text>
      <text x="596" y="187" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--text)">
        [1, 2] ∩ [1, 2] = [1, 2] (0 reads!)
      </text>
    </svg>
  );
}

function IncidenceVsInvertedSvg() {
  return (
    <svg
      viewBox="0 0 840 240"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of O(N*L) linear scan, sparse O(|V|*N) term-document incidence matrix, and sorted dictionary with variable-length postings lists"
    >
      <rect x="10" y="10" width="820" height="220" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="26" y="33" fontSize="11.6" fontWeight="700" fill="var(--text)">
        Unstructured Search Storage: Sparse Incidence Matrix vs. Inverted Dictionary + Postings
      </text>

      {/* Panel A: Linear Scan & Incidence Matrix */}
      <rect x="24" y="48" width="386" height="168" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="40" y="69" fontSize="10.8" fontWeight="700" fill="var(--danger)">
        A. Linear Scan &amp; Term-Doc Incidence Matrix
      </text>
      <text x="40" y="88" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        1M docs x 500K terms = 5e11 bits (~62.5 GB mostly 0s!)
      </text>
      <rect x="40" y="100" width="354" height="72" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="54" y="118" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        term \ docID | d1  d2  d3  d4  d5  d6 ... d1M
      </text>
      <text x="54" y="136" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        &quot;index&quot;      |  1   0   0   1   0   1 ...  0
      </text>
      <text x="54" y="153" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        &quot;skip&quot;       |  0   1   0   0   0   0 ...  0
      </text>
      <text x="40" y="198" fontSize="9.5" fill="var(--danger)">
        99.9%+ zeros waste Random-Access Memory (RAM) &amp; Central Processing Unit (CPU) cache
      </text>

      {/* Panel B: Sorted Dictionary + Postings */}
      <rect x="430" y="48" width="386" height="168" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="446" y="69" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        B. Sorted Dictionary + Variable-Length Postings
      </text>
      <text x="446" y="88" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Store ONLY 1-entries as sorted docID arrays: O(tokens)
      </text>
      <rect x="446" y="100" width="354" height="72" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="460" y="119" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--accent)">
        &quot;index&quot; (Document Freq df=3) -&gt; [1, 4, 6]
      </text>
      <text x="460" y="138" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--accent)">
        &quot;skip&quot;  (df=1)  -&gt; [2]
      </text>
      <text x="460" y="157" fontSize="9.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Sorted by ascending docID for linear O(x+y) merge
      </text>
      <text x="446" y="198" fontSize="9.5" fill="var(--ok)">
        1M docs x 300 unique terms -&gt; ~1.2 GB raw (~300 MB compressed)
      </text>
    </svg>
  );
}

function DfOrderAndSkipSvg() {
  return (
    <svg
      viewBox="0 0 840 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Query optimization ordering Boolean AND terms by ascending document frequency and adding sqrt(L) skip pointers on sorted postings lists"
    >
      <defs>
        <marker id="ir04-arr-skip" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>
      <rect x="10" y="10" width="820" height="216" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="26" y="33" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Optimal Boolean AND Execution: Ascending df Ordering + sqrt(L) Skip Pointers
      </text>

      {/* Top row: Rare list */}
      <text x="28" y="76" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        List A (&quot;skip&quot;, df=2):
      </text>
      <rect x="190" y="58" width="52" height="26" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="216" y="75" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">5</text>
      <rect x="252" y="58" width="52" height="26" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="278" y="75" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">41</text>

      {/* Bottom row: Dense list with skip pointers */}
      <text x="28" y="142" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        List B (df=9, stride=3):
      </text>
      {[2, 5, 9, 14, 21, 28, 35, 41, 50].map((doc, idx) => {
        const bx = 190 + idx * 66;
        const isHit = doc === 5 || doc === 41;
        const isSkipNode = idx % 3 === 0;
        return (
          <g key={doc}>
            <rect
              x={bx}
              y="124"
              width="52"
              height="26"
              rx="5"
              fill={isHit ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
              stroke={isHit ? 'var(--ok)' : isSkipNode ? 'var(--purple)' : 'var(--border-strong)'}
              strokeWidth={isHit || isSkipNode ? 1.6 : 1.1}
            />
            <text
              x={bx + 26}
              y="141"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={isHit ? 'var(--ok)' : 'var(--text)'}
            >
              {doc}
            </text>
          </g>
        );
      })}

      {/* Skip arcs above List B (y=124 -> curve up to y=102, clear of List A at y=84!) */}
      <path
        d="M 216 124 Q 315 98 414 124"
        fill="none"
        stroke="var(--purple)"
        strokeWidth="1.6"
        markerEnd="url(#ir04-arr-skip)"
      />
      <path
        d="M 414 124 Q 513 98 612 124"
        fill="none"
        stroke="var(--purple)"
        strokeWidth="1.6"
        markerEnd="url(#ir04-arr-skip)"
      />
      <text x="414" y="96" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        skip(14) -&gt; 35 &lt;= 41 (JUMP!)
      </text>

      {/* Bottom Rule Banner */}
      <rect x="26" y="168" width="788" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="420" y="187" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Rule 1: Always intersect smallest df first so candidate ceiling &lt;= min(df_i).
      </text>
      <text x="420" y="203" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Rule 2: Stride = floor(sqrt(L)) balances skip comparisons vs. skipped postings; requires immutable segments.
      </text>
    </svg>
  );
}

function BooleanVsVsmSvg() {
  return (
    <svg
      viewBox="0 0 840 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Boolean Feast-or-Famine retrieval failing to rank results compared to Bag-of-Words Vector Space Model ranking by cosine angle"
    >
      <rect x="10" y="10" width="820" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="26" y="33" fontSize="11.6" fontWeight="700" fill="var(--text)">
        Why Boolean Retrieval Breaks Ranked Search -&gt; Vector Space Model (VSM)
      </text>

      {/* Left: Boolean Feast or Famine */}
      <rect x="24" y="48" width="386" height="160" rx="8" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="40" y="70" fontSize="10.8" fontWeight="700" fill="var(--warn)">
        1. Boolean Feast-or-Famine Trap
      </text>
      <text x="40" y="94" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Strict AND (4 terms): 0 results (1 missing term kills match)
      </text>
      <text x="40" y="114" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Broad OR  (4 terms): 500,000 hits (all tied at score = 1!)
      </text>
      <text x="40" y="142" fontSize="9.6" fill="var(--text-secondary)">
        No partial credit for matching 3 of 4 query words, and no way to
      </text>
      <text x="40" y="158" fontSize="9.6" fill="var(--text-secondary)">
        distinguish a doc mentioning a term 1x vs. an entire tutorial.
      </text>
      <text x="40" y="188" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Boolean returns an UNRANKED SET, not a ranked list!
      </text>

      {/* Right: Vector Space Geometry */}
      <rect x="430" y="48" width="386" height="160" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="446" y="70" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        2. Bag-of-Words VSM Geometry in R^|V|
      </text>

      {/* Axes for 2D vector illustration */}
      <line x1="472" y1="186" x2="660" y2="186" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="472" y1="186" x2="472" y2="88" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="666" y="190" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">t1 (vector)</text>
      <text x="476" y="86" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">t2 (index)</text>

      {/* Query vector */}
      <line x1="472" y1="186" x2="590" y2="104" stroke="var(--accent)" strokeWidth="2.2" />
      <text x="595" y="102" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">q (query)</text>

      {/* Doc A aligned */}
      <line x1="472" y1="186" x2="562" y2="112" stroke="var(--ok)" strokeWidth="2.2" />
      <text x="568" y="122" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">d_A (small angle theta)</text>

      {/* Doc B long/skewed */}
      <line x1="472" y1="186" x2="652" y2="164" stroke="var(--danger)" strokeWidth="2.0" strokeDasharray="4 2" />
      <text x="656" y="162" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">d_B (long, skewed)</text>

      <text x="688" y="114" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Score = cos(theta)</text>
      <text x="688" y="130" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--ok)">Smaller theta -&gt; #1</text>
    </svg>
  );
}

export const booleanPostingsAndVsmTopic: Topic = {
  id: 'boolean-postings-and-vsm',
  number: '1.1',
  title: 'Boolean Retrieval, Postings Merge & Vector Space Model',
  summary:
    'Progress from linear text scans and sparse incidence matrices to sorted postings lists, O(x+y) two-pointer merges, ascending df ordering with sqrt(L) skip pointers, and Bag-of-Words TF-IDF Cosine Similarity with L2 length normalization.',
  status: 'ready',
  sections: [
    {
      id: 'unstructured-search-and-boolean-postings',
      number: '1.1.1',
      title: 'Unstructured Search, Incidence Matrices & Linear Postings Merge',
      depth: 'concept',
      summary:
        'Understand why linear scans and incidence matrices fail at scale, trace Boolean AND/OR/NOT two-pointer merges in O(x+y) time, and optimize multi-term intersections via ascending document frequency (df) and sqrt(L) skip pointers.',
      prerequisites: [],
      terms: [
        'Information Retrieval (IR)',
        'Term-Document Incidence Matrix',
        'Inverted Index & Postings List',
        'Document Frequency (df)',
        'Skip Pointers (sqrt(L))',
      ],
      slides: [
        {
          id: 'ir04-cold-three-doc-corpus',
          title: 'Starting From Scratch: A 3-Document Search Engine vs. Linear grep',
          subtitle:
            'Why scanning raw bytes fails at scale, and how tokenization, normalization, and inverted posting lists answer queries without reading documents',
          tag: 'Concept · Cold On-Ramp',
          fragments: 2,
          takeaway:
            'Linear grep scans O(N * L) bytes on every query; an Inverted Index flips docs->words into sorted term->[docID] posting lists once at index time so Boolean AND intersects tiny ID arrays.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ThreeDocCorpusSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Tokenization &amp; Normalization Vocabulary</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      <strong>Tokenization</strong> splits raw strings into words; <strong>Normalization</strong> lowercases
                      and strips endings (<code>&quot;Search&quot; → &quot;search&quot;</code>,{' '}
                      <code>&quot;indexes&quot; → &quot;index&quot;</code>) so queries and documents share identical keys.
                      Each document gets an integer <strong>Document Identifier (<code>docID</code>)</strong>{' '}
                      (<MathFormula tex="1, 2, 3" />).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Inverted Posting Lists &amp; Document Frequency (df)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Instead of storing <em>doc → words</em>, an <strong>Inverted Index</strong> stores{' '}
                      <code>term → [sorted docIDs]</code> (a <strong>posting list</strong>) plus{' '}
                      <strong>Document Frequency (<code>df</code>)</strong>—the count of distinct docs containing that
                      term (here <MathFormula tex="\text{df}(\text{search}) = 2" /> out of <MathFormula tex="N = 3" />).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Imagine you are building a search engine completely from scratch on three short text files: <code>Doc 1</code>,{' '}
                <code>Doc 2</code>, and <code>Doc 3</code> (shown in Panel 1 above). If you use a naive command-line scan
                like <code>grep</code>, every single user query has to read every character of every document from start to
                finish—costing <MathFormula tex="O(N \cdot L)" /> byte reads where <MathFormula tex="N" /> is the number
                of documents and <MathFormula tex="L" /> is average document length in bytes. On 3 documents that takes
                microseconds; on 1,000,000 documents of 4 KB (4 GB), every single query reads 4 GB of memory or disk!
              </p>
              <p>
                Follow the three panels in the diagram left-to-right to see how Information Retrieval solves this once
                up front:
              </p>
              <ul>
                <li>
                  <strong>Panel 2 (Tokenize + Normalize):</strong> We split each document into word tokens, lowercase
                  everything (so <code>&quot;Search&quot;</code> matches <code>&quot;search&quot;</code>), and reduce
                  plurals/inflections (so <code>&quot;indexes&quot;</code> in Doc 1 and <code>&quot;index&quot;</code> in
                  Doc 2 collapse to the same key <code>&quot;index&quot;</code>).
                </li>
                <li>
                  <strong>Panel 3 (Inverted Posting Lists):</strong> We invert the map from <em>document → words</em> to{' '}
                  <em>word → sorted list of docIDs</em>. To answer <code>&quot;search AND index&quot;</code>, the engine
                  never opens Doc 3 at all—it only reads the two tiny arrays <code>[1, 2]</code> and{' '}
                  <code>[1, 2]</code> and intersects them!
                </li>
              </ul>
            </>
          ),
          terms: ['Information Retrieval (IR)', 'Inverted Index & Postings List', 'Document Frequency (df)'],
          references: [
            {
              label: 'Introduction to Information Retrieval (Ch. 1: Boolean Retrieval)',
              authors: 'Manning, C. D., Raghavan, P., & Schütze, H.',
              venue: 'Cambridge University Press',
              year: 2008,
            },
          ],
        },
        {
          id: 'ir04-unstructured-search-incidence',
          title: 'Scaling Up: Why Incidence Matrices Explode vs. Inverted Postings',
          subtitle:
            'Information Retrieval (IR) replaces O(N · L) linear byte scans and massive sparse bit matrices with sorted Document Identifier (docID) postings lists',
          tag: 'Concept · IR Foundations',
          fragments: 2,
          takeaway:
            'A Term-Document Incidence Matrix wastes 99.9%+ of RAM on zeros; an Inverted Index stores only non-zero entries as sorted docID postings lists keyed by a sorted dictionary.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <IncidenceVsInvertedSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Dense Bit Matrices Fail</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      With <MathFormula tex="|V| = 500{,}000" /> vocabulary terms and <MathFormula tex="N = 10^6" />{' '}
                      documents, a dense <MathFormula tex="|V| \times N" /> yes/no table needs{' '}
                      <MathFormula tex="5 \times 10^{11}" /> bits (~62.5 GB)—even though 99.9%+ of cells are zero!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Dictionary + Postings Compression
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Indexing maps each vocabulary term <MathFormula tex="t \in V" /> to its{' '}
                      <strong>Document Frequency (df)</strong> and a sorted list of matching{' '}
                      <strong>Document Identifiers (docIDs)</strong>, shrinking 62.5 GB of sparse bits to ~300 MB of
                      gap-encoded integers.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Once you understand our 3-document inverted index, ask the natural systems question: <em>why not just
                keep a simple 2D table (rows = words, columns = documents, entries = 1 or 0)</em>? That structure is
                called a <strong>Term-Document Incidence Matrix</strong> (shown in Panel A above).
              </p>
              <ul>
                <li>
                  <strong>Why Panel A (Incidence Matrix) breaks at 1M docs:</strong> If a corpus of{' '}
                  <MathFormula tex="N = 1{,}000{,}000" /> documents contains <MathFormula tex="|V| = 500{,}000" /> unique
                  vocabulary words, storing one bit per cell consumes <MathFormula tex="500{,}000 \times 1{,}000{,}000 = 5 \times 10^{11}" />{' '}
                  bits (<MathFormula tex="\approx 62.5\text{ GB}" />). Because each 300-word document only uses 0.06% of
                  the vocabulary, 99.94% of that 62.5 GB is empty zeros!
                </li>
                <li>
                  <strong>How Panel B (Dictionary + Postings) fixes it:</strong> We store <em>only the 1s</em>. The{' '}
                  <strong>Dictionary</strong> holds each term string alongside its document count <code>df</code> and a
                  pointer to a variable-length array of sorted <code>docID</code>s called a <strong>posting list</strong>.
                  With ~300 unique terms per doc, 1M docs produce 300M postings (~1.2 GB raw integers, or ~300 MB once
                  compressed in Chapter 2).
                </li>
              </ul>
            </>
          ),
          terms: ['Term-Document Incidence Matrix'],
          references: [
            {
              label: 'Introduction to Information Retrieval (Ch. 1: Boolean Retrieval)',
              authors: 'Manning, C. D., Raghavan, P., & Schütze, H.',
              venue: 'Cambridge University Press',
              year: 2008,
            },
          ],
        },
        {
          id: 'ir04-boolean-two-pointer-merge',
          title: 'Worked Boolean AND / OR / NOT: The O(x + y) Two-Pointer Merge',
          subtitle:
            'Because postings lists are strictly sorted by Document Identifier (docID), intersection, union, and difference run in single-pass linear time',
          tag: 'Mechanism · Pointer Merge',
          fragments: 0,
          takeaway:
            'Two-pointer merging advances only the smaller docID cursor on mismatch, finishing A AND B in at most x + y comparisons—while standalone NOT A requires O(N) universe complement.',
          visual: (
            <StateTrace
              title="Worked Two-Pointer Merge: postings(&quot;search&quot;) = [2, 5, 8, 12, 19] AND postings(&quot;engine&quot;) = [1, 5, 12, 14, 19, 25]"
              columns={['Cursor / Variable', 'State', 'Action']}
              steps={[
                {
                  label: 'Init (p1=0, p2=0)',
                  summary: 'Compare docID 2 vs docID 1. Since 1 < 2, advance p2 without touching p1.',
                  state: {
                    'p1 ("search")': 'idx 0 -> docID 2',
                    'p2 ("engine")': 'idx 0 -> docID 1',
                    'Match?': 'No (2 > 1 -> advance p2)',
                    'Output []': '[]',
                  },
                },
                {
                  label: 'Step 2 (p1=0, p2=1)',
                  summary: 'Compare docID 2 vs docID 5. Now 2 < 5, so advance p1.',
                  state: {
                    'p1 ("search")': 'idx 0 -> docID 2',
                    'p2 ("engine")': 'idx 1 -> docID 5',
                    'Match?': 'No (2 < 5 -> advance p1)',
                    'Output []': '[]',
                  },
                },
                {
                  label: 'Step 3 (p1=1, p2=1)',
                  summary: 'Both cursors hit docID 5! Emit 5 and advance BOTH p1 and p2.',
                  status: 'ok',
                  state: {
                    'p1 ("search")': 'idx 1 -> docID 5',
                    'p2 ("engine")': 'idx 1 -> docID 5',
                    'Match?': 'YES (emit 5, p1++, p2++)',
                    'Output []': '[5]',
                  },
                },
                {
                  label: 'Step 4–6 (8, 12)',
                  summary: 'p1=8 < 12 advances to 12; 12 == 12 matches! Emit 12 and advance both.',
                  status: 'ok',
                  state: {
                    'p1 ("search")': 'idx 3 -> docID 12',
                    'p2 ("engine")': 'idx 2 -> docID 12',
                    'Match?': 'YES (emit 12, p1++, p2++)',
                    'Output []': '[5, 12]',
                  },
                },
                {
                  label: 'Step 7–8 (19)',
                  summary: 'p2 skips 14 (< 19) to 19; 19 == 19 matches! p1 hits end of list -> terminate early (25 unvisited).',
                  status: 'ok',
                  state: {
                    'p1 ("search")': 'END (exhausted after 19)',
                    'p2 ("engine")': 'idx 4 -> docID 19 (halts before 25)',
                    'Match?': 'YES (emit 19, terminate)',
                    'Output []': '[5, 12, 19]',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through the <code>StateTrace</code> above step by step to see why keeping posting lists sorted in
                ascending <code>docID</code> order makes intersections linear (<MathFormula tex="O(x + y)" /> comparisons
                for lists of length <MathFormula tex="x" /> and <MathFormula tex="y" />):
              </p>
              <ul>
                <li>
                  <strong>Initialize &amp; Advance Smaller Cursor (Init → Step 2):</strong> Start cursor <code>p1</code>{' '}
                  at index 0 of <code>&quot;search&quot;</code> (<code>docID = 2</code>) and <code>p2</code> at index 0
                  of <code>&quot;engine&quot;</code> (<code>docID = 1</code>). Because <MathFormula tex="1 &lt; 2" /> and
                  both lists are sorted ascending, <code>docID 1</code> can never appear later in <code>&quot;search&quot;</code>
                  —so we safely discard <code>1</code> by advancing <code>p2</code> alone. Now <code>2 &lt; 5</code>, so
                  we advance <code>p1</code>.
                </li>
                <li>
                  <strong>Match &amp; Early Termination (Steps 3–8):</strong> At <code>docID = 5</code>,{' '}
                  <code>12</code>, and <code>19</code>, both cursors match, so we emit the hit and advance{' '}
                  <em>both</em> pointers. As soon as <code>p1</code> runs past <code>19</code>, the intersection stops
                  immediately—never even reading <code>docID = 25</code> in list 2!
                </li>
                <li>
                  <strong>OR &amp; NOT Operators:</strong> <code>A OR B</code> emits the smaller cursor (deduplicating on
                  equality) until <em>both</em> lists finish (<MathFormula tex="O(x + y)" />).{' '}
                  <code>A AND NOT B</code> emits <code>A[p1]</code> whenever <code>A[p1] &lt; B[p2]</code>. By contrast,
                  standalone <code>NOT B</code> must return all <MathFormula tex="N" /> corpus documents absent from{' '}
                  <code>B</code> (<MathFormula tex="O(N)" /> work).
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'ir04-df-ordering-and-skip-pointers',
          title: 'Query Optimization: Ascending df Ordering & sqrt(L) Skip Pointers',
          subtitle:
            'Why intersecting rarest terms first shrinks candidate sets immediately, and how skip pointers bypass dense posting blocks',
          tag: 'Mechanism · Query Optimizer',
          fragments: 2,
          takeaway:
            'Order multi-term Boolean AND queries by ascending Document Frequency (df) so intermediate arrays shrink fast, and attach stride floor(sqrt(L)) skip pointers on immutable postings lists.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <DfOrderAndSkipSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Ascending df Query Planning</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      For <code>A AND B AND C</code> with <MathFormula tex="\text{df}(A)=50{,}000" />,{' '}
                      <MathFormula tex="\text{df}(B)=20{,}000" />, <MathFormula tex="\text{df}(C)=120" />, executing{' '}
                      <code>(C AND B) AND A</code> bounds intermediate output to <MathFormula tex="\le 120" /> docs
                      instead of scanning 70,000 postings first!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Why Stride = sqrt(L) &amp; Immutability
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Too-frequent skips bloat memory and pointer checks; too-rare skips barely jump. Stride{' '}
                      <MathFormula tex="\lfloor\sqrt{L}\rfloor" /> balances both—and works cleanly on{' '}
                      <strong>immutable</strong> segments where insertions never shift offsets.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the diagram from top to bottom to see how two simple rules eliminate 90%+ of pointer comparisons in
                multi-term Boolean queries:
              </p>
              <ul>
                <li>
                  <strong>Rule 1 (Ascending <code>df</code> Planning):</strong> Always intersect the rarest terms first!
                  In the diagram, List A (<code>&quot;skip&quot;</code>) has only <code>df = 2</code> docs (
                  <code>[5, 41]</code>), while List B has <code>df = 9</code> docs. Intersecting smallest{' '}
                  <code>df</code> first guarantees the running candidate set never exceeds{' '}
                  <MathFormula tex="\min(\text{df}_i)" />. Even for mixed queries like <code>(A OR B) AND C</code>,
                  estimate the union size conservatively as <MathFormula tex="\text{df}(A) + \text{df}(B)" /> and execute
                  the smallest branch first.
                </li>
                <li>
                  <strong>Rule 2 (Skip Pointers):</strong> Look at the purple curved arcs above List B (length{' '}
                  <MathFormula tex="L = 9" />, stride <MathFormula tex="\lfloor\sqrt{9}\rfloor = 3" />). After matching{' '}
                  <code>5</code>, List A asks for <code>41</code>. At node <code>14</code>, the skip pointer peeks ahead
                  to <code>35</code>; because <MathFormula tex="35 \le 41" />, List B leaps straight from <code>14</code>{' '}
                  to <code>35</code>, bypassing <code>21</code> and <code>28</code> without inspecting them!
                </li>
              </ul>
              <Callout kind="production" title="Skip Pointers in Modern Engines">
                Moffat &amp; Zobel (1996) analyzed optimal skip intervals over compressed postings. Modern engines like
                Apache Lucene embed block-level skip tables (or Roaring Bitmap bitsets for dense filters) inside
                immutable write-once segments so skips never get invalidated by concurrent writes.
              </Callout>
            </>
          ),
          terms: ['Document Frequency (df)', 'Skip Pointers (sqrt(L))'],
          references: [
            {
              label: 'Self-Indexing Inverted Files for Fast Text Retrieval',
              authors: 'Moffat, A., & Zobel, J.',
              venue: 'ACM Transactions on Information Systems (TOIS), 14(4), pp. 349–379',
              year: 1996,
            },
          ],
        },
        {
          id: 'ir04-check-boolean-merge',
          title: 'Diagnostic Check: Postings Merge, df Ordering & Skip Pointers',
          subtitle: 'Predict -> Observe -> Explain',
          tag: 'Retrieval Check · Section 1.1.1',
          fragments: 0,
          takeaway:
            'Ascending df ordering caps intermediate size at min(df), while stride-sqrt(L) skip pointers accelerate asymmetric intersections (|A| << |B|) on immutable postings.',
          visual: (
            <CheckQuestion
              scenario='A query runs "database AND transaction AND lock_free_ring" across 10M docs, with df("database") = 400,000, df("transaction") = 150,000, and df("lock_free_ring") = 45. A postings list of length L = 400,000 uses skip pointers.'
              prompt="Which execution plan minimizes pointer comparisons, and what is the textbook skip-pointer stride for L = 400,000?"
              options={[
                {
                  id: 'a',
                  label: 'Intersect "database" AND "transaction" first; stride = L / 2 = 200,000',
                  detail: 'Merging the two largest lists first scans up to 550,000 postings unnecessarily.',
                },
                {
                  id: 'b',
                  label: 'Start with "lock_free_ring" (df=45) against "transaction", then "database"; stride = sqrt(400,000) ≈ 632',
                  detail: 'Smallest df caps the intermediate list at <= 45 docIDs, letting skip pointers leap over ~632-entry blocks.',
                },
                {
                  id: 'c',
                  label: 'Run NOT("database") complement first; stride = log2(400,000) ≈ 19',
                  detail: 'Standalone NOT scans O(N) universe docIDs, and log2 stride creates excessive skip overhead.',
                },
                {
                  id: 'd',
                  label: 'Query term order does not affect work because O(x + y + z) is identical in all permutations',
                  detail: 'Intermediate candidate sizes change dramatically when |A| << |B| and skip pointers are present.',
                },
              ]}
              correctId="b"
              explanation='Intersecting the rarest term ("lock_free_ring", df=45) first ensures the intermediate list has at most 45 docIDs. With skip pointers spaced every floor(sqrt(400,000)) = 632 entries on the dense lists, each of those 45 targets jumps directly across blocks instead of stepping through all 550,000 entries.'
            />
          ),
          notes: (
            <>
              <p>
                Take a moment to review why both rules work together: ascending <code>df</code> ordering shrinks the
                number of target <code>docID</code>s you have to look up, and stride-<MathFormula tex="\sqrt{L}" /> skip
                pointers let those few targets leap across dense blocks in <MathFormula tex="O(x + y/\sqrt{y})" /> steps
                instead of scanning every posting one by one when <MathFormula tex="x \ll y" />.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'vector-space-model-and-tfidf',
      number: '1.1.2',
      title: 'Bag-of-Words Vector Space Model, Sublinear TF-IDF & L2 Cosine',
      depth: 'mechanism',
      summary:
        'Move from unranked Boolean sets to the Bag-of-Words Vector Space Model (VSM), derive sublinear 1 + log10(tf) dampening and Inverse Document Frequency (idf), prove Euclidean (L2) Cosine length normalization, and bridge to SIMD intersections, SPLADE, and Staff sizing.',
      prerequisites: ['Section 1.1.1 (Inverted Postings & Document Frequency)'],
      terms: [
        'Vector Space Model (VSM)',
        'Bag-of-Words',
        'Term Frequency (tf)',
        'Inverse Document Frequency (idf)',
        'Cosine Similarity (L2 Norm)',
        'SMART Weighting (ltc.lnc)',
        'SPLADE',
      ],
      slides: [
        {
          id: 'ir04-boolean-limits-to-vsm',
          title: 'From Boolean Feast-or-Famine to the Bag-of-Words Vector Space Model',
          subtitle:
            'Representing queries and documents as weighted sparse vectors in R^|V| turns binary set matching into continuous ranked similarity',
          tag: 'Concept -> Mechanism · VSM',
          fragments: 2,
          takeaway:
            'The Vector Space Model (Salton et al. 1975) embeds documents and queries into a |V|-dimensional term space so partial matches receive ranked continuous scores.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <BooleanVsVsmSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. The Bag-of-Words Assumption</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Every unique vocabulary term <MathFormula tex="t \in V" /> becomes an orthogonal axis. A document
                      keeps only <em>which</em> words appear and their weights—discarding word order (hence{' '}
                      <code>&quot;dog bites man&quot;</code> = <code>&quot;man bites dog&quot;</code> in pure Bag-of-Words).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      2. Ranked Proximity Over Binary Gates
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Instead of throwing away a document missing 1 of 4 query terms, VSM computes the angle{' '}
                      <MathFormula tex="\theta(\vec{q}, \vec{d})" />—so strong matches on rare terms still rank high.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Look at the two halves of the diagram above to understand the jump from Boolean sets to ranked search:
              </p>
              <ul>
                <li>
                  <strong>Left Panel (Why Boolean Fails Users):</strong> With strict <code>AND</code> across 4 query
                  words, a great document missing just one synonym returns zero hits. Switching to broad <code>OR</code>{' '}
                  returns 500,000 hits all tied at &quot;matched = true,&quot; with no way to put a 10-mention tutorial
                  above a 1-mention footnote.
                </li>
                <li>
                  <strong>Right Panel (Vector Space Geometry):</strong> Salton, Wong &amp; Yang (1975) turned each
                  vocabulary term into an axis (e.g., <MathFormula tex="t_1" /> = <code>&quot;vector&quot;</code>,{' '}
                  <MathFormula tex="t_2" /> = <code>&quot;index&quot;</code>). Every document <MathFormula tex="\vec{d}" />{' '}
                  and query <MathFormula tex="\vec{q}" /> becomes an arrow in <MathFormula tex="\mathbb{R}^{|V|}" />.
                  Ranking by the cosine of angle <MathFormula tex="\theta" /> between <MathFormula tex="\vec{q}" /> and{' '}
                  <MathFormula tex="\vec{d}" /> puts aligned document <MathFormula tex="d_A" /> (small{' '}
                  <MathFormula tex="\theta" />) above skewed document <MathFormula tex="d_B" />—even when{' '}
                  <MathFormula tex="d_B" /> is longer!
                </li>
              </ul>
            </>
          ),
          terms: ['Vector Space Model (VSM)', 'Bag-of-Words'],
          references: [
            {
              label: 'A Vector Space Model for Automatic Indexing',
              authors: 'Salton, G., Wong, A., & Yang, C. S.',
              venue: 'Communications of the ACM, 18(11), pp. 613–620',
              year: 1975,
            },
          ],
        },
        {
          id: 'ir04-three-doc-tfidf-hand-trace',
          title: 'Worked Hand Calculation: TF-IDF & Cosine on Our 3-Doc Corpus',
          subtitle:
            'Compute tf, df, idf = log10(N / df), Euclidean norm ||d||_2, and Cosine Similarity by hand before scaling to millions of docs',
          tag: 'Mechanism · Hand Calculation',
          fragments: 2,
          takeaway:
            'Even on 3 tiny documents, IDF boosts rare discriminative words ("fast") over common words ("search"), and dividing by ||d||_2 turns raw overlap into a [0, 1] Cosine angle.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <StateTrace
                title='Hand Trace (N = 3 Docs): Query Q = "fast search" -> Doc 1: "fast search index", Doc 2: "search search index", Doc 3: "linear grep"'
                columns={['Term / Step', 'Formula & Plugged Numbers', 'Result']}
                steps={[
                  {
                    label: '1. Count tf & df',
                    summary: 'Term Frequency (tf) counts occurrences inside one doc; Document Frequency (df) counts how many of the N=3 docs contain the term.',
                    state: {
                      'tf("fast", D1..D3)': 'D1: 1,  D2: 0,  D3: 0  -> df("fast") = 1',
                      'tf("search", D1..D3)': 'D1: 1,  D2: 2,  D3: 0  -> df("search") = 2',
                      'tf("index", D1..D3)': 'D1: 1,  D2: 1,  D3: 0  -> df("index") = 2',
                    },
                  },
                  {
                    label: '2. Compute idf & wf',
                    summary: 'Inverse Document Frequency idf = log10(N / df) rewards rare terms; sublinear wf = 1 + log10(tf) dampens repetition.',
                    state: {
                      'idf("fast")': 'log10(3 / 1) = 0.477 (rare -> high weight!)',
                      'idf("search")': 'log10(3 / 2) = 0.176 (common -> lower weight)',
                      'wf("search", D2)': 'tf = 2 -> 1 + log10(2) = 1.301 (not 2.0!)',
                    },
                  },
                  {
                    label: '3. Build Weights w = wf * idf',
                    summary: 'Multiply wf by idf per document term and compute Euclidean L2 length ||d||_2 = sqrt(sum w^2).',
                    status: 'ok',
                    state: {
                      'Doc 1 weights [fast, search, index]': '[0.477, 0.176, 0.176], ||D1||_2 = 0.538',
                      'Doc 2 weights [fast, search, index]': '[0.000, 0.229, 0.176], ||D2||_2 = 0.289',
                      'Query Q weights [fast, search]': '[0.477, 0.176], ||Q||_2 = 0.508',
                    },
                  },
                  {
                    label: '4. Cosine Score = (Q . D)/(||Q|| ||D||)',
                    summary: 'Doc 1 matches rare "fast" + "search" and beats Doc 2 even though Doc 2 repeated "search" twice!',
                    status: 'ok',
                    state: {
                      'cos(Q, Doc 1)': '(0.477*0.477 + 0.176*0.176) / (0.508 * 0.538) = 0.946 (#1)',
                      'cos(Q, Doc 2)': '(0.000 + 0.176*0.229) / (0.508 * 0.289) = 0.274 (#2)',
                      'cos(Q, Doc 3)': '0 / (0.508 * ||D3||_2) = 0.000 (#3)',
                    },
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title" style={{ textTransform: 'none' }}>
                      Inline Symbol Key: tf, df, idf, wf, N
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <MathFormula tex="N" /> = total corpus docs (3); <MathFormula tex="\text{tf}_{t,d}" /> = count of
                      term <MathFormula tex="t" /> in doc <MathFormula tex="d" />; <MathFormula tex="\text{df}_t" /> =
                      docs containing <MathFormula tex="t" />; <MathFormula tex="\text{wf}_{t,d}" /> = sublinear weight;{' '}
                      <MathFormula tex="\text{idf}_t = \log_{10}(N/\text{df}_t)" /> = rarity multiplier.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                      Why Doc 1 Beats Doc 2 (0.946 vs. 0.274)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Doc 2 repeats <code>&quot;search&quot;</code> twice, yet misses <code>&quot;fast&quot;</code> (
                      <MathFormula tex="\text{idf}=0.477" />). Sublinear <MathFormula tex="\text{wf}" /> +{' '}
                      <MathFormula tex="\text{idf}" /> rewards covering the rare query term cleanly!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through every single number in this 3-document hand trace with a pencil—once you see it on 3 docs,
                the exact same arithmetic scales to 100 million docs:
              </p>
              <ul>
                <li>
                  <strong>Step 1 (Raw Counts):</strong> Across our <MathFormula tex="N = 3" /> corpus,{' '}
                  <code>&quot;fast&quot;</code> appears only in Doc 1 (<MathFormula tex="\text{df} = 1" />), while{' '}
                  <code>&quot;search&quot;</code> and <code>&quot;index&quot;</code> appear in two docs (
                  <MathFormula tex="\text{df} = 2" />).
                </li>
                <li>
                  <strong>Step 2 (Rarity + Dampening):</strong> <MathFormula tex="\text{idf}(\text{fast}) = \log_{10}(3/1) = 0.477" />{' '}
                  is <MathFormula tex="2.7\times" /> larger than <MathFormula tex="\text{idf}(\text{search}) = \log_{10}(3/2) = 0.176" />.
                  Meanwhile, repeating <code>&quot;search&quot;</code> twice in Doc 2 only lifts its sublinear weight{' '}
                  <MathFormula tex="\text{wf}" /> from <MathFormula tex="1.000" /> to <MathFormula tex="1 + \log_{10}(2) = 1.301" />.
                </li>
                <li>
                  <strong>Steps 3–4 (Vectors &amp; Cosine):</strong> We multiply <MathFormula tex="\text{wf} \cdot \text{idf}" />{' '}
                  to build each vector, compute Euclidean length <MathFormula tex="\|d\|_2 = \sqrt{\sum w_{t,d}^2}" />,
                  and divide the dot product <MathFormula tex="\vec{Q} \cdot \vec{D}" /> by{' '}
                  <MathFormula tex="\|\vec{Q}\|_2 \|\vec{D}\|_2" />. Result: Doc 1 scores <strong>0.946</strong> and wins
                  decisively over Doc 2 (<strong>0.274</strong>) and Doc 3 (<strong>0.000</strong>).
                </li>
              </ul>
            </>
          ),
          terms: ['Term Frequency (tf)', 'Inverse Document Frequency (idf)'],
        },
        {
          id: 'ir04-tf-idf-sublinear-weighting',
          title: 'Term Frequency (tf), Sublinear Dampening & Inverse Document Frequency (idf)',
          subtitle:
            'Two orthogonal signals: local term repetition (with logarithmic diminishing returns) multiplied by global collection rarity',
          tag: 'Mechanism · Term Weighting',
          fragments: 2,
          takeaway:
            'Sublinear tf (1 + log10 tf) stops 100x keyword spam from scoring 100x higher, while idf = log10(N / df) suppresses common words like "the" in favor of discriminative rare terms.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <MetricChart
                title="Worked Sublinear TF & IDF Weights (Corpus N = 1,000,000 Documents)"
                defaultScale="linear"
                allowScaleToggle={false}
                items={[
                  {
                    label: 'tf=1 ("the", df=990,000)',
                    sublabel: 'weighted tf (wf)=1.0 x idf=0.0044',
                    value: 0.0044,
                    displayValue: '0.004 (stopword noise)',
                    tone: 'danger',
                  },
                  {
                    label: 'tf=1 ("index", df=10,000)',
                    sublabel: 'wf=1.0 x idf=2.00',
                    value: 2.0,
                    displayValue: '2.00 (moderate term)',
                    tone: 'accent',
                  },
                  {
                    label: 'tf=1 ("skip", df=100)',
                    sublabel: 'wf=1.0 x idf=4.00',
                    value: 4.0,
                    displayValue: '4.00 (rare discriminator)',
                    tone: 'ok',
                  },
                  {
                    label: 'tf=100 ("skip", sublinear)',
                    sublabel: 'wf=(1+log10(100))=3.0 x idf=4.00',
                    value: 12.0,
                    displayValue: '12.00 (3x not 100x!)',
                    tone: 'teal',
                  },
                ]}
                footnote="Note: under raw linear tf, tf=100 on 'skip' would jump to 400.0 instead of 12.0."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Sublinear Term Frequency (tf)</div>
                    <MathFormula
                      tex="\text{wf}_{t,d} = \begin{cases} 1 + \log_{10}(\text{tf}_{t,d}) & \text{if } \text{tf}_{t,d} &gt; 0 \\ 0 & \text{otherwise} \end{cases}"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Where <MathFormula tex="\text{tf}_{t,d}" /> is raw count of term <MathFormula tex="t" /> in doc{' '}
                      <MathFormula tex="d" /> and <MathFormula tex="\text{wf}_{t,d}" /> is dampened weight: seeing a word
                      10× does not mean 10× relevance (<MathFormula tex="1 \to 1.0,\; 10 \to 2.0,\; 100 \to 3.0" />).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Inverse Document Frequency (idf)
                    </div>
                    <MathFormula
                      tex="\text{idf}_t = \log_{10}\!\left(\frac{N}{\text{df}_t}\right), \quad w_{t,d} = \text{wf}_{t,d} \cdot \text{idf}_t"
                      display
                    />
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Here <MathFormula tex="N" /> = corpus doc count, <MathFormula tex="\text{df}_t" /> = distinct docs
                      with <MathFormula tex="t" />, and <MathFormula tex="w_{t,d}" /> = final term weight. Using{' '}
                      <code>df</code> instead of total Collection Frequency ensures one spam doc cannot skew{' '}
                      <code>idf_t</code>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Look at the bar chart above for a corpus of <MathFormula tex="N = 1{,}000{,}000" /> documents:
              </p>
              <ul>
                <li>
                  <strong>Stopwords vanish naturally:</strong> Because <code>&quot;the&quot;</code> appears in 990,000 of
                  1,000,000 docs, <MathFormula tex="\text{idf} = \log_{10}(1{,}000{,}000 / 990{,}000) = 0.0044" />—almost
                  zero weight! Meanwhile, rare <code>&quot;skip&quot;</code> (<MathFormula tex="\text{df} = 100" />) gets{' '}
                  <MathFormula tex="\log_{10}(10{,}000) = 4.00" />.
                </li>
                <li>
                  <strong>Why Karen Sparck Jones (1972) chose <code>df</code> over Collection Frequency (<code>cf</code>):</strong>{' '}
                  If one log file repeats <code>&quot;skip&quot;</code> 5,000 times, total occurrences (<code>cf</code>)
                  explode, yet <code>df</code> increases by just <code>+1</code> because it counts distinct documents.
                </li>
                <li>
                  <strong>Why sublinear dampening stops keyword stuffing:</strong> Repeating <code>&quot;skip&quot;</code>{' '}
                  100 times turns <MathFormula tex="\text{wf}" /> from 1.0 to <MathFormula tex="1 + \log_{10}(100) = 3.0" />{' '}
                  (score 12.0 instead of 400.0 under raw linear counts).
                </li>
              </ul>
            </>
          ),
          terms: ['Term Frequency (tf)', 'Inverse Document Frequency (idf)'],
          references: [
            {
              label: 'A Statistical Interpretation of Term Specificity and Its Application in Retrieval',
              authors: 'Sparck Jones, K.',
              venue: 'Journal of Documentation, 28(1), pp. 11–21',
              year: 1972,
            },
          ],
        },
        {
          id: 'ir04-cosine-l2-derivation',
          title: 'Cosine Similarity & Euclidean (L2) Length Normalization',
          subtitle:
            'Why raw dot products reward copy-pasted verbosity, and how dividing by L2 vector norms isolates topical direction',
          tag: 'Formal Derivation · Cosine',
          fragments: 0,
          takeaway:
            'Dividing every document vector by its Euclidean (L2) norm ||d||_2 guarantees Cosine Similarity lies in [0, 1] and stays invariant when a document is concatenated with itself.',
          visual: (
            <Derivation
              title="Deriving L2-Normalized TF-IDF Cosine Similarity (SMART ltc.lnc — System for the Mechanical Analysis and Retrieval of Text)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Raw Dot Product Bias Toward Long Documents',
                  tex: '\\text{score}_{\\text{dot}}(\\vec{q}, \\vec{d}) = \\sum_{t \\in q \\cap d} w_{t,q} \\cdot w_{t,d} \\implies \\vec{q} \\cdot (2\\vec{d}) = 2(\\vec{q} \\cdot \\vec{d})',
                  note: 'Duplicating a document doubles every raw weight (or inflates norm via extra words), rewarding length instead of focus.',
                },
                {
                  label: 'Euclidean (L2) Vector Norm',
                  tex: '\\|\\vec{d}\\|_2 = \\sqrt{\\sum_{t \\in d} w_{t,d}^2}, \\qquad \\hat{d} = \\frac{\\vec{d}}{\\|\\vec{d}\\|_2}',
                  note: 'Projecting d onto the unit hypersphere cancels pure length scaling: ||2d / ||2d||_2||_2 = 1.',
                },
                {
                  label: 'Cosine Similarity Formula',
                  tex: '\\cos(\\theta) = \\frac{\\vec{q} \\cdot \\vec{d}}{\\|\\vec{q}\\|_2 \\|\\vec{d}\\|_2} = \\sum_{t \\in q \\cap d} \\hat{q}_t \\cdot \\hat{d}_t \\in [0, 1]',
                  note: 'Since TF-IDF weights are non-negative, cos(theta) = 1 means identical term proportions and 0 means disjoint vocabularies.',
                },
                {
                  label: 'SMART ltc.lnc Optimization (Query-Only IDF)',
                  tex: 'w_{t,d}^{\\text{lnc}} = \\frac{1 + \\log_{10}(\\text{tf}_{t,d})}{\\|\\vec{d}\\|_2}, \\qquad w_{t,q}^{\\text{ltc}} = \\frac{(1 + \\log_{10}\\text{tf}_{t,q})\\cdot \\text{idf}_t}{\\|\\vec{q}\\|_2}',
                  note: 'Applying idf only on the query avoids recomputing millions of stored document L2 norms as N grows!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Step through the 4-stage derivation above to see why Cosine Similarity and SMART <code>ltc.lnc</code>{' '}
                work so cleanly at scale (where <MathFormula tex="\vec{q}, \vec{d}" /> are query and document weight
                vectors, <MathFormula tex="\|\vec{d}\|_2" /> is Euclidean length, and <MathFormula tex="\hat{d}" /> is
                the unit-length normalized vector):
              </p>
              <ul>
                <li>
                  <strong>Steps 1–3 (Unit-Sphere Projection):</strong> Dividing by <MathFormula tex="\|\vec{d}\|_2" />{' '}
                  normalizes every document vector onto length 1, so concatenating a document with itself leaves its
                  direction <MathFormula tex="\hat{d}" /> and cosine angle <MathFormula tex="\theta" /> completely
                  unchanged! Query-time scoring only loops over matching terms <MathFormula tex="t \in q \cap d" />.
                </li>
                <li>
                  <strong>Step 4 (SMART <code>ltc.lnc</code> Trick):</strong> In SMART notation, the first three letters
                  describe document weights (<strong>l</strong>ogarithmic tf, <strong>n</strong>o idf,{' '}
                  <strong>c</strong>osine norm) and the next three describe query weights (<strong>l</strong>og tf,{' '}
                  <strong>t</strong>f-idf, <strong>c</strong>osine norm). Putting <code>idf</code> only on the query
                  means stored document norms <MathFormula tex="\|\vec{d}\|_2" /> never go stale as new documents arrive!
                </li>
              </ul>
              <Callout kind="pitfall" title="Why L2 Cosine Still Over-Penalizes Multi-Topic Long Docs">
                While L2 normalization eliminates duplication bias, a 10-page manual covering 5 unrelated topics accumulates
                a large <MathFormula tex="\|\vec{d}\|_2" /> from its other sections, slightly hurting its cosine score on
                any single topic. Pivoted length normalization and <strong>Okapi BM25</strong> fix this!
              </Callout>
            </>
          ),
          terms: ['Cosine Similarity (L2 Norm)', 'SMART Weighting (ltc.lnc)'],
        },
        {
          id: 'ir04-vsm-internals-sota-staff',
          title: 'Internals, 2024–2026 SOTA & Staff Sizing: SIMD Intersections, SPLADE & Shard Skew',
          subtitle:
            'How inverted index engines execute sparse dot products via Single Instruction, Multiple Data (SIMD), learn Sparse Lexical and Expansion Model (SPLADE) weights, and size RAM/shard fleets',
          tag: 'Internals · SOTA · Staff Ops',
          fragments: 3,
          takeaway:
            'Production engines pair galloping/SIMD postings intersections and quantized L2 norms with learned sparse neural weights (SPLADE) while guarding against shard-local df skew.',
          visual: (
            <div className="lab-grid-3">
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">1. Hardware &amp; Engine Internals</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    When <MathFormula tex="|A| \ll |B|" />, engines swap linear merge for{' '}
                    <strong>galloping (exponential) search</strong> (<MathFormula tex="O(|A| \log(|B|/|A|))" />),
                    execute branchless <strong>Single Instruction, Multiple Data (SIMD)</strong> sorted block merges
                    (AVX2/NEON), and pack <MathFormula tex="\|\vec{d}\|_2" /> into 1-byte Lucene norms.
                  </p>
                </div>
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                    2. 2024–2026 SOTA: Learned Sparse (SPLADE)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <strong>Sparse Lexical and Expansion Model (SPLADE)</strong> (Formal et al. 2021; widespread in
                    2024–2026 hybrid search) uses a transformer to emit sparse positive weights + synonym expansions
                    directly into standard inverted postings—preserving exact-match precision with semantic recall!
                  </p>
                </div>
              </Fragment>
              <Fragment index={3} focusMode="highlight">
                <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                    3. Staff Sizing &amp; Shard df Skew
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <strong>Sizing:</strong> <MathFormula tex="10^8" /> docs <MathFormula tex="\times 300" /> unique
                    terms <MathFormula tex="= 3\cdot 10^{10}" /> postings (<MathFormula tex="\sim 60" /> GB compressed at
                    2 B/posting). <strong>Trap:</strong> Sharding unevenly skews local <code>df</code> unless the
                    coordinator merges global term stats first!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the three cards above—they connect classic 1975 VSM directly to modern 2024–2026 production
                search engineering:
              </p>
              <ul>
                <li>
                  <strong>Card 1 (Galloping + SIMD Intersections):</strong> When intersecting a tiny posting list{' '}
                  <MathFormula tex="|A| = 100" /> against a giant list <MathFormula tex="|B| = 10{,}000{,}000" />,
                  exponential (galloping) probes (<MathFormula tex="2^0, 2^1, 2^2, \dots" />) followed by binary search
                  jump straight to targets in <MathFormula tex="O(|A| \log(|B|/|A|))" /> time, while Single Instruction,
                  Multiple Data (<code>SIMD</code>) registers compare 8–16 <code>docID</code>s per CPU cycle.
                </li>
                <li>
                  <strong>Card 2 (SPLADE in Inverted Indexes):</strong> Unlike dense embedding models that store a
                  768-float vector per document in a multi-layer proximity graph index (Hierarchical Navigable Small World,{' '}
                  <code>HNSW</code>, covered in Chapter 8), <strong>SPLADE</strong> expands synonyms into ~99%-zero
                  sparse weights so they run inside standard inverted postings using the exact same dot-product loop!
                </li>
                <li>
                  <strong>Card 3 (Sizing &amp; Shard-Local <code>df</code> Skew):</strong> If Shard 1 has 90% of docs
                  about <code>&quot;kubernetes&quot;</code> and Shard 2 has 1%, computing local <code>idf</code> gives
                  Shard 1 a tiny weight and Shard 2 a huge weight—causing weak Shard 2 hits to outrank strong Shard 1
                  hits unless the coordinator gathers global <code>df</code> first!
                </li>
              </ul>
            </>
          ),
          terms: ['SPLADE'],
          references: [
            {
              label: 'SPLADE: Sparse Lexical and Expansion Model for First Stage Ranking',
              authors: 'Formal, T., Piwowarski, B., & Clinchant, S.',
              venue: 'Proceedings of the 44th ACM SIGIR, pp. 2288–2292',
              year: 2021,
            },
            {
              label: 'Introduction to Information Retrieval (Ch. 6: Scoring, Term Weighting & the Vector Space Model)',
              authors: 'Manning, C. D., Raghavan, P., & Schütze, H.',
              venue: 'Cambridge University Press',
              year: 2008,
            },
          ],
        },
        {
          id: 'ir04-check-tfidf-cosine',
          title: 'Diagnostic Check: Sublinear TF-IDF, IDF & L2 Cosine',
          subtitle: 'Predict -> Observe -> Explain',
          tag: 'Retrieval Check · Section 1.1.2',
          fragments: 0,
          takeaway:
            'Sublinear 1+log10(tf) caps repetition gain, idf prioritizes rare query terms via N/df, and L2 normalization prevents verbose documents from winning via sheer length.',
          visual: (
            <CheckQuestion
              scenario='In a 10,000-doc corpus, query "raft consensus" has df("raft") = 10 and df("consensus") = 1,000. Doc X is a concise 2-term note ("raft consensus"). Doc Y repeats "consensus" 1,000 times alongside 50 unrelated words and mentions "raft" 0 times.'
              prompt="Under SMART ltc.lnc (sublinear 1+log10(tf) + query idf + L2 cosine), why does Doc X outrank Doc Y—and what breaks if you remove BOTH sublinear tf and L2 normalization?"
              options={[
                {
                  id: 'a',
                  label: 'Doc Y wins ltc.lnc because 1+log10(1000) = 4.0 beats idf("raft") = 3.0; removing L2 changes nothing',
                  detail: 'Look at ||d_Y||_2 (diluted by 50 extra words) and compare idf("raft")=3.0 vs idf("consensus")=1.0.',
                },
                {
                  id: 'b',
                  label: 'idf("consensus") > idf("raft") because higher df produces larger log10(N/df)',
                  detail: 'idf = log10(N/df) is strictly decreasing in df: rarer terms have higher idf.',
                },
                {
                  id: 'c',
                  label: 'Both documents score 0.0 under ltc.lnc because Boolean AND requires every query term',
                  detail: 'VSM Cosine scores partial matches continuously; missing one term only zeros that coordinate.',
                },
                {
                  id: 'd',
                  label: 'Doc X wins ltc.lnc via high idf("raft")=3.0 and compact ||d_X||_2=sqrt(2); raw dot lets Doc Y win 1,000 to 4',
                  detail: 'Without sublinear dampening and L2 division, 1,000x raw repetition overwhelms missing "raft".',
                },
              ]}
              correctId="d"
              explanation='With N=10,000, idf("raft") = log10(10,000/10) = 3.0 while idf("consensus") = log10(10,000/1,000) = 1.0. Under raw dot product, Doc Y scores 1,000 * 1.0 = 1,000 vs Doc X scoring 1*3.0 + 1*1.0 = 4.0! Under SMART ltc.lnc, Doc Y gets dampened to 1+log10(1,000)=4.0 and divided by ||d_Y||_2 = sqrt(16 + 50) ≈ 8.12, giving ~0.156 cosine—far below Doc X (~0.894).'
            />
          ),
          notes: (
            <p>
              This exact calculation is why unnormalized raw TF-IDF dot product is vulnerable to SEO keyword stuffing, and
              why sublinear TF + L2 Cosine (or BM25 saturation in Chapter 3) is mandatory in real retrieval.
            </p>
          ),
        },
      ],
    },
  ],
};
