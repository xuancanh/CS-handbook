import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  MetricChart,
  StateTrace,
} from '@/primitives';

function RawBowFailuresSvg() {
  return (
    <svg
      viewBox="0 0 840 250"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Four failure modes of raw bag-of-words queries: synonym gap, unit and acronym drift, entity boundary loss, and ambiguous short intent"
    >
      <rect x="10" y="10" width="820" height="230" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="34" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Why Raw Bag-of-Words Best Matching 25 (Okapi BM25) Breaks on Real User Queries
      </text>

      {/* Card 1 */}
      <rect x="26" y="50" width="190" height="172" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="40" y="72" fontSize="10.4" fontWeight="700" fill="var(--danger)">
        1. Synonym Gap
      </text>
      <text x="40" y="94" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        q: &quot;laptop charger&quot;
      </text>
      <text x="40" y="114" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        doc: &quot;notebook AC adapter&quot;
      </text>
      <rect x="40" y="132" width="162" height="74" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="50" y="152" fontSize="9.2" fill="var(--danger)" fontWeight="700">
        Exact token overlap = 0!
      </text>
      <text x="50" y="170" fontSize="8.8" fill="var(--text-muted)">
        Needs controlled synonym
      </text>
      <text x="50" y="185" fontSize="8.8" fill="var(--text-muted)">
        maps &amp; semantic recall.
      </text>

      {/* Card 2 */}
      <rect x="226" y="50" width="190" height="172" rx="8" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.4" />
      <text x="240" y="72" fontSize="10.4" fontWeight="700" fill="var(--warn)">
        2. Unit / Acronym Drift
      </text>
      <text x="240" y="94" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        q: &quot;k8s 16gb pod&quot;
      </text>
      <text x="240" y="114" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        doc: &quot;kubernetes 16 gb&quot;
      </text>
      <rect x="240" y="132" width="162" height="74" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="250" y="152" fontSize="9.2" fill="var(--warn)" fontWeight="700">
        Token mismatch on both!
      </text>
      <text x="250" y="170" fontSize="8.8" fill="var(--text-muted)">
        Canonicalize &quot;16gb&quot;-&gt;&quot;16 gb&quot;
      </text>
      <text x="250" y="185" fontSize="8.8" fill="var(--text-muted)">
        &amp; &quot;k8s&quot;-&gt;&quot;kubernetes&quot;.
      </text>

      {/* Card 3 */}
      <rect x="426" y="50" width="190" height="172" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="440" y="72" fontSize="10.4" fontWeight="700" fill="var(--accent)">
        3. Entity Boundary Loss
      </text>
      <text x="440" y="94" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        q: &quot;new york times&quot;
      </text>
      <text x="440" y="114" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        bad: &quot;new&quot; AND &quot;york&quot; AND &quot;times&quot;
      </text>
      <rect x="440" y="132" width="162" height="74" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="450" y="152" fontSize="9.2" fill="var(--accent)" fontWeight="700">
        Matches &quot;New bike 3 times&quot;
      </text>
      <text x="450" y="170" fontSize="8.8" fill="var(--text-muted)">
        Named Entity Recognition
      </text>
      <text x="450" y="185" fontSize="8.8" fill="var(--text-muted)">
        (NER) binds multi-word span.
      </text>

      {/* Card 4 */}
      <rect x="626" y="50" width="190" height="172" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.4" />
      <text x="640" y="72" fontSize="10.4" fontWeight="700" fill="var(--purple)">
        4. Typo &amp; Price Constraint
      </text>
      <text x="640" y="94" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        q: &quot;iphon under $500&quot;
      </text>
      <text x="640" y="114" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        BM25 treats &quot;500&quot; as text!
      </text>
      <rect x="640" y="132" width="162" height="74" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="650" y="152" fontSize="9.2" fill="var(--purple)" fontWeight="700">
        Misses &quot;$449&quot; completely!
      </text>
      <text x="650" y="170" fontSize="8.8" fill="var(--text-muted)">
        Requires spelling fix +
      </text>
      <text x="650" y="185" fontSize="8.8" fill="var(--text-muted)">
        structured range filter.
      </text>
    </svg>
  );
}

