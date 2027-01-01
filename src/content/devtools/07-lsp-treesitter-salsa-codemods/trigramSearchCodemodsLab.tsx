import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, MetricChart, StateTrace } from '@/primitives';
import { SalsaTreeSitterQueryLab } from './labs/SalsaTreeSitterQueryLab';

function ZoektTrigramSvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Zoekt trigram inverted index pruning a regex query from 1.2M repository files down to 14 candidate files before running regex matching"
    >
      <defs>
        <marker id="zkArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Step 1 */}
      <rect x="14" y="20" width="218" height="186" rx="10" fill="var(--bg-subtle)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="123" y="42" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        1. Regex → Required Trigrams
      </text>
      <rect x="28" y="54" width="190" height="34" rx="6" fill="var(--bg-code)" stroke="var(--border-strong)" />
      <text x="123" y="75" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        /func\s+Handle[A-Z]\w+/
      </text>
      <text x="123" y="108" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        Extract literal 3-byte substrings:
      </text>
      <rect x="28" y="118" width="190" height="72" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" />
      <text x="123" y="138" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        (&quot;fun&quot; ∩ &quot;unc&quot;) ∩
      </text>
      <text x="123" y="156" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        (&quot;Han&quot; ∩ &quot;and&quot; ∩ &quot;ndl&quot; ∩ &quot;dle&quot;)
      </text>
      <text x="123" y="176" textAnchor="middle" fontSize="7.6" fill="var(--text-muted)">
        AND/OR Boolean tree over 3B grams
      </text>

      <line x1="232" y1="113" x2="266" y2="113" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#zkArr)" />

      {/* Step 2 */}
      <rect x="270" y="20" width="260" height="186" rx="10" fill="var(--bg-subtle)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="400" y="42" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">
        2. Inverted Posting Intersections
      </text>
      <rect x="286" y="56" width="228" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="400" y="75" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        &quot;fun&quot; → 180,400 doc postings
      </text>
      <rect x="286" y="94" width="228" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="400" y="113" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--text)">
        &quot;Han&quot; → 4,120 doc postings
      </text>
      <rect x="286" y="132" width="228" height="30" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="400" y="151" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--purple)">
        &quot;ndl&quot; ∩ &quot;dle&quot; → 14 candidate files!
      </text>
      <text x="400" y="186" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        + relative trigram byte-offset checks
      </text>

      <line x1="530" y1="113" x2="564" y2="113" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#zkArr)" />

      {/* Step 3 */}
      <rect x="568" y="20" width="238" height="186" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="687" y="42" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        3. Verify + Rank (Zoekt)
      </text>
      <rect x="584" y="56" width="206" height="62" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="687" y="76" textAnchor="middle" fontSize="8.3" fontWeight="700" fill="var(--text)">
        Run full regex engine ONLY on
      </text>
      <text x="687" y="93" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">
        14 / 1,200,000 files (99.998% pruned)
      </text>
      <text x="687" y="109" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">
        Zero false negatives; exact match
      </text>
      <rect x="584" y="128" width="206" height="62" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="687" y="148" textAnchor="middle" fontSize="8.2" fontWeight="700" fill="var(--text)">
        Symbol &amp; File-Name Boosts
      </text>
      <text x="687" y="164" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
        Tree-sitter / ctags symbol spans indexed
      </text>
      <text x="687" y="179" textAnchor="middle" fontSize="7.7" fill="var(--text-secondary)">
        p95 query across 50 GB repo: &lt; 35 ms
      </text>
    </svg>
  );
}

