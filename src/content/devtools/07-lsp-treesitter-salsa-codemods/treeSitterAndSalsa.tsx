import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, MetricChart, StateTrace } from '@/primitives';

function TreeSitterSubtreeReuseSvg() {
  return (
    <svg
      viewBox="0 0 820 252"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Tree-sitter incremental CST parsing reusing untouched subtrees via structural sharing while only re-parsing the edited spine"
    >
      <defs>
        <marker id="tsBlue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="tsOk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Old Tree Root */}
      <rect x="30" y="16" width="160" height="34" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="110" y="37" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        source_file (v1)
      </text>

      {/* New Tree Root */}
      <rect x="520" y="16" width="180" height="34" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="610" y="37" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        source_file (v2 — new spine)
      </text>

      {/* Shared Subtree 1: imports + struct */}
      <rect x="30" y="96" width="210" height="58" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="135" y="117" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        struct Order &#123; ... &#125; (REUSED)
      </text>
      <text x="135" y="134" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        Zero allocation! Same Arc/Subtree ptr
      </text>
      <text x="135" y="147" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        has_changes = false
      </text>

      {/* Shared Subtree 2: fn helper */}
      <rect x="274" y="96" width="210" height="58" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="379" y="117" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        fn helper() &#123; ... &#125; (REUSED)
      </text>
      <text x="379" y="134" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        Byte offset shifted via ts_tree_edit()
      </text>
      <text x="379" y="147" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        No re-lexing of 2,000 tokens!
      </text>

      {/* Edited Subtree 3: fn checkout */}
      <rect x="520" y="96" width="276" height="58" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="658" y="117" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        fn checkout() (RE-PARSED)
      </text>
      <text x="658" y="134" textAnchor="middle" fontSize="8" fill="var(--text-secondary)">
        Overlapped edited byte range [1420..1428]
      </text>
      <text x="658" y="147" textAnchor="middle" fontSize="7.6" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        GLR recovers ERROR/MISSING if incomplete
      </text>

      {/* Edges */}
      <line x1="80" y1="50" x2="110" y2="94" stroke="var(--border-strong)" strokeDasharray="4 3" />
      <line x1="565" y1="50" x2="175" y2="95" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#tsOk)" />
      <line x1="595" y1="50" x2="395" y2="95" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#tsOk)" />
      <line x1="635" y1="50" x2="658" y2="95" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#tsBlue)" />

      {/* Bottom Summary Banner */}
      <rect x="30" y="176" width="766" height="60" rx="8" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="413" y="198" textAnchor="middle" fontSize="9.4" fontWeight="700" fill="var(--accent)">
        Key Insight: Subtrees store relative byte lengths (padding + span), NOT absolute start offsets!
      </text>
      <text x="413" y="217" textAnchor="middle" fontSize="8.2" fill="var(--text-secondary)">
        Because a subtree only stores its internal width, shifting fn helper() down by +12 bytes never mutates its interior nodes—yielding &lt; 0.5 ms edits on 50k-LOC files.
      </text>
    </svg>
  );
}