function AutocompleteBudgetSvg() {
  return (
    <svg
      viewBox="0 0 840 235"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Sub-50 ms 99th-percentile autocomplete budget allocating network, edge cache, O(|p|) trie lookup, and personalization within 31 ms total"
    >
      <rect x="10" y="10" width="820" height="215" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="34" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Sub-50 ms 99th-Percentile (p99) Keystroke Autocomplete Latency Budget
      </text>

      {/* Budget Bars */}
      <rect x="26" y="54" width="190" height="46" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
      <text x="121" y="74" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--teal)">
        1. Network + Handshake
      </text>
      <text x="121" y="90" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        ~20 ms (Edge Cache)
      </text>

      <rect x="228" y="54" width="180" height="46" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="318" y="74" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        2. Trie / FST Lookup
      </text>
      <text x="318" y="90" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        ~2 ms (O(|p|) hops)
      </text>

      <rect x="420" y="54" width="190" height="46" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="515" y="74" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        3. Blend &amp; Safety Filter
      </text>
      <text x="515" y="90" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        ~8 ms (Geo + Blocklist)
      </text>

      <rect x="622" y="54" width="192" height="46" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="718" y="74" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">
        4. Headroom Buffer
      </text>
      <text x="718" y="90" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text)">
        19 ms margin (&lt;50 ms)
      </text>

      {/* Bottom comparison: Materialized Node Top-K vs Leaf DFS */}
      <rect x="26" y="116" width="386" height="94" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="42" y="136" fontSize="10.4" fontWeight="700" fill="var(--ok)">
        Materialized Node Top-K + Finite-State Transducer (FST)
      </text>
      <text x="42" y="156" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
        Node &quot;p&quot; -&gt; [&quot;python&quot;, &quot;pdf&quot;, &quot;postgres&quot;, ...] cached in RAM
      </text>
      <text x="42" y="174" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        FST shares suffix paths -&gt; 5x-10x smaller memory footprint
      </text>
      <text x="42" y="192" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--ok)">
        Cost: O(|p|) pointer hops + O(1) slice copy
      </text>

      <rect x="428" y="116" width="386" height="94" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="444" y="136" fontSize="10.4" fontWeight="700" fill="var(--danger)">
        Naive Leaf-Only Trie (Depth-First Search Trap)
      </text>
      <text x="444" y="156" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
        1-char prefix &quot;p&quot; has 1,400,000 descendant leaf nodes!
      </text>
      <text x="444" y="174" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Runtime scan + min-heap sort spikes p99 to 180-400 ms
      </text>
      <text x="444" y="192" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--danger)">
        Breaches human typing cadence (~100-150 ms/keystroke)!
      </text>
    </svg>
  );
}

const SYMSPELL_TRIE_CODE = `from collections import defaultdict

# --- 1. SymSpell: Deletes-Only Precomputation (Max Edit Distance d = 2) ---
def gen_deletes(word: str, max_d: int) -> set[str]:
    deletes: set[str] = {word}
    frontier = {word}
    for _ in range(max_d):
        next_layer = set()
        for w in frontier:
            for i in range(len(w)):
                next_layer.add(w[:i] + w[i + 1 :])
        deletes |= next_layer
        frontier = next_layer
    return deletes

delete_index: dict[str, list[str]] = defaultdict(list)
for term in ["kubernetes", "kubectl", "kafka"]:
    for del_key in gen_deletes(term, max_d=2):
        delete_index[del_key].append(term)

def symspell_lookup(query: str, priors: dict[str, float]) -> str | None:
    candidates: set[str] = set()
    for q_del in gen_deletes(query, max_d=2):       # 46 probes for len=9!
        candidates.update(delete_index.get(q_del, ()))
    if not candidates:
        return None
    # Verify exact Damerau-Levenshtein d <= 2 and score P(w) * P(q | w)
    return max(candidates, key=lambda w: priors.get(w, 1e-9))

# --- 2. Weighted Prefix Trie with Materialized Top-K (O(|p|) Serve) ---
class TrieNode:
    __slots__ = ("children", "top_k")
    def __init__(self) -> None:
        self.children: dict[str, TrieNode] = {}
        self.top_k: list[tuple[float, str]] = []    # Pre-sorted offline!

def autocomplete(root: TrieNode, prefix: str) -> list[str]:
    node = root
    for ch in prefix:                               # Strict O(|p|) hops
        node = node.children.get(ch)
        if node is None:
            return []
    return [term for _, term in node.top_k]         # Zero subtree DFS!`;