export const trigramSearchCodemodsLabTopic: Topic = {
  id: 'trigram-search-codemods-lab',
  number: '7.3',
  title: 'Trigram Code Search, Structural Codemods & Production IDE Lab',
  summary:
    'Scale regex search across millions of files with Zoekt trigram posting lists, replace brittle regex refactors with Comby and Tree-sitter ast-grep codemods, debug LSP memory/CPU spikes in production, and run the interactive Chapter 7 lab.',
  status: 'ready',
  sections: [
    {
      id: 'zoekt-trigram-code-search',
      number: '7.3.1',
      title: 'Trigram Indexing (Zoekt) for Sub-Second Monorepo Code Search',
      depth: 'mechanism',
      summary:
        'How Google Code Search and Zoekt invert 3-byte substrings into compressed posting lists so arbitrary regexes prune 99.99% of files before matching.',
      terms: ['Zoekt', 'trigram index', 'posting list', 'inverted index', 'mmap shard', 'regex pruning'],
      slides: [
        {
          id: 'what-is-a-trigram-index-primer',
          title: 'Why Linear Search Fails 100 GB Orgs: Trigrams & Inverted Indexes',
          subtitle: 'Define 3-byte trigrams, inverted posting lists, and mmap shards before tracing Zoekt.',
          tag: 'Vocabulary Primer',
          fragments: 1,
          takeaway: 'Even at 5 GB/s, scanning 100 GB of multi-repo code takes 20 seconds per query; an inverted trigram index pre-records which files contain every 3-byte window so queries prune 99.9%+ of files before running regex.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--accent)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                    Why ripgrep Alone Cannot Power Web Search
                  </div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    Local <code>ripgrep</code> hits multi-GB/s speeds on a single repo, yet across 2,400 repositories or
                    a 100 GB monorepo, scanning all bytes on every web query takes 10–30 seconds and thrashes disks. A
                    search server needs sub-50 ms responses without reading 99.9% of files!
                  </p>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Trigram, Posting List &amp; mmap Shard
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>Trigram:</strong> Any 3 consecutive bytes in text (e.g., <code>&quot;Handle&quot;</code>{' '}
                      yields <code>Han</code>, <code>and</code>, <code>ndl</code>, <code>dle</code>).
                    </li>
                    <li>
                      <strong>Inverted Index / Posting List:</strong> A map from each trigram to the sorted list of
                      document IDs (and byte offsets) where it appears.
                    </li>
                    <li>
                      <strong><code>.zoekt</code> <code>mmap</code> Shard:</strong> Immutable pre-indexed repository
                      chunks memory-mapped for zero-copy binary search.
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['trigram', 'inverted index', 'posting list', 'mmap shard'],
          notes: (
            <>
              <p>
                On a single developer laptop (Chapter 1), <code>ripgrep</code> searches a warm repository in ~100 ms.
                Across an engineering organization&apos;s entire fleet of thousands of repositories, however, even a
                5 GB/s scan takes tens of seconds per keystroke.
              </p>
              <p>
                Look at the right box for how <strong>Zoekt</strong> flips the cost from scanning every file to reading
                only matching candidates: at index time, every 3-byte window (<strong>trigram</strong>) is recorded in a
                sorted <strong>posting list</strong> inside memory-mapped shards. Walk through the 3-stage query flow on
                the next slide.
              </p>
            </>
          ),
        },
        {
          id: 'zoekt-trigram-mechanics',
          title: 'How Trigram Indexing Accelerates Arbitrary Regexes',
          subtitle: 'ripgrep scans 1M files in ~2 seconds when warm, but multi-repo web search needs <50 ms across 50+ GB.',
          tag: 'Search Architecture',
          takeaway: 'Zoekt indexes every 3-byte substring (trigram) with positional offsets into memory-mapped shards, turning regex queries into fast sorted posting-list intersections that eliminate >99.9% of files before regex evaluation.',
          visual: <ZoektTrigramSvg />,
          terms: ['trigram', 'inverted index', 'Zoekt', 'positional intersection'],
          notes: (
            <>
              <p>
                Walk through the three columns from left to right: in Step 1 (blue), Zoekt parses the regex{' '}
                <code>/func\s+Handle[A-Z]\w+/</code> and extracts the required 3-byte literals (<code>fun</code>,{' '}
                <code>unc</code>, <code>Han</code>, <code>and</code>, <code>ndl</code>, <code>dle</code>). In Step 2
                (purple), intersecting those sorted posting lists narrows 1,200,000 files down to just 14 candidates. In
                Step 3 (green), the full regex engine runs only on those 14 files!
              </p>
              <p>
                Pioneered by Russ Cox for Google Code Search and modernized in <strong>Zoekt</strong> (used by
                Sourcegraph and GitLab), delta-encoded document/byte-offset posting lists live inside immutable{' '}
                <code>.zoekt</code> shards mapped via <code>mmap</code>.
              </p>
              <Callout kind="pitfall" title="When Trigram Indexing Degrades">
                If a regex has fewer than 3 consecutive literal characters (e.g., <code>/a.*b/</code> or{' '}
                <code>/[0-9]&#123;4&#125;/</code>), the query analyzer extracts <strong>no usable trigrams</strong> and
                must fall back to scanning every shard—creating CPU/IOPS spikes! Production code-search clusters enforce
                timeouts and shard parallelism caps on zero-trigram queries.
              </Callout>
            </>
          ),
        },
        {
          id: 'worked-trigram-posting-example',
          title: 'Worked Example: 3-File Trigram Index & Intersection',
          subtitle: 'Hand-trace how querying "handle" eliminates non-matching files without opening them.',
          tag: 'Worked Trace',
          takeaway: 'Intersecting sorted trigram posting lists guarantees zero false negatives: any file missing even one required trigram cannot possibly contain the substring and is skipped completely.',
          visual: (
            <StateTrace
              title='Corpus: doc0="handle", doc1="handler", doc2="candle" | Query: /handle/'
              columns={['Stage', 'Trigrams / Posting Lists', 'Candidate Docs']}
              steps={[
                {
                  label: '1. Build Trigram Index',
                  summary: 'Slide a 3-byte window across each file to populate inverted posting lists.',
                  status: 'normal',
                  state: {
                    'han': '[doc0, doc1]',
                    'and': '[doc0, doc1, doc2]',
                    'ndl, dle': '[doc0, doc1, doc2]',
                  },
                },
                {
                  label: '2. Intersect Query Trigrams',
                  summary: 'Query "handle" requires (han ∩ and ∩ ndl ∩ dle). Intersect sorted lists!',
                  status: 'ok',
                  state: {
                    'han ∩ and': '[doc0, doc1] (doc2 pruned immediately!)',
                    '∩ ndl ∩ dle': '[doc0, doc1]',
                    'Files Read for Regex': '2 of 3 (doc2 never opened!)',
                  },
                },
                {
                  label: '3. Zero-Trigram Edge Case',
                  summary: 'Query /a.*b/ has no 3-byte literal run → empty trigram set → full shard scan fallback.',
                  status: 'fault',
                  state: {
                    'Extracted Trigrams': '∅ (none >= 3 chars)',
                    'Candidate Docs': '[doc0, doc1, doc2] (0% pruned)',
                    'Mitigation': 'Enforce query timeout & shard concurrency cap',
                  },
                },
              ]}
            />
          ),
          terms: ['posting intersection', 'zero-trigram query', 'false negatives'],
          notes: (
            <>
              <p>
                Trace this 3-file corpus step by step: <code>doc2</code> (&ldquo;candle&rdquo;) shares{' '}
                <code>and</code>, <code>ndl</code>, and <code>dle</code>, so a naive keyword search might scan it—yet
                intersecting with <code>han: [doc0, doc1]</code> eliminates <code>doc2</code> in microseconds without
                ever reading its file bytes! Meanwhile, Step 3 reminds you why regexes without a 3-character literal
                anchor (like <code>/a.*b/</code>) defeat trigram pruning and must be bounded by timeouts in production.
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'structural-ast-codemods',
      number: '7.3.2',
      title: 'Structural Codemods (Comby & ast-grep) vs. Brittle Regex Refactors',
      depth: 'sota',
      summary:
        'Why regex fails on nested delimiters, strings, and comments—and how Comby parser combinators and Tree-sitter ast-grep execute safe, large-scale codebase migrations.',
      terms: ['Comby', 'ast-grep', 'Tree-sitter CST', 'metavariable', 'relational rule', 'codemod'],
      slides: [
        {
          id: 'why-regex-fails-nested-syntax',
          title: 'Why Regex Breaks on Nested Code Refactors',
          subtitle: 'Illustrate the Pumping Lemma trap with nested parentheses and string literals before introducing Comby and ast-grep.',
          tag: 'Motivation & Primer',
          fragments: 1,
          takeaway: 'Regular expressions cannot track arbitrary parenthesis nesting or distinguish code from comments and strings; structural codemods match balanced delimiters (Comby) or full Tree-sitter Concrete Syntax Trees (ast-grep).',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.85rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--danger)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                    Broken Regex Refactor
                  </div>
                  <pre className="mono" style={{ margin: 0, fontSize: '0.75rem', whiteSpace: 'pre-wrap' }}>
{`// Target code:
retry(getUrl(), mkOpts(1))
msg = "do not retry(a, b)"

// sed 's/retry(\(.*\),\(.*\))/.../':
// Greedy .* swallows across calls, or lazy .*?
// stops at inner ')' inside getUrl()!`}
                  </pre>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                    Structural Codemod Tools
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                    <li>
                      <strong>Comby:</strong> Uses lightweight parser combinators that count balanced{' '}
                      <code>()</code>, <code>[]</code>, <code>&#123;&#125;</code> and skip strings/comments automatically.
                    </li>
                    <li>
                      <strong><code>ast-grep</code> (<code>sg</code>):</strong> Compiles your pattern into a real{' '}
                      <strong>Tree-sitter CST</strong> node query with metavariables (<code>$URL</code>,{' '}
                      <code>$$$ARGS</code>) and relational rules (<code>inside</code>, <code>not</code>).
                    </li>
                  </ul>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['codemod', 'balanced delimiters', 'Comby', 'ast-grep', 'metavariable'],
          notes: (
            <>
              <p>
                Once trigram search locates 10,000 call sites across a monorepo, how do you rewrite them safely? Look at
                the red box: a regular expression has finite state and cannot count arbitrarily nested parentheses—so{' '}
                <code>retry(getUrl(), mkOpts(1))</code> either stops at the closing parenthesis of <code>getUrl()</code>{' '}
                or corrupts string literals like <code>&quot;do not retry(a, b)&quot;</code>.
              </p>
              <p>
                Now look at the green box: <strong>Comby</strong> and <strong><code>ast-grep</code></strong> solve this
                without booting a slow whole-repo compiler. Compare both on the next slide.
              </p>
            </>
          ),
        },
        {
          id: 'comby-vs-ast-grep',
          title: 'Balanced Delimiters (Comby) vs. Full CST Patterns (ast-grep)',
          subtitle: 'Migrating 10,000 call sites safely without matching inside string literals or breaking nested calls.',
          tag: '2024–2026 Codemod SOTA',
          fragments: 1,
          takeaway: 'Regex cannot parse context-free nesting; Comby matches balanced delimiters across languages with zero grammar config, while ast-grep compiles Tree-sitter CST patterns + relational rules for precision refactoring.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
              <Fragment index={0} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--purple)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)', textTransform: 'none' }}>
                    Comby: Lightweight Balanced-Delimiter Combinators
                  </div>
                  <pre className="mono" style={{ margin: 0, padding: '0.55rem', fontSize: '0.73rem', background: 'var(--bg-code)', borderRadius: 6, overflowX: 'auto' }}>
{`# Match template -> Rewrite template
# :[args] matches balanced (), [], {}, ignoring strings/comments!
comby 'fetch(:[url], :[opts])' \\
      'httpGet(:[url], :[opts])' \\
      .ts -in-place`}
                  </pre>
                  <p style={{ margin: '0.5rem 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    <strong>Strength:</strong> Works across 40+ languages (even mixed SQL/HTML/Rust macros) using a tiny
                    per-language lexer table for comments, strings, and paired brackets—zero compiler setup.
                  </p>
                </div>
              </Fragment>
              <Fragment index={1} focusMode="highlight">
                <div className="panel-box" style={{ minWidth: 0, borderTop: '3px solid var(--ok)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)', textTransform: 'none' }}>
                    ast-grep (sg): Tree-sitter CST Pattern + Relational Rules
                  </div>
                  <pre className="mono" style={{ margin: 0, padding: '0.55rem', fontSize: '0.73rem', background: 'var(--bg-code)', borderRadius: 6, overflowX: 'auto' }}>
{`# Matches valid Tree-sitter CST nodes, NOT text substrings
id: no-await-in-loop
language: typescript
rule:
  pattern: await $EXPR
  inside:
    kind: for_statement
    stopBy: { kind: arrow_function }`}
                  </pre>
                  <p style={{ margin: '0.5rem 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    <strong>Strength:</strong> Knows exact grammar node kinds (<code>for_statement</code>,{' '}
                    <code>arrow_function</code>), supports variadic <code>$$$ARGS</code>, and runs Rust-parallel lints +
                    autofixes at ~100k LOC/sec!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          terms: ['Comby', 'ast-grep', 'stopBy', 'metavariable', 'Context-Free Grammar'],
          notes: (
            <>
              <p>
                By the Pumping Lemma, regular expressions cannot match arbitrarily nested parentheses (<code>f(g(x), h(y))</code>).
                A naive regex codemod like <code>s/log\((.*?)\)/info($1)/g</code> stops early at the first inner{' '}
                <code>)</code> or silently rewrites commented-out code and error-message strings.
              </p>
              <p>
                Notice the tradeoff between <strong>Comby</strong> and <strong>ast-grep</strong> (and compiler-backed
                tools like TypeScript <code>ts-morph</code> or Go <code>eg</code>/<code>refactor</code>): Comby and{' '}
                <code>ast-grep</code> operate purely syntactically (zero type resolution), making them 100× faster and
                tolerant of unbuildable branches—whereas semantic renames across polymorphic interfaces still require an
                LSP/compiler type graph.
              </p>
            </>
          ),
        },
        {
          id: 'ast-grep-codemod-walkthrough',
          title: 'Production Codemod Recipe: Safe API Migration with ast-grep',
          subtitle: 'Combining structural patterns, negative relational constraints, and YAML test suites for zero-regression migrations.',
          tag: 'Production Pattern',
          visual: (
            <CodeWalkthrough
              title="ast-grep YAML Rule + Automated Codemod Test"
              filename="migrate-retry.yml"
              language="bash"
              code={`id: migrate-legacy-client-retry
language: python
rule:
  pattern: client.post($URL, retries=$N, $$$REST)
  not:
    inside:
      kind: comment
constraints:
  N:
    regex: "^[0-9]+$"
fix: |
  client.post($URL, policy=RetryPolicy(max_attempts=$N), $$$REST)
---
# Run dry-run diff across monorepo, then apply + verify with pytest/mypy:
sg scan --rule migrate-retry.yml --json | jq length
sg scan --rule migrate-retry.yml --update-all`}
              steps={[
                {
                  title: 'CST Pattern Matching with Variadic $$$REST',
                  lines: [1, 4],
                  explanation:
                    'ast-grep parses the pattern itself into a Tree-sitter CST snippet, matching `client.post(...)` regardless of whitespace, line wrapping, or keyword argument order.',
                },
                {
                  title: 'Metavariable Constraints & Relational Guard',
                  lines: [5, 10],
                  explanation:
                    '`constraints.N` ensures `$N` is an integer literal (avoiding dynamic variables that need manual review), and `not.inside` excludes commented examples.',
                },
                {
                  title: 'Lossless CST Rewrite & Deterministic Verification',
                  lines: [11, 16],
                  explanation:
                    'Only the matched byte span is spliced, leaving surrounding formatting intact—followed immediately by `mypy`/`pytest` in CI to catch any edge cases.',
                },
              ]}
            />
          ),
          terms: ['ast-grep', 'constraints', 'variadic metavariable', 'dry-run'],
          notes: (
            <p>
              In Staff-level platform engineering, large codemods pair <code>ast-grep</code> (for 98% mechanical syntax
              rewrites) with a strict typechecker + test gate, leaving only dynamic call sites flagged for human or
              AI-agent follow-up.
            </p>
          ),
        },
      ],
    },
    {
      id: 'production-lsp-triage-and-lab',
      number: '7.3.3',
      title: 'Production IDE/LSP Triage & Interactive Query Lab',
      depth: 'sota',
      summary:
        'Diagnose LSP OOMs, proc-macro storms, and symlink-loop indexing stalls in huge monorepos, and experiment directly in the Chapter 7 interactive lab.',
      terms: ['rust-analyzer memory', 'tsserver max-old-space', 'compile_commands.json', 'LSP telemetry'],
      slides: [
        {
          id: 'production-lsp-triage',
          title: 'Staff Playbook: Triage Recipes for Slow or Crashing Language Servers',
          subtitle: 'What causes a 12 GB clangd/tsserver/rust-analyzer spike on Monday morning—and how to isolate it.',
          tag: 'Production Triage',
          visual: (
            <MetricChart
              title="Typical Root Causes of IDE LSP > 2s Latency Spikes in Monorepos"
              defaultScale="linear"
              items={[
                {
                  label: 'Unexcluded Generated / Build Dirs',
                  sublabel: 'target/, node_modules/, dist/ watched by inotify',
                  value: 42,
                  displayValue: '42% of incidents',
                  tone: 'danger',
                },
                {
                  label: 'Unbounded Macro / Type-Level Recursion',
                  sublabel: 'Deep TS conditional types or Rust proc-macros',
                  value: 28,
                  displayValue: '28% of incidents',
                  tone: 'warn',
                },
                {
                  label: 'Multiple Competing LSP Instances',
                  sublabel: '3 editor windows spawning 3× 6 GB JVM/Node heaps',
                  value: 19,
                  displayValue: '19% of incidents',
                  tone: 'purple',
                },
                {
                  label: 'Missing compile_commands.json / Pre-index',
                  sublabel: 'C++/Bazel server parses headers with wrong -I flags',
                  value: 11,
                  displayValue: '11% of incidents',
                  tone: 'accent',
                },
              ]}
              footnote="Representative Staff DevEx incident taxonomy: fixing watcher exclusions and pre-warming shared workspace indices eliminates >70% of IDE freezes."
            />
          ),
          terms: ['inotify', 'watcher exclusions', 'compile_commands.json', 'LSP telemetry'],
          notes: (
            <>
              <p>
                Three concrete production fixes save massive engineering hours: (1) configure{' '}
                <code>files.watcherExclude</code> / <code>.ignore</code> so LSP file watchers never subscribe to{' '}
                <code>bazel-bin/</code>, <code>target/</code>, or <code>.git/objects/</code>; (2) cap Node{' '}
                <code>tsserver</code> heap (<code>--max-old-space-size</code>) and enforce project references (
                <code>composite: true</code>) so TypeScript loads <code>.d.ts</code> summaries instead of full ASTs for
                upstream packages; (3) capture <strong>LSP JSON-RPC traces</strong> (<code>trace.server: verbose</code>)
                to distinguish IPC/UTF-16 stalls from actual server-side typechecking bottlenecks.
              </p>
            </>
          ),
        },
        {
          id: 'ch7-interactive-lab-slide',
          title: 'Interactive Lab: Tree-sitter CST, Salsa Early-Cutoff & UTF-16/AST Traps',
          subtitle: 'Switch between incremental edits, UTF-16 surrogate skew, and Comby/ast-grep codemod evaluation.',
          tag: 'Interactive Lab',
          visual: <SalsaTreeSitterQueryLab />,
          terms: ['Tree-sitter', 'Salsa', 'early cutoff', 'UTF-16', 'ast-grep'],
          notes: (
            <p>
              Try all three tabs: first compare a function-body edit (where <code>item_tree</code> triggers early cutoff)
              against a return-type signature edit; then inspect how a non-BMP emoji shifts UTF-8 byte offsets vs.
              UTF-16 code units; finally compare why naive regex breaks on nested parentheses while Comby and{' '}
              <code>ast-grep</code> preserve strings, comments, and nesting.
            </p>
          ),
        },
        {
          id: 'check-zoekt-astgrep',
          title: 'Retrieval Check: Code Search & Codemod Selection',
          subtitle: 'Choose the right architecture for cross-repo search and nested syntax refactoring.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="A platform team needs to (1) find all occurrences of `retry(fn, opts)` across 2,400 Git repositories in <100 ms from a web UI, and (2) refactor `retry(a(), b(1))` to `withRetry(a(), { backoff: b(1) })` without touching comments or string literals."
              prompt="Which combination solves both requirements cleanly?"
              options={[
                {
                  id: 'a',
                  label: 'Run `sed -E "s/retry\\((.*),(.*)\\)/withRetry($1,{backoff:$2})/g"` over nightly tarballs',
                  detail: 'POSIX regex rewrite across tarballs',
                },
                {
                  id: 'b',
                  label: 'Run `git grep` serially on every user web request and edit with Python `str.replace`',
                  detail: 'On-demand git grep',
                },
                {
                  id: 'c',
                  label: 'Index all 2,400 repos into Zoekt trigram shards for <50 ms search, and apply the refactor using ast-grep (Tree-sitter CST) or Comby balanced-delimiter matching followed by CI typecheck',
                  detail: 'Trigram index for discovery + structural CST matching for safe rewriting',
                },
                {
                  id: 'd',
                  label: 'Boot 2,400 rust-analyzer / tsserver LSP processes inside the web search frontend for every keystroke',
                  detail: 'Full semantic LSP per search query',
                },
              ]}
              correctId="c"
              explanation="Zoekt trigram inverted shards prune 99.9%+ of files in milliseconds for multi-repo search, whereas running git grep or booting 2,400 LSP servers per query does not scale. For the refactor, `retry(a(), b(1))` has nested parentheses that break regex capture groups—Comby (balanced delimiters) and ast-grep (Tree-sitter CST) handle nesting, strings, and comments safely."
            />
          ),
          terms: ['Zoekt', 'ast-grep', 'Comby', 'nested delimiters'],
          notes: (
            <p>
              Always match the tool to the exact stage of the pipeline: <strong>trigrams</strong> for global candidate
              retrieval, <strong>Tree-sitter / Comby</strong> for syntax-safe structural matching, and{' '}
              <strong>LSP / compiler typecheckers</strong> for semantic verification.
            </p>
          ),
        },
      ],
    },
  ],
};