function RowanGreenRedSvg() {
  return (
    <svg
      viewBox="0 0 820 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Rowan Green immutable width-only tree shared across revisions vs ephemeral Red cursor tree providing parent pointers and absolute byte offsets"
    >
      {/* Green Tree */}
      <rect x="14" y="14" width="384" height="204" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="206" y="36" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        Green Tree (Immutable, Interned, No Parent Ptrs)
      </text>
      <rect x="32" y="50" width="348" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="206" y="69" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        GreenNode(FN_DEF, width=48B)
      </text>
      <text x="206" y="84" textAnchor="middle" fontSize="7.8" fill="var(--text-muted)">
        Stores ONLY kind, relative byte length, &amp; Arc&lt;GreenChild&gt;
      </text>
      <rect x="32" y="106" width="164" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="114" y="125" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        PARAM_LIST (14B)
      </text>
      <text x="114" y="140" textAnchor="middle" fontSize="7.5" fill="var(--ok)">
        Shared across 100s of edits!
      </text>
      <rect x="216" y="106" width="164" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="298" y="125" textAnchor="middle" fontSize="8.3" fontFamily="var(--font-mono)" fill="var(--text)">
        BLOCK_EXPR (34B)
      </text>
      <text x="298" y="140" textAnchor="middle" fontSize="7.5" fill="var(--text-muted)">
        Identical tokens interned
      </text>
      <text x="206" y="182" textAnchor="middle" fontSize="8.1" fill="var(--text-secondary)">
        Why no parent pointers? A parent pointer embeds an absolute ancestor!
      </text>
      <text x="206" y="198" textAnchor="middle" fontSize="8.1" fill="var(--text-secondary)">
        Omitting parent ptrs + offsets makes subtrees 100% position-independent.
      </text>

      {/* Red Tree */}
      <rect x="418" y="14" width="388" height="204" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="612" y="36" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        Red Tree (Ephemeral Facade Created Lazily on Demand)
      </text>
      <rect x="436" y="50" width="352" height="54" rx="6" fill="var(--bg-elevated)" stroke="var(--danger-border)" />
      <text x="612" y="69" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        SyntaxNode &#123; green: Arc, parent: Option&lt;Red&gt;, offset: 1420 &#125;
      </text>
      <text x="612" y="88" textAnchor="middle" fontSize="7.8" fill="var(--text-secondary)">
        Computes absolute TextRange [1420..1468) + upward parent() links on walk
      </text>
      <rect x="436" y="116" width="352" height="86" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="612" y="137" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--text)">
        Why Salsa + Rowan Work Together:
      </text>
      <text x="612" y="156" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
        1. Salsa caches GreenNodes (immune to whitespace shift above).
      </text>
      <text x="612" y="173" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
        2. Red cursors let IDE passes ask node.parent() &amp; node.text_range().
      </text>
      <text x="612" y="190" textAnchor="middle" fontSize="7.9" fill="var(--text-secondary)">
        3. Dropped immediately after hover/diagnostic query finishes!
      </text>
    </svg>
  );
}