export const queryUnderstandingAndAutocompleteTopic: Topic = {
  id: 'query-understanding-and-autocomplete',
  number: '7.1',
  title: 'Query Understanding, Spelling Correction & Prefix Autocomplete',
  summary:
    'Transform messy user keystrokes into high-precision search intents: unit/acronym normalization, Named Entity Recognition (NER), query expansion via PRF/RM3 and LLM HyDE, SymSpell vs. BK-Tree spelling correction, and sub-50 ms p99 Weighted Prefix Trie / FST autocomplete.',
  status: 'ready',
  sections: [
    {
      id: 'query-understanding-normalization-expansion',
      number: '7.1.1',
      title: 'Query Understanding: Normalization, NER, Intent & Expansion',
      depth: 'concept',
      summary:
        'Why raw bag-of-words queries fail on user search traffic: synonym/unit normalization, Named Entity Recognition (NER), query intent classification, Pseudo-Relevance Feedback (PRF/RM3), and Large Language Model (LLM) Hypothetical Document Embeddings (HyDE).',
      prerequisites: ['ir-02-bm25-wand'],
      terms: [
        'Query Understanding (QU)',
        'Named Entity Recognition (NER)',
        'Pseudo-Relevance Feedback (PRF)',
        'Relevance Model 3 (RM3)',
        'Hypothetical Document Embeddings (HyDE)',
      ],
      slides: [
        {
          id: 'why-raw-bow-breaks',
          title: 'Why Raw Bag-of-Words Queries Fail on Real Users',
          subtitle:
            'Information Retrieval (IR) pipelines never pass raw keystrokes straight into Okapi BM25 without Query Understanding (QU)',
          tag: 'Concept · Foundations',
          fragments: 2,
          takeaway:
            'Raw Bag-of-Words retrieval assumes users type exact canonical document tokens; Query Understanding bridges vocabulary, unit, entity, and constraint gaps before L0 candidate generation.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <RawBowFailuresSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      1. Precision vs. Recall Tightrope
                    </div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Blindly OR-expanding every term (<code>&quot;apple&quot; -&gt; &quot;apple OR fruit OR mac&quot;</code>)
                      destroys precision, while strict AND fails on 15–25% of tail e-commerce and enterprise queries
                      due to unit formatting (<code>16gb</code> vs. <code>16 gb</code>) and acronyms (<code>k8s</code>).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. The Query Understanding (QU) Contract
                    </div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      In &lt;5–8 ms, QU transforms a raw string into a <strong>structured query plan</strong>: corrected
                      spelling, canonicalized units/synonyms, Named Entity Recognition (NER) phrase locks, intent class,
                      and hard metadata filters (price, locale, recency).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                In Chapter 3, we saw how Okapi BM25 scores term overlap with term-frequency saturation and document length
                normalization. However, BM25 assumes the query tokens and document tokens speak the{' '}
                <em>exact same vocabulary</em>. Real users violate this assumption on nearly every complex query:
              </p>
              <ul>
                <li>
                  <strong>Morphology &amp; Units:</strong> Users type <code>16gb</code>, <code>16 gb</code>,{' '}
                  <code>16-gigabyte</code>, or <code>500$</code> interchangeably.
                </li>
                <li>
                  <strong>Intent &amp; Constraints:</strong> In <code>&quot;cheap flights sfo to nyc&quot;</code>,{' '}
                  <code>cheap</code> is a price-sort signal, <code>sfo</code> and <code>nyc</code> are airport entity
                  codes, and <code>to</code> specifies origin/destination directionality—which a pure bag-of-words
                  ranker discards completely!
                </li>
              </ul>
              <Callout kind="invariant" title="Garbage-In, Garbage-Out at Layer 0">
                No downstream neural cross-encoder can rescue a document that was never retrieved at Layer 0. Query
                Understanding directly determines the <strong>Recall@1000 ceiling</strong> of the entire search stack.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Introduction to Information Retrieval',
              authors: 'Manning, C. D., Raghavan, P., & Schütze, H.',
              venue: 'Cambridge University Press',
              year: 2008,
            },
            {
              label: 'Search Engines: Information Retrieval in Practice',
              authors: 'Croft, W. B., Metzler, D., & Strohman, T.',
              venue: 'Addison-Wesley',
              year: 2010,
            },
          ],
        },
        {
          id: 'qu-normalization-ner-intent',
          title: 'Query Normalization, NER Tagging & Intent Routing',
          subtitle:
            'Trace how Query Understanding (QU) converts raw text into canonical tokens, Named Entity Recognition (NER) spans, and structured filters',
          tag: 'Concept · Pipeline Trace',
          fragments: 0,
          takeaway:
            'Query Understanding (QU) runs deterministic unit/acronym canonicalization, lightweight sequence NER, and intent routing to convert natural language constraints into exact index filters.',
          visual: (
            <StateTrace
              title="Query Understanding (QU) Execution Trace"
              columns={['Stage / Artifact', 'Current State', 'Transformation']}
              steps={[
                {
                  label: 'Raw Input',
                  summary: 'User submits an unnormalized e-commerce search with typos, fused units, and a price bound.',
                  status: 'normal',
                  state: {
                    raw_query: '"best 16gb macbok air m3 under $1200"',
                    intent: 'UNCLASSIFIED',
                    ner_spans: '[]',
                    filters: '[]',
                    rewrite_plan: 'none',
                  },
                },
                {
                  label: 'Spell + Unit Norm',
                  summary: 'SymSpell fixes "macbok" -> "macbook"; regex/FST normalizer splits "16gb" -> "16 gb" and strips stop-modifier "best" into quality boost.',
                  status: 'normal',
                  state: {
                    raw_query: '"best 16gb macbok air m3 under $1200"',
                    intent: 'UNCLASSIFIED',
                    ner_spans: 'pending NER',
                    filters: 'pending parser',
                    rewrite_plan: 'canonical: "macbook air m3 16 gb"',
                  },
                },
                {
                  label: 'NER & Intent',
                  summary: 'Distilled Transformer NER tags [brand: apple] (implied), [product: macbook air m3], [ram: 16 gb], [price_lt: 1200]; classifier tags Transactional.',
                  status: 'ok',
                  state: {
                    raw_query: '"best 16gb macbok air m3 under $1200"',
                    intent: 'TRANSACTIONAL (Product Search, p=0.96)',
                    ner_spans: '[product="macbook air m3", ram="16 gb"]',
                    filters: '[price_usd <= 1200, category="laptops"]',
                    rewrite_plan: 'phrase("macbook air m3")^3.0 OR (macbook AND air AND m3)',
                  },
                },
                {
                  label: 'Zero-Result Relax',
                  summary: 'If strict AND + phrase returns <10 hits, QU triggers controlled Query Relaxation (drop optional modifier "m3" or widen RAM to >=16 gb, never dropping brand/category).',
                  status: 'ok',
                  state: {
                    raw_query: '"best 16gb macbok air m3 under $1200"',
                    intent: 'TRANSACTIONAL (Relaxation Fallback Ready)',
                    ner_spans: '[core="macbook air", optional="m3"]',
                    filters: '[price_usd <= 1200, ram_gb >= 16]',
                    rewrite_plan: 'MUST("macbook air") SHOULD("m3") FILTER(price<=1200)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Notice the three key design invariants in production Query Understanding:
              </p>
              <ul>
                <li>
                  <strong>Synonym Symmetry:</strong> Only expand bidirectional synonyms safely (<code>k8s</code>{' '}
                  &harr; <code>kubernetes</code>). Never expand a hypernym upward symmetrically (<code>&quot;poodle&quot;</code>{' '}
                  &rarr; <code>&quot;dog&quot;</code> makes sense for relaxation, whereas <code>&quot;dog&quot;</code>{' '}
                  &rarr; <code>&quot;poodle&quot;</code> floods users with irrelevant breeds!).
                </li>
                <li>
                  <strong>Intent Classification:</strong> Broder&apos;s classic taxonomy separates{' '}
                  <strong>Navigational</strong> (<code>&quot;github login&quot;</code> &mdash; single exact URL win),{' '}
                  <strong>Informational</strong> (<code>&quot;how does raft consensus work&quot;</code> &mdash; long-form
                  dense/BM25 retrieval), and <strong>Transactional</strong> (<code>&quot;macbook air m3&quot;</code>{' '}
                  &mdash; product catalog + inventory/price filters).
                </li>
                <li>
                  <strong>Selective Query Relaxation:</strong> Drop low-IDF modifiers first (<code>best</code>,{' '}
                  <code>cheap</code>, year tags) while locking core NER entities so relaxation never changes the
                  user&apos;s product category.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'query-expansion-prf-rm3-hyde',
          title: 'Query Expansion: Classic PRF / RM3 vs. 2024–2026 LLM HyDE',
          subtitle:
            'Formal Pseudo-Relevance Feedback (PRF) via Relevance Model 3 (RM3) contrasted with Large Language Model (LLM) Hypothetical Document Embeddings (HyDE)',
          tag: 'Formal Theory · SOTA Bridge',
          fragments: 2,
          takeaway:
            'RM3 expands lexical queries using weighted co-occurring terms from top-K initial hits (fast, zero hallucination, risks topic drift), while LLM HyDE generates synthetic passages for dense retrieval (great zero-shot recall, costly latency unless distilled).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Relevance Model 3 (RM3) Interpolation Derivation (Lavrenko & Croft 2001)"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Initial Pass (Top-K)',
                    tex: 'R_k = \\text{Top}_k\\bigl(\\text{BM25}(Q, \\mathcal{C})\\bigr), \\quad k \\in [10, 20]',
                    note: 'Where Q = user query, C = corpus, and R_k = top-k first-pass hits assumed pseudo-relevant.',
                  },
                  {
                    label: '2. Query Likelihood Weight',
                    tex: 'P(Q \\mid D) = \\prod_{q_i \\in Q} \\Bigl( (1-\\alpha)\\frac{\\text{tf}(q_i, D)}{|D|} + \\alpha P(q_i \\mid \\mathcal{C}) \\Bigr)',
                    note: 'Where alpha = background smoothing weight, |D| = doc length, and P(Q|D) scores how strongly doc D explains query Q.',
                  },
                  {
                    label: '3. RM1 Expansion Distribution',
                    tex: 'P_{\\text{RM1}}(w \\mid Q) \\propto \\sum_{D \\in R_k} P(w \\mid D) \\cdot P(Q \\mid D)',
                    note: 'Where w = candidate expansion term; extract top m (e.g., 10-20) high-weight words across feedback set R_k.',
                  },
                  {
                    label: '4. RM3 Anchor Interpolation',
                    tex: 'P_{\\text{RM3}}(w \\mid Q) = (1 - \\lambda) P_{\\text{MLE}}(w \\mid Q) + \\lambda P_{\\text{RM1}}(w \\mid Q), \\quad \\lambda \\approx 0.5',
                    note: 'Where P_MLE(w|Q) = original query word probability and lambda = expansion weight, anchoring so expansion terms cannot hijack intent.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      PRF / RM3 Trade-Off: Topic Drift vs. Speed
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      RM3 adds only 1 extra inverted-index pass (~8–15 ms) and boosts TREC MAP by +5–10% on long
                      informational queries. <strong>Failure mode:</strong> if the top-k hits for an ambiguous query
                      (<code>&quot;jaguar&quot;</code>) are mostly cars, RM3 injects <code>sedan</code>,{' '}
                      <code>horsepower</code> and permanently kills animal results (<strong>topic drift</strong>).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2023–2026 SOTA: LLM HyDE &amp; Query2Doc
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <strong>HyDE</strong> prompts an LLM to hallucinate a hypothetical answer passage, encodes it with
                      a bi-encoder, and searches a dense Hierarchical Navigable Small World (HNSW) vector graph—a
                      multi-layer proximity graph index for sub-linear Approximate Nearest Neighbor lookup (covered in
                      Chapter 8). <strong>Production catch:</strong> live 7B–70B LLM decoding
                      adds 150–400 ms—so 2024–2026 systems run HyDE/Query2Doc <em>offline</em> for head/torso query
                      caches or distill into 100M-param encoder-decoders (&lt;8 ms).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Why does interpolating with <span className="mono">(1 - λ) P_MLE(w | Q)</span> in RM3 matter so much?
                Without the anchor term (pure RM1), a noisy pseudo-relevant set <span className="mono">R_k</span> can
                dilute the original query words completely. Setting <span className="mono">λ ∈ [0.3, 0.5]</span> ensures
                original query terms retain dominant weight.
              </p>
              <Callout kind="research" title="When LLM HyDE Hurts Exact-Match Queries">
                Gao et al. (2023) showed HyDE excels at zero-shot semantic matching on broad concepts, yet on{' '}
                <strong>navigational</strong>, <strong>part-number / SKU</strong>, or <strong>fresh breaking-news</strong>{' '}
                queries, an LLM hallucinates plausible-looking wrong model numbers or outdated facts. Always gate HyDE by
                Query Intent!
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Relevance-Based Language Models (RM1 / RM3)',
              authors: 'Lavrenko, V., & Croft, W. B.',
              venue: 'Proceedings of the 24th Annual International ACM SIGIR Conference',
              year: 2001,
            },
            {
              label: 'Precise Zero-Shot Dense Retrieval without Relevance Labels (HyDE)',
              authors: 'Gao, L., Ma, X., Lin, J., & Callan, J.',
              venue: 'Proceedings of the 61st Annual Meeting of the ACL',
              year: 2023,
            },
          ],
        },
        {
          id: 'check-qu-normalization-expansion',
          title: 'Diagnostic Check: Query Understanding & Expansion Trade-Offs',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.1.1',
          fragments: 0,
          takeaway:
            'Normalize units/acronyms and extract structured filters deterministically; reserve heavy LLM HyDE/rewrites for offline head caches or intent-gated semantic fallbacks.',
          visual: (
            <CheckQuestion
              scenario='An enterprise catalog search receives the tail query "k8s 16gb ram server under 500$" and returns 0 results under strict AND BM25. Meanwhile, enabling a live 8B LLM HyDE expansion on all traffic spikes p99 query latency from 45 ms to 390 ms and hallucinates fake SKU numbers.'
              prompt="Which Query Understanding architecture resolves the zero-result lexical gap while keeping tail latency under 60 ms and avoiding SKU hallucinations?"
              options={[
                {
                  id: 'a',
                  label: 'Run unanchored RM1 Pseudo-Relevance Feedback on the 0-hit result set to inject new tokens',
                  detail: 'RM1/RM3 requires non-empty initial hits R_k and causes topic drift without query anchoring.',
                },
                {
                  id: 'b',
                  label: 'Apply canonical unit/acronym rules ("k8s"->"kubernetes", "16gb"->"16 gb"), NER/regex price filter (<=500), and offline-distilled/cached rewrites gated by intent',
                  detail: 'Fixes tokenization and numeric bounds in <5 ms while gating expensive LLM rewrites to offline caches.',
                },
                {
                  id: 'c',
                  label: 'Convert every query into an unanchored OR over all tokens and drop numeric bounds completely',
                  detail: 'Dropping constraints and OR-ing everything floods top results with $2,000 servers unrelated to 16 GB.',
                },
                {
                  id: 'd',
                  label: 'Increase live LLM HyDE temperature to 1.2 so the hypothetical document generates more diverse product IDs',
                  detail: 'Higher temperature increases hallucinated SKUs and still incurs 350+ ms decoding latency.',
                },
              ]}
              correctId="b"
              explanation="Strict bag-of-words failed because 'k8s' vs 'kubernetes', '16gb' vs '16 gb', and 'under 500$' vs numeric price fields are structural mismatches. Deterministic unit/acronym canonicalization + NER filter extraction solves this in <5 ms without SKU hallucinations; LLM query rewriting/HyDE belongs in offline head/torso caches or distilled small models gated by informational intent."
            />
          ),
          notes: (
            <p>
              Always fix deterministic structural mismatches (units, acronyms, numeric filters, spelling) <em>before</em>{' '}
              reaching for neural query expansion.
            </p>
          ),
        },
      ],
    },
    {
      id: 'spelling-correction-and-autocomplete',
      number: '7.1.2',
      title: 'Spelling Correction & Sub-50ms Prefix Autocomplete',
      depth: 'mechanism',
      summary:
        'Edit-distance foundations (Damerau–Levenshtein vs. Soundex/Metaphone), Peter Norvig’s Noisy Channel P(w)P(q|w), fast candidate generation via Burkhard–Keller Trees (BK-Trees) vs. Symmetric Delete Spelling Correction (SymSpell), and sub-50 ms p99 Weighted Prefix Tries / Finite-State Transducers (FST) with exponential popularity decay.',
      prerequisites: ['Section 7.1.1 (Query Understanding, NER & Expansion)'],
      terms: [
        'Damerau–Levenshtein Distance',
        'Noisy Channel Model',
        'Burkhard–Keller Tree (BK-Tree)',
        'Symmetric Delete Spelling Correction (SymSpell)',
        'Finite-State Transducer (FST)',
      ],
      slides: [
        {
          id: 'edit-distance-and-phonetics',
          title: 'Spelling Distance: Damerau–Levenshtein vs. Phonetic Hashing',
          subtitle:
            'Why adjacent keystroke transpositions ("hte" -> "the") need Damerau–Levenshtein, and when Soundex / Metaphone wins',
          tag: 'Mechanism · String Metrics',
          fragments: 2,
          takeaway:
            'Damerau–Levenshtein counts adjacent transpositions as cost 1 (matching ~80% of single-key typos), while Metaphone maps homophone misspellings ("algorythm" -> "algorithm") to identical phonetic keys.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Derivation
                title="Optimal String Alignment (Damerau–Levenshtein) Recurrence"
                revealAllByDefault={false}
                steps={[
                  {
                    label: '1. Base Cases (Empty Prefixes)',
                    tex: 'D(i, 0) = i, \\quad D(0, j) = j',
                    note: 'Where D(i,j) = min edits between prefix a[1..i] and b[1..j]; transforming i chars to empty takes i deletions.',
                  },
                  {
                    label: '2. Standard Levenshtein Operations',
                    tex: 'c_{\\text{lev}} = \\min\\bigl( D(i-1, j) + 1,\\; D(i, j-1) + 1,\\; D(i-1, j-1) + \\mathbf{1}_{a_i \\ne b_j} \\bigr)',
                    note: 'Where 1_{a_i != b_j} = 1 on mismatch else 0 (deletion, insertion, substitution). On ("hte", "the"), plain Levenshtein charges 2!',
                  },
                  {
                    label: '3. Adjacent Transposition Extension (Damerau 1964)',
                    tex: '\\text{if } i,j > 1 \\land a_i = b_{j-1} \\land a_{i-1} = b_j:\\quad D(i,j) = \\min\\bigl(c_{\\text{lev}},\\; D(i-2, j-2) + 1\\bigr)',
                    note: 'Adjacent swap ("ht" <-> "th") costs 1 instead of 2; ~80% of human typing errors sit within edit distance d <= 1!',
                  },
                  {
                    label: '4. Complexity & Metric Property',
                    tex: '\\text{Time} = \\mathcal{O}(|a|\\cdot|b|), \\quad \\text{True Damerau–Levenshtein satisfies } d(x,z) \\le d(x,y) + d(y,z)',
                    note: 'Where |a|, |b| are string lengths. True Damerau–Levenshtein obeys the triangle inequality needed by metric BK-Trees.',
                  },
                ]}
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                      Keyboard / Motor Typos → Damerau–Levenshtein
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <code>&quot;kubernets&quot;</code> (missing <code>e</code>), <code>&quot;pytohn&quot;</code>{' '}
                      (transposition <code>oh &harr; ho</code>), or <code>&quot;databsae&quot;</code> all sit at{' '}
                      <strong>Damerau–Levenshtein d = 1</strong>. Weighted QWERTY keyboard distance further lowers the
                      penalty for adjacent keys (<code>s</code> &harr; <code>a/d/w</code>).
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--teal-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--teal)' }}>
                      Cognitive / Phonetic Errors → Soundex &amp; Double Metaphone
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      When a user hears a name and guesses spelling (<code>&quot;shwarzenegger&quot;</code>,{' '}
                      <code>&quot;algorythm&quot;</code>, <code>&quot;fone&quot;</code>), edit distance can exceed{' '}
                      <code>d = 3</code>! Classic <strong>Soundex</strong> (4-char English consonant codes) and{' '}
                      <strong>Double Metaphone</strong> hash both words to identical phonetic keys (<code>ALKRM</code>).
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A subtle formal detail staff engineers should know: <strong>Optimal String Alignment (OSA)</strong>{' '}
                forbids editing the same substring twice (e.g., <code>&quot;CA&quot; -&gt; &quot;ABC&quot;</code> gives
                OSA = 3 whereas unrestricted Damerau–Levenshtein gives 2 via <code>CA -&gt; AC -&gt; ABC</code>). OSA
                violates the <em>triangle inequality</em> on edge cases, whereas full Damerau–Levenshtein (Lowrance &amp;
                Wagner 1975) is a true metric—crucial if you index into a metric BK-Tree!
              </p>
            </>
          ),
          references: [
            {
              label: 'A technique for computer detection and correction of spelling errors',
              authors: 'Damerau, F. J.',
              venue: 'Communications of the ACM, 7(3)',
              year: 1964,
            },
            {
              label: 'Binary codes capable of correcting deletions, insertions, and reversals',
              authors: 'Levenshtein, V. I.',
              venue: 'Soviet Physics Doklady, 10(8)',
              year: 1966,
            },
          ],
        },
        {
          id: 'noisy-channel-bktree-vs-symspell',
          title: "Norvig's Noisy Channel & Lookup: BK-Trees vs. SymSpell",
          subtitle:
            'Rank candidates with P(w) P(q | w), and slash d <= 2 lookup from >130,000 probes to 46 probes via Symmetric Delete Spelling Correction (SymSpell)',
          tag: 'Mechanism · Data Structures',
          fragments: 0,
          takeaway:
            "Norvig's Noisy Channel balances corpus prior P(w) against typo probability P(q|w); SymSpell precomputes deletes-only keys so both index and query generate only deletions—beating BK-Trees by 100x+ at d <= 2.",
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                  Norvig&apos;s Noisy Channel: argmax_w P(w) · P(q | w)
                </div>
                <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Given noisy typed query <code>q = &quot;pythno&quot;</code>: <strong>Language Model Prior P(w)</strong>{' '}
                  (e.g., query-log frequency of <code>&quot;python&quot;</code> vs. rare <code>&quot;pythons&quot;</code>)
                  multiplied by <strong>Error Channel P(q | w)</strong> (exponentially decaying in edit cost, e.g.,{' '}
                  <code>10^-2</code> for d=1 transposition vs. <code>10^-4</code> for d=2). Common words with small edit
                  distance decisively win!
                </p>
              </div>
              <MetricChart
                title="Candidate Probes / Visited Nodes for len(q)=9, max edit d=2 (500k Dictionary)"
                defaultScale="log"
                items={[
                  {
                    label: 'Norvig Brute-Force Edits',
                    sublabel: '26-letter insert + replace + delete + transpose',
                    value: 130000,
                    displayValue: '~130,000 probes',
                    tone: 'danger',
                  },
                  {
                    label: 'Burkhard–Keller Tree (BK-Tree)',
                    sublabel: 'Metric triangle inequality [d-2, d+2] (~12% tree)',
                    value: 60000,
                    displayValue: '~60,000 nodes',
                    tone: 'warn',
                  },
                  {
                    label: 'SymSpell (Deletes-Only)',
                    sublabel: '1 + 9 + C(9,2) = 46 O(1) hash probes',
                    value: 46,
                    displayValue: '46 probes (<0.2 ms)',
                    tone: 'ok',
                  },
                ]}
                footnote="Note: BK-Trees shine in low-RAM settings (0 delete-index overhead) and d=1; SymSpell dominates high Queries Per Second (QPS) production search where ~56 hash keys per dictionary term easily fit in Random-Access Memory (RAM)."
              />
            </div>
          ),
          notes: (
            <>
              <p>
                Why does a <strong>Burkhard–Keller Tree (BK-Tree)</strong> slow down so dramatically at{' '}
                <code>d = 2</code>?
              </p>
              <ul>
                <li>
                  In a BK-Tree, each edge is labeled with exact distance <code>k = d(parent, child)</code>. At query
                  time, the triangle inequality allows pruning to children in{' '}
                  <code>[d(q, parent) - τ, d(q, parent) + τ]</code>.
                </li>
                <li>
                  When <code>τ = 2</code>, that search interval has width <code>2τ + 1 = 5</code>! Because natural
                  language word distances cluster tightly between <code>4</code> and <code>8</code>, an interval of
                  width 5 forces the search to descend into 10–30% of the entire dictionary!
                </li>
                <li>
                  <strong>SymSpell&apos;s Pigeonhole / Symmetry Insight:</strong> Any edit of distance{' '}
                  <code>d &le; 2</code> (insert, delete, replace, transpose) between query <code>q</code> and word{' '}
                  <code>w</code> can be turned into an exact match by deleting <code>&le; 2</code> characters from{' '}
                  <code>q</code> and/or <code>w</code>. You pay index RAM once offline; runtime does zero alphabet
                  expansion!
                </li>
              </ul>
              <Callout kind="pitfall" title="Single-Term Correction Trap: Context-Blind Edits">
                Correcting words independently turns <code>&quot;java bean&quot;</code> or{' '}
                <code>&quot;latte art&quot;</code> into wrong high-frequency words if domain priors are missing. Production
                spellers compute bigram/trigram context <code>P(w_i | w_&#123;i-1&#125;)</code> and skip correction
                when <code>q</code> already yields high-confidence search hits (avoiding over-correction of new brands).
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Some approaches to best-match file searching (BK-Trees)',
              authors: 'Burkhard, W. A., & Keller, R. M.',
              venue: 'Communications of the ACM, 16(4)',
              year: 1973,
            },
            {
              label: 'An Improved Error Model for Noisy Channel Spelling Correction',
              authors: 'Brill, E., & Moore, R. C.',
              venue: 'Proceedings of the 38th Annual Meeting of the ACL',
              year: 2000,
            },
          ],
        },
        {
          id: 'autocomplete-prefix-trie-fst-code',
          title: 'Sub-50 ms p99 Autocomplete: Weighted Prefix Trie, FST & Decay',
          subtitle:
            'Eliminate O(subtree) scans with materialized node Top-K arrays, Finite-State Transducer (FST) suffix sharing, and exponential recency decay',
          tag: 'Mechanism · Code & Sizing',
          fragments: 0,
          takeaway:
            'Storing pre-sorted Top-K completions at every Trie/FST prefix node guarantees O(|p|) keystroke latency; exponential time decay keeps trending queries fresh without online sorting.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <AutocompleteBudgetSvg />
              <CodeWalkthrough
                title="SymSpell Deletes-Only Lookup & O(|p|) Materialized Top-K Trie"
                filename="qu_spell_autocomplete.py"
                language="python"
                code={SYMSPELL_TRIE_CODE}
                steps={[
                  {
                    title: '1. Deletes-Only Expansion',
                    lines: [4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
                    explanation:
                      'Generate all strings obtained by deleting 0..max_d characters. Unlike Norvig brute-force, branching depends only on word length |w|, NOT the 26-letter alphabet!',
                    tag: 'O(|w|^2) tiny',
                  },
                  {
                    title: '2. Precomputed Dictionary Delete Table',
                    lines: [15, 16, 17, 18],
                    explanation:
                      'Each dictionary term stores ~56 delete keys at d<=2. For 500k terms with 8-byte pointers, the table stays compact (~300 MB RAM) and builds offline in seconds.',
                    tag: 'Index Build',
                  },
                  {
                    title: '3. O(1) Hash Probes + Noisy Channel Prior',
                    lines: [20, 21, 22, 23, 24, 25, 26],
                    explanation:
                      'Runtime generates only deletes of the query (46 probes for len=9), fetches bucket candidates, verifies exact Damerau-Levenshtein <= 2, and ranks by P(w) P(q|w).',
                    tag: '<1 ms p99',
                  },
                  {
                    title: '4. Materialized Top-K Trie Serving',
                    lines: [29, 30, 31, 32, 33, 35, 36, 37, 38, 39, 40, 41],
                    explanation:
                      'Each Trie/FST node pre-stores top-K (e.g., K=10) completions sorted by time-decayed score S(c,t). Lookup takes strictly |prefix| hops—even on 1-character "p"!',
                    tag: 'O(|p|) Serve',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                How do production teams scale autocomplete to 100M+ historical queries while keeping RAM affordable and{' '}
                <strong>99th-percentile (p99)</strong> latency under <code>50 ms</code>?
              </p>
              <ul>
                <li>
                  <strong>Finite-State Transducer (FST) Compression:</strong> A plain pointer-heavy Trie wastes 64+
                  bytes per character node. Compiling the static/nearline prefix dictionary into a deterministic FST (as
                  in Lucene&apos;s <code>AnalyzingInfixSuggester</code> / <code>CompletionFST</code>) merges shared
                  prefixes <em>and</em> shared suffixes, cutting RAM by 5–10&times;.
                </li>
                <li>
                  <strong>Exponential Decay + Sliding Windows:</strong> Maintain{' '}
                  <code>S(c, t) = C_hist(c) * 2^(-Δt / H) + C_recent(c)</code> (e.g., half-life <code>H = 7 days</code>)
                  and rebuild the read-only FST snapshot every 5–15 minutes via atomic pointer swap.
                </li>
                <li>
                  <strong>Keystroke Caching &amp; Debouncing:</strong> Debounce client requests (60–100 ms), cache hot
                  1–3 character prefixes at the CDN edge (hit rate &gt;75%), and run lightweight fuzzy-prefix fallback
                  only when exact Trie traversal returns 0 hits.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'check-spelling-and-autocomplete',
          title: 'Diagnostic Check: SymSpell, Noisy Channel & Autocomplete p99',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 7.1.2',
          fragments: 0,
          takeaway:
            'Materialized Top-K Trie/FST nodes keep 1-character prefix latency O(|p|), while SymSpell + Damerau–Levenshtein + corpus prior P(w) corrects adjacent transpositions without runtime alphabet blow-up.',
          visual: (
            <CheckQuestion
              scenario='Your autocomplete & spell-check tier suffers two bugs: (1) typing 1-character prefix "s" spikes server p99 latency to 240 ms because the Trie traverses 1.2M leaves, and (2) spelling correction for "pythno" suggests rare "pythonia" over "python".'
              prompt="Which pair of fixes directly eliminates both the 240 ms p99 spike and the wrong spelling suggestion?"
              options={[
                {
                  id: 'a',
                  label: 'Switch from Trie to a BK-Tree at max distance d=3 for autocomplete, and use Soundex for "pythno"',
                  detail: 'BK-Trees at d=3 visit most of the dictionary, and Soundex drops character order needed for transpositions.',
                },
                {
                  id: 'b',
                  label: 'Run Norvig 26-letter brute-force edits at d=2 on every keystroke, and sort completions by alphabetical order',
                  detail: 'Brute-force d=2 generates >10^5 probes per keystroke, worsening latency.',
                },
                {
                  id: 'c',
                  label: 'Disable 1-character autocomplete below 4 characters and increase Damerau–Levenshtein transposition cost to 3',
                  detail: 'Disabling short prefixes hurts UX, and raising transposition cost penalizes valid "no"<->"on" swaps.',
                },
                {
                  id: 'd',
                  label: 'Materialize pre-sorted Top-K lists at every Trie/FST prefix node for O(|p|) lookup, and rank SymSpell candidates via Noisy Channel P(w) P(q|w) with Damerau–Levenshtein d=1',
                  detail: 'Pre-sorted node caches eliminate leaf DFS, and P(w) prior favors high-frequency "python" over rare "pythonia".',
                },
              ]}
              correctId="d"
              explanation="Traversing 1.2M leaves on prefix 's' is the classic leaf-only Trie bug; precomputing Top-K completions at every Trie/FST node drops lookup to O(|p|) = 1 hop (<2 ms). For 'pythno' -> 'python', Damerau–Levenshtein treats adjacent swap 'no'<->'on' as d=1, and Norvig's Noisy Channel multiplies by corpus prior P(w) so 'python' easily beats rare 'pythonia'."
            />
          ),
          notes: (
            <p>
              With Query Understanding, Spelling Correction, and Prefix Autocomplete solidified, Topic 7.2 dives into the
              multi-stage retrieval funnel and Gradient Boosted Decision Tree Learning-to-Rank (LambdaMART).
            </p>
          ),
        },
      ],
    },
  ],
};