export const treeSitterAndSalsaTopic: Topic = {
  id: 'tree-sitter-and-salsa',
  number: '7.2',
  title: 'Tree-sitter GLR Parsing & Salsa Demand-Driven Query DAGs',
  summary:
    'Understand why batch compilers fail mid-typing, how Tree-sitter achieves sub-millisecond incremental GLR parsing with error recovery, and how Salsa/Rowan avoid whole-crate re-typechecking via durability levels and early-cutoff revision checks.',
  status: 'ready',
  sections: [
    {
      id: 'treesitter-glr-incremental',
      number: '7.2.1',
      title: 'Why Batch Compilers Fail Live Edits vs. Tree-sitter GLR CSTs',
      depth: 'mechanism',
      summary:
        'Batch parsers stop on the first missing brace and re-lex entire files; Tree-sitter uses incremental Concrete Syntax Trees (CSTs) and Generalized LR (GLR) parsing to recover gracefully in <1 ms.',
      terms: ['CST vs AST', 'GLR', 'ts_tree_edit', 'error recovery', 'ERROR node', 'MISSING node'],
      slides: [
        {
          id: 'batch-vs-treesitter-cst',
          title: 'Batch Compilers vs. Error-Recovering Concrete Syntax Trees',
          subtitle: 'An IDE spends 90% of its life analyzing syntactically broken, half-typed source files.',
          tag: 'Core Contrast',
          takeaway: 'While batch compilers discard trivia and bail on syntax errors, Tree-sitter builds a lossless Concrete Syntax Tree (CST) whose incremental ts_tree_edit() reuses >90% of untouched subtrees in under 1 ms.',
          visual: <TreeSitterSubtreeReuseSvg />,
          terms: ['CST', 'ts_tree_edit', 'structural sharing', 'relative byte span'],
          notes: (
            <>
              <p>
                A batch compiler (like <code>rustc</code> or <code>gcc</code> in CLI mode) is built for a world where code
                is mostly valid and runs once per invocation: it lexes from byte 0 to EOF, builds an{' '}
                <strong>Abstract Syntax Tree (AST)</strong> that drops comments/whitespace, and aborts or emits cascade
                errors on a missing semicolon.
              </p>
              <p>
                An interactive editor cannot wait 40–200 ms per keystroke—and cannot lose type information just because
                the engineer typed <code>let x = req.</code> without a trailing semicolon! <strong>Tree-sitter</strong>{' '}
                solves this with two mechanisms:
              </p>
              <ul>
                <li>
                  <strong>Lossless Concrete Syntax Tree (CST):</strong> Every token, comment, and byte span is preserved
                  using relative widths rather than absolute offsets, enabling copy-on-write structural sharing.
                </li>
                <li>
                  <strong>Two-step incremental update:</strong> First, <code>ts_tree_edit(tree, &amp;edit)</code> marks
                  only ancestor nodes overlapping the edited byte range as <code>has_changes = true</code> in{' '}
                  <code>O(tree_depth)</code>. Second, <code>ts_parser_parse(parser, old_tree, ...)</code> skips
                  re-lexing/re-parsing any clean subtree whose lookahead state matches!
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'glr-ambiguity-error-recovery',
          title: 'GLR Stack-Splitting & Cost-Bounded Error Recovery',
          subtitle: 'How Tree-sitter handles ambiguous grammars (C/C++ casts vs. multiplication) and mid-line syntax errors.',
          tag: 'Parser Internals',
          takeaway: 'Tree-sitter compiles a Generalized LR (GLR) automaton that forks parse stacks on shift/reduce conflicts and searches minimum-cost ERROR/MISSING recoveries so downstream autocomplete still resolves types.',
          visual: (
            <StateTrace
              title="Tree-sitter GLR Stack & Error Recovery Trace on Incomplete Input"
              columns={['Parser State', 'Active Value', 'Mechanism']}
              steps={[
                {
                  label: '1. Valid Prefix',
                  summary: 'Parser shifts `fn`, `f`, `(`, `)`, `{`, `let`, `x`, `=`, `user`, `.` cleanly on the main LR stack.',
                  status: 'normal',
                  state: {
                    Tokens: 'fn f() { let x = user.',
                    ActiveStacks: '1 LR stack (state S_dot)',
                    CST: 'field_expression(user, ".") open',
                  },
                },
                {
                  label: '2. Unexpected `}`',
                  summary: 'Lookahead sees closing `}` instead of identifier! Standard LR(1) parser would abort here and discard the function body.',
                  status: 'fault',
                  state: {
                    Tokens: '... user. }',
                    ActiveStacks: 'Syntax conflict at S_dot on `}`',
                    CST: 'No identifier token before `}`',
                  },
                },
                {
                  label: '3. GLR Recovery Search',
                  summary: 'Tree-sitter spawns recovery branches: (A) insert synthetic MISSING(identifier) + MISSING(";"), vs (B) wrap tokens in ERROR node and skip to `}`.',
                  status: 'normal',
                  state: {
                    BranchA_Cost: 'Insert MISSING(ident) + MISSING(";") -> low cost',
                    BranchB_Cost: 'Wrap entire stmt in ERROR -> high structural loss',
                    ActiveStacks: '2 parallel GLR stacks pruned by cost',
                  },
                },
                {
                  label: '4. Local Recovery Win',
                  summary: 'Branch A wins! CST keeps `field_expression(value: identifier("user"), field: MISSING)` so LSP resolves `user` type and serves dot-completion!',
                  status: 'ok',
                  state: {
                    Tokens: 'fn f() { let x = user. <MISSING ;> }',
                    ActiveStacks: 'Merged back to 1 stack at EOF',
                    CST: 'Sibling functions 100% intact!',
                  },
                },
              ]}
            />
          ),
          terms: ['GLR', 'shift/reduce conflict', 'stack splitting', 'MISSING node', 'ERROR node'],
          notes: (
            <>
              <p>
                Real programming languages are rarely strictly deterministic <code>LR(1)</code>. In C++,{' '}
                <code>(A) * B</code> could be a type cast of dereferenced <code>B</code> or multiplication of parenthesized{' '}
                <code>A</code> by <code>B</code>; in TypeScript, <code>(a, b) =&gt; ...</code> looks like a
                parenthesized comma expression until the <code>=&gt;</code> token arrives many tokens later!
              </p>
              <p>
                A <strong>GLR (Generalized LR)</strong> parser resolves this without exponential backtracking: when a
                conflict occurs, it forks the parse stack into parallel branches using a Graph-Structured Stack (GSS),
                advances them in lockstep over the incoming tokens, and merges or prunes branches as soon as disambiguating
                tokens appear. When syntax is genuinely broken mid-edit, the exact same multi-stack search evaluates
                skipping tokens (<code>ERROR</code>) vs. synthesizing expected tokens (<code>MISSING</code>) to localize
                damage to the current statement.
              </p>
            </>
          ),
        },
        {
          id: 'treesitter-latency-chart',
          title: 'Incremental Parse Latency vs. File Size',
          subtitle: 'Comparing batch re-parse cost against incremental CST reuse on a 50,000-line Rust file.',
          tag: 'Performance Profile',
          visual: (
            <MetricChart
              title="Single-Keystroke Reparse Time (50,000-LOC Rust File)"
              defaultScale="log"
              items={[
                {
                  label: 'Batch Compiler Full Lex + Parse',
                  sublabel: 'Re-scans all 1.8 MB from byte 0',
                  value: 68,
                  displayValue: '68.0 ms',
                  tone: 'danger',
                },
                {
                  label: 'Batch AST + Trivia Re-parse',
                  sublabel: 'Drops comments, still O(N) tokens',
                  value: 41,
                  displayValue: '41.0 ms',
                  tone: 'warn',
                },
                {
                  label: 'Tree-sitter Structural Syntax Error Edit',
                  sublabel: 'GLR recovery inside 120-line fn',
                  value: 0.42,
                  displayValue: '0.42 ms',
                  tone: 'accent',
                },
                {
                  label: 'Tree-sitter Normal Body Keystroke',
                  sublabel: '>95% subtrees shared via ts_tree_edit',
                  value: 0.14,
                  displayValue: '0.14 ms',
                  tone: 'ok',
                },
              ]}
              footnote="Logarithmic scale. At 60 FPS (16.6 ms frame budget) or 120 FPS (8.3 ms), batch parsing blows the latency budget by 4–8× per keystroke while incremental CST parsing stays < 0.5 ms."
            />
          ),
          terms: ['frame budget', 'sub-millisecond parsing', 'O(tree_depth)'],
          notes: (
            <p>
              Note that even with Tree-sitter, syntax parsing is only the <em>first</em> stage of an IDE! Once the CST
              updates in 0.2 ms, semantic analysis (name resolution, macro expansion, trait/type inference) still needs
              to avoid re-checking the whole workspace on every keystroke—which is where <strong>Salsa</strong> and{' '}
              <strong>Rowan</strong> take over.
            </p>
          ),
        },
      ],
    },
    {
      id: 'salsa-rowan-incremental-ide',
      number: '7.2.2',
      title: 'Salsa Demand-Driven Memoization, Durability & Rowan Green/Red Trees',
      depth: 'internals',
      summary:
        'Inside rust-analyzer’s incremental compiler engine: pull-based Salsa query DAGs, LOW/MEDIUM/HIGH input durability levels, Rowan Green/Red trees, and early-cutoff revision invariance.',
      terms: ['Salsa', 'rust-analyzer', 'Rowan', 'Green/Red tree', 'durability', 'early cutoff', 'ItemTree'],
      slides: [
        {
          id: 'rowan-green-red-trees',
          title: 'Rowan Green/Red Trees: Decoupling Syntax from Byte Offsets',
          subtitle: 'Why storing absolute line/column numbers inside cached AST nodes destroys incremental memoization.',
          tag: 'Data Structure Internals',
          takeaway: 'Rowan splits syntax trees into an immutable, offset-free Green tree (cached across edits) and lightweight on-demand Red cursor wrappers that compute parent links and absolute byte offsets lazily.',
          visual: <RowanGreenRedSvg />,
          terms: ['Rowan', 'GreenNode', 'SyntaxNode', 'structural sharing', 'position independence'],
          notes: (
            <>
              <p>
                Suppose you add 1 blank line at the top of <code>lib.rs</code>. Every function below line 1 shifts down
                by +1 byte. If your AST nodes store <code>start_offset: u32</code> or <code>parent: *const Node</code>,
                then <em>every single AST node in the entire file changes equality</em>! Downstream semantic queries
                comparing old vs. new AST nodes would see a 100% miss and re-typecheck the whole file.
              </p>
              <p>
                Borrowed from C#&apos;s Roslyn compiler and implemented in Rust as <strong>Rowan</strong> (used by{' '}
                <code>rust-analyzer</code>), the <strong>Green/Red tree</strong> pattern eliminates offsets from the
                stored tree:
              </p>
              <ul>
                <li>
                  <strong>Green nodes</strong> store only token kinds, text strings, and relative byte lengths. A
                  function&apos;s Green subtree is byte-for-byte identical whether it sits at line 10 or line 1,000!
                </li>
                <li>
                  <strong>Red nodes</strong> are thin transient cursors wrapping <code>(green, parent, offset)</code>,
                  created only while a query walks the tree and immediately dropped afterward.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: 'salsa-query-dag-early-cutoff',
          title: 'Salsa Query DAG: Early Cutoff & Durability Levels',
          subtitle: 'How rust-analyzer responds in <15 ms to body edits inside a 500,000-line Rust workspace.',
          tag: 'Query Engine Internals',
          takeaway: 'Salsa tracks (verified_at, changed_at) per memoized query, enforces early cutoff when a recomputed intermediate (like ItemTree) equals its prior output, and skips dependency checks for HIGH-durability inputs.',
          visual: (
            <CodeWalkthrough
              title="Salsa Memoized Query Verification & Early Cutoff Logic"
              filename="salsa_runtime.rs"
              language="rust"
              code={`struct Memo<V> {
    value: V,
    verified_at: Revision, // last revision known valid
    changed_at: Revision,  // last revision when value actually differed
    durability: Durability,
    deps: Vec<QueryKey>,
}

fn fetch<Q: Query>(db: &Database, key: Q) -> Q::Value {
    let rev = db.current_revision();
    let memo = db.get_memo(key);
    if memo.verified_at == rev { return memo.value.clone(); }

    // 1. Durability fast-path: skip checking deps if no input at
    //    this durability level changed since memo.verified_at!
    if db.last_changed_at(memo.durability) <= memo.verified_at {
        memo.verified_at = rev;
        return memo.value.clone();
    }

    // 2. Verify dependency edges: did any input's changed_at advance?
    let dirty = memo.deps.iter().any(|dep| {
        db.ensure_verified(dep);
        db.changed_at(dep) > memo.verified_at
    });
    if !dirty {
        memo.verified_at = rev;
        return memo.value.clone();
    }

    // 3. Recompute & Early Cutoff: if new_val == old_val, keep old changed_at!
    let new_val = Q::execute(db, key);
    memo.verified_at = rev;
    if new_val != memo.value {
        memo.value = new_val;
        memo.changed_at = rev;
    }
    memo.value.clone()
}`}
              steps={[
                {
                  title: 'Two-Revision Timestamp Invariant',
                  lines: [1, 6],
                  explanation:
                    'Every cached query result stores TWO revisions: verified_at (when we last proved it up-to-date) and changed_at (when its output value last actually changed).',
                },
                {
                  title: 'Durability Fast-Path (LOW / MEDIUM / HIGH)',
                  lines: [13, 19],
                  explanation:
                    'Inputs are tagged LOW (open editor files), MEDIUM (Cargo.toml), or HIGH (stdlib & crates.io). When you type in an open file, only LOW advances—so thousands of stdlib trait queries with durability=HIGH verify in O(1) without scanning their dependency lists!',
                },
                {
                  title: 'Pull-Based Dependency Verification',
                  lines: [21, 29],
                  explanation:
                    'Instead of eagerly pushing invalidations down a huge graph, Salsa checks dep.changed_at > memo.verified_at lazily only for queries actually needed by the user’s cursor/viewport.',
                },
                {
                  title: 'Early Cutoff Stops Cascade Re-Typechecking',
                  lines: [31, 39],
                  explanation:
                    'Suppose you edit inside `fn foo()` body. `parse_cst` changes, so `item_tree` (which extracts public signatures/structs) re-runs—sees identical signatures—and keeps its OLD `changed_at`! Every downstream crate typecheck sees `dep.changed_at <= verified_at` and skips completely.',
                },
              ]}
            />
          ),
          terms: ['verified_at', 'changed_at', 'Durability::HIGH', 'early cutoff', 'ItemTree'],
          notes: (
            <>
              <p>
                Notice how cleanly this mirrors the Build Systems à la Carte taxonomy from Chapter 5: Salsa is a{' '}
                <strong>constructive traces / verifying traces</strong> incremental build system at the granularity of
                individual functions and AST items inside RAM!
              </p>
              <Callout kind="production" title="Why ItemTree + SyntaxPtrs Exist in rust-analyzer">
                Even with Rowan Green trees, an edit inside a function body changes the file&apos;s root{' '}
                <code>GreenNode</code>. To guarantee <strong>early cutoff</strong> for all other files,{' '}
                <code>rust-analyzer</code> lowers each file&apos;s CST into an <code>ItemTree</code> containing only
                top-level signatures, struct fields, and macro invocations—stripped of function bodies and spans. Editing
                inside a function body never mutates the <code>ItemTree</code>, keeping cross-file typechecking at zero
                cost!
              </Callout>
            </>
          ),
        },
        {
          id: 'check-salsa-treesitter',
          title: 'Retrieval Check: Salsa Early Cutoff & Durability',
          subtitle: 'Predict what happens inside rust-analyzer when a developer edits an expression inside a single function.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              scenario="In a 300-crate Rust workspace at Revision 100, a developer changes `let tax = 8;` to `let tax = 9;` inside `fn compute_tax(cents: u64) -> u64` in `billing/src/lib.rs`, then hovers over a call to `std::vec::Vec::push` in the same file."
              prompt="Which statement accurately describes Salsa's execution at Revision 101?"
              options={[
                {
                  id: 'a',
                  label: 'All 300 crates must re-typecheck because changing `lib.rs` invalidated the root workspace GreenNode hash',
                  detail: 'Root CST hash change invalidates dependents',
                },
                {
                  id: 'b',
                  label: 'Stdlib queries (`Vec::push`) are marked `HIGH` durability and verify in O(1) without walking dependencies; `item_tree(lib.rs)` recomputes, sees an identical signature for `compute_tax`, triggers early cutoff (`changed_at` unchanged), and only `compute_tax`’s local body HIR/typecheck runs',
                  detail: 'Durability fast-path + ItemTree early cutoff isolate the edit',
                },
                {
                  id: 'c',
                  label: 'Tree-sitter must re-lex and re-parse every file in `billing/` because `let tax = 9;` changed byte offsets below it',
                  detail: 'Offset shift invalidates sibling files',
                },
                {
                  id: 'd',
                  label: 'Salsa eagerly pushes invalidations to all callers of `compute_tax` across all 300 crates before responding to hover',
                  detail: 'Eager push propagation',
                },
              ]}
              correctId="b"
              explanation="Salsa combines three optimizations here: (1) demand-driven pull evaluation only verifies queries needed for the active hover, (2) HIGH-durability stdlib queries verify in O(1) because only a LOW-durability input file changed, and (3) ItemTree strips function bodies so its output equals Revision 100—triggering early cutoff and sparing all 299 other crates and callers from re-typechecking."
            />
          ),
          terms: ['early cutoff', 'HIGH durability', 'demand-driven pull', 'ItemTree'],
          notes: (
            <p>
              Watch out for the converse failure mode in production: if a macro or <code>build.rs</code> modifies a
              generated file or proc-macro output frequently, marking it <code>HIGH</code> durability would corrupt
              soundness, while placing a volatile line-number field inside <code>ItemTree</code> breaks early cutoff and
              triggers workspace-wide re-typechecking on every newline!
            </p>
          ),
        },
      ],
    },
  ],
};
