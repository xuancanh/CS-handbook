import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  StateTrace,
} from '@/primitives';
import { ParserCombinatorTraceLab } from './labs/ParserCombinatorTraceLab';

function ParserCombinatorSvg() {
  return (
    <svg
      viewBox="0 0 800 185"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Parser combinators gluing char, digits, and char comma into a pair parser that converts string (12,34) into AST Pair(12, 34)"
    >
      <rect x="18" y="60" width="110" height="58" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="73" y="85" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">&quot;(12,34)&quot;</text>
      <text x="73" y="103" textAnchor="middle" fontSize="10" fill="var(--text-faint)">raw input</text>

      <line x1="128" y1="89" x2="156" y2="89" stroke="var(--accent)" strokeWidth="1.8" />
      <polygon points="156,84 166,89 156,94" fill="var(--accent)" />

      {/* Combinator pipeline box */}
      <rect x="168" y="20" width="440" height="138" rx="10" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="388" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">
        Applicative Pair Combinator (char &apos;(&apos; *&gt; int &lt;* char &apos;,&apos; &lt;*&gt; int &lt;* char &apos;)&apos;)
      </text>

      <rect x="184" y="60" width="74" height="56" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x="221" y="84" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">char(&apos;(&apos;)</text>
      <text x="221" y="102" textAnchor="middle" fontSize="9.5" fill="var(--text-faint)">discard</text>

      <rect x="268" y="60" width="74" height="56" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.2" />
      <text x="305" y="84" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--ok)">int()</text>
      <text x="305" y="102" textAnchor="middle" fontSize="9.5" fill="var(--ok)">keep 12</text>

      <rect x="352" y="60" width="74" height="56" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x="389" y="84" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">char(&apos;,&apos;)</text>
      <text x="389" y="102" textAnchor="middle" fontSize="9.5" fill="var(--text-faint)">discard</text>

      <rect x="436" y="60" width="74" height="56" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.2" />
      <text x="473" y="84" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--ok)">int()</text>
      <text x="473" y="102" textAnchor="middle" fontSize="9.5" fill="var(--ok)">keep 34</text>

      <rect x="520" y="60" width="74" height="56" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x="557" y="84" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">char(&apos;)&apos;)</text>
      <text x="557" y="102" textAnchor="middle" fontSize="9.5" fill="var(--text-faint)">discard</text>

      <text x="388" y="142" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">
        Each tiny parser consumes a prefix and hands the remaining slice to the next!
      </text>

      <line x1="608" y1="89" x2="636" y2="89" stroke="var(--ok)" strokeWidth="1.8" />
      <polygon points="636,84 646,89 636,94" fill="var(--ok)" />

      <rect x="648" y="60" width="134" height="58" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="715" y="85" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">Pair(12, 34)</text>
      <text x="715" y="103" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">rest = &quot;&quot;</text>
    </svg>
  );
}

function ElmTeaLoopSvg() {
  return (
    <svg
      viewBox="0 0 800 200"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Elm Architecture pure unidirectional loop: Model renders view, user triggers Msg, update produces new Model and pure Cmd executed by Runtime"
    >
      <rect x="30" y="34" width="160" height="68" rx="10" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="110" y="62" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--accent)">Model</text>
      <text x="110" y="82" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">Immutable State</text>

      <line x1="190" y1="68" x2="245" y2="68" stroke="var(--accent)" strokeWidth="2" />
      <polygon points="245,63 257,68 245,73" fill="var(--accent)" />
      <text x="220" y="57" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--accent)">view</text>

      <rect x="260" y="34" width="160" height="68" rx="10" fill="var(--teal-soft)" stroke="var(--teal-border)" strokeWidth="1.5" />
      <text x="340" y="62" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--teal)">HTML / UI</text>
      <text x="340" y="82" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">Pure description</text>

      <line x1="420" y1="68" x2="475" y2="68" stroke="var(--warn)" strokeWidth="2" />
      <polygon points="475,63 487,68 475,73" fill="var(--warn)" />
      <text x="450" y="57" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--warn)">Msg</text>

      <rect x="490" y="34" width="180" height="68" rx="10" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="580" y="62" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--purple)">update(msg, model)</text>
      <text x="580" y="82" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">-&gt; (Model&apos;, Cmd Msg)</text>

      {/* Loop back Model' */}
      <path d="M 540 102 L 540 162 L 110 162 L 110 112" fill="none" stroke="var(--ok)" strokeWidth="2" />
      <polygon points="105,112 110,100 115,112" fill="var(--ok)" />
      <text x="325" y="154" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        New immutable Model&apos; (instant time-travel &amp; deterministic tests!)
      </text>

      {/* Cmd to Runtime */}
      <rect x="692" y="122" width="90" height="58" rx="8" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="737" y="148" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--warn)">Runtime</text>
      <text x="737" y="165" textAnchor="middle" fontSize="10" fill="var(--text-muted)">runs Cmd</text>
      <path d="M 635 102 L 635 150 L 690 150" fill="none" stroke="var(--warn)" strokeWidth="1.5" strokeDasharray="4 3" />
    </svg>
  );
}

export const parsersAndElmArchitectureTopic: Topic = {
  id: 'parsers-and-elm-architecture',
  number: '9.1',
  title: 'Parser Combinators & Pure Unidirectional State (Elm/TEA)',
  summary:
    'Build composable recursive grammars from tiny Parser functions, compare LL(1) commit semantics in Megaparsec vs. zero-copy Rust nom slices, and structure interactive UIs with the pure Elm Architecture.',
  status: 'ready',
  sections: [
    {
      id: 'sec-9-1-1-parser-basics',
      number: '9.1.1',
      title: 'Applicative & Monadic Parser Combinators',
      depth: 'concept',
      summary:
        'See why regexes choke on nested grammar, learn the core Parser type in plain English, visualize a pair parser pipeline, and verify when Applicative suffices vs. Monad.',
      terms: ['parser combinator', 'applicative parser', 'monadic parser', 'AST', 'backtracking'],
      slides: [
        {
          id: 's-9-1-1-motivation',
          title: 'Beyond Regex: Composable Parsers as Pure Functions',
          subtitle: 'Tiny single-purpose parsers snap together like LEGO bricks into full language grammars.',
          fragments: 2,
          takeaway: 'A parser is just a function taking remaining input and returning either an error or (parsedValue, leftoverInput).',
          visual: (
            <div style={{ display: 'grid', gap: 12 }}>
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Why Regex Breaks &amp; Hand-Rolled Scanners Rot</div>
                  <p style={{ margin: 0, fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Regular expressions cannot match arbitrarily nested parentheses or JSON objects. Writing a
                    hand-rolled loop works at first, but index arithmetic, error column tracking, and whitespace
                    handling quickly tangle into brittle spaghetti.
                  </p>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Core Mental Model</div>
                    <p style={{ margin: 0, fontSize: 12.5, fontFamily: 'var(--font-mono)', color: 'var(--accent)' }}>
                      Parser a = String -&gt; Either Err (a, String)
                    </p>
                    <p style={{ margin: '6px 0 0', fontSize: 12.5, color: 'var(--text-secondary)' }}>
                      Consume a prefix, produce a typed value <code>a</code>, and return the unconsumed tail.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Applicative vs. Monadic</div>
                    <p style={{ margin: 0, fontSize: 12.5, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      Use <strong>Applicative</strong> (<code>&lt;*&gt;</code>, <code>*&gt;</code>) for fixed grammar
                      shapes (faster, statically inspectable). Use <strong>Monad</strong> (<code>&gt;&gt;=</code>) only
                      when the next grammar depends on parsed data (e.g., length-prefixed frames!).
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              That single type signature — <code>Input -&gt; Either Err (Value, Rest)</code> — is literally a{' '}
              <code>StateT Input (Either Err) Value</code> monad transformer from Chapter 6! Everything connects back
              together cleanly.
            </p>
          ),
        },
        {
          id: 's-9-1-1-diagram',
          title: 'Visualizing a Pair Parser Pipeline: "(12,34)" -> Pair(12, 34)',
          subtitle: 'Applicative operators *> and <* match delimiters and throw them away, keeping only the integers.',
          visual: <ParserCombinatorSvg />,
          notes: (
            <p>
              Notice how readable the resulting code is: it looks almost identical to a BNF grammar specification, yet
              it is completely type-checked by the host compiler and returns a strongly typed AST node directly!
            </p>
          ),
        },
        {
          id: 's-9-1-1-check',
          title: 'Quick Check: When Do You Need Monadic Parsing?',
          subtitle: 'Distinguish context-free applicative rules from context-sensitive monadic rules.',
          visual: (
            <CheckQuestion
              prompt="Which binary protocol rule genuinely requires monadic bind (>>=) rather than purely Applicative combinators?"
              options={[
                { id: 'a', label: 'Matching an opening "(" followed by digits and a closing ")"', detail: 'Fixed shape — Applicative handles it cleanly.' },
                { id: 'b', label: 'Parsing a comma-separated list of booleans', detail: 'Context-free repetition — Applicative suffices.' },
                { id: 'c', label: 'Reading a 4-byte length N and then reading EXACTLY N payload bytes', detail: 'The second parser depends dynamically on the parsed value N!' },
                { id: 'd', label: 'Skipping optional ASCII whitespace before a keyword', detail: 'Fixed optional prefix — Applicative suffices.' },
              ]}
              correctId="c"
              explanation="When the structure or byte count of the next parser depends on the runtime value produced by the previous parser (like a length-prefixed frame), you need monadic bind (>>=)."
            />
          ),
          notes: (
            <p>
              Even better: binary Rust libraries like <code>nom</code> expose <code>length_data(be_u32)</code> so you
              get that power in a single zero-copy call.
            </p>
          ),
        },
      ],
    },
    {
      id: 'sec-9-1-2-megaparsec-nom',
      number: '9.1.2',
      title: 'Megaparsec vs. nom: Zero-Copy, Commit & Error Quality',
      depth: 'internals',
      summary:
        'Prevent exponential backtracking and awful error messages using LL(1) commit semantics, read a zero-copy nom slice parser, and debug step-by-step in ParserCombinatorTraceLab.',
      terms: ['nom', 'Megaparsec', 'consumed vs empty', 'zero-copy slice', 'left recursion'],
      slides: [
        {
          id: 's-9-1-2-nom',
          title: 'Zero-Copy Parsing in Rust nom (Borrowed &str / &[u8] Slices)',
          subtitle: 'Return references directly into the input buffer instead of allocating a String per token.',
          visual: (
            <CodeWalkthrough
              title="Zero-Copy Key=Value Parser in nom"
              filename="kv_parser.rs"
              language="rust"
              code={`fn parse_kv(input: &str) -> IResult<&str, (&str, &str)> {
    let key = take_while1(|c: char| c.is_alphanumeric());
    let val = take_while1(|c: char| c != '\\n');
    // Returns (remaining_slice, (key_slice, val_slice)) — ZERO heap allocs!
    separated_pair(key, tag("="), val)(input)
}`}
              steps={[
                {
                  title: 'Lifetime borrows directly from input',
                  lines: [1, 1],
                  explanation: 'Both key and val are pointer+length views into the original buffer — zero malloc/String copying.',
                },
                {
                  title: 'Combinator glues three small parsers',
                  lines: [4, 5],
                  explanation: 'separated_pair parses key, discards "=", parses val, and leaves the tail starting at "\\n".',
                },
              ]}
            />
          ),
          notes: (
            <p>
              In Haskell, <strong>Megaparsec</strong> follows the LL(1) commit rule: once an alternative{' '}
              <em>consumes at least 1 character</em> and later fails, it commits and reports the exact inner column
              error instead of silently backtracking. Only wrap an alternative in <code>try(...)</code> when you truly
              need multi-character lookahead!
            </p>
          ),
        },
        {
          id: 's-9-1-2-lab',
          title: 'Interactive Lab: Parser Trace, TEA Loop & Nix Hash',
          subtitle: 'Compare Committed LL(1) vs. try() Backtracking on "(12,x)", then explore TEA and Nix hashes.',
          visual: <ParserCombinatorTraceLab />,
          notes: (
            <p>
              Select <strong>Input: (12,x)</strong> and toggle between <strong>Committed LL(1)</strong> and{' '}
              <strong>try() Backtracking</strong>. Notice how LL(1) points straight to column 5 (<code>expected digit, got &quot;x&quot;</code>),
              whereas careless <code>try()</code> rewinds to column 1 and hides the real bug!
            </p>
          ),
        },
        {
          id: 's-9-1-2-pitfalls',
          title: 'Staff Pitfall Checklist for Production Parsers',
          subtitle: 'Avoid the three bugs that freeze or crash parser combinator services.',
          visual: (
            <Callout kind="pitfall" title="Left Recursion, Nested try(), and Untrusted Input Depth">
              (1) Left-recursive rules like <code>expr = expr + num</code> loop forever in top-down combinators —
              rewrite using <code>many</code>/<code>fold_many</code> or precedence climbing. (2) Nesting{' '}
              <code>try()</code> causes <MathTextSafe /> exponential backtracking on malformed inputs. (3) Always
              enforce a max recursion depth so hostile <code>((((...))))</code> payloads cannot blow the stack.
            </Callout>
          ),
          notes: (
            <p>
              When parsing untrusted network bytes, pair zero-copy slices with explicit byte limits and recursion
              depth counters. That eliminates both DoS CPU spikes and stack-overflow crashes.
            </p>
          ),
        },
        {
          id: 's-9-1-2-check',
          title: 'Quick Check: Committed Failure in Megaparsec',
          subtitle: 'Why parsers do NOT backtrack by default after consuming input.',
          visual: (
            <CheckQuestion
              prompt="In Megaparsec/Parsec, why does failing AFTER consuming at least one character default to committing instead of silently backtracking?"
              options={[
                { id: 'a', label: 'It avoids exponential backtracking AND produces precise error messages near the actual typo', detail: 'Prevents both O(2^n) blowups and unhelpful errors at col 1.' },
                { id: 'b', label: 'Because Haskell cannot store the previous input index', detail: 'try() saves and restores the input position easily.' },
                { id: 'c', label: 'To disallow parsing more than one line', detail: 'Line count is unaffected.' },
                { id: 'd', label: 'Because String values are mutable', detail: 'Strings/Text are immutable.' },
              ]}
              correctId="a"
              explanation="Defaulting to LL(1) commit after consuming input keeps parsing fast (linear in practice) and points errors directly at the broken token instead of rewinding all the way back to the start of the rule."
            />
          ),
          notes: (
            <p>
              Always keep <code>try()</code> tightly scoped around the shortest ambiguous prefix you genuinely need to
              inspect.
            </p>
          ),
        },
      ],
    },
    {
      id: 'sec-9-1-3-elm-tea',
      number: '9.1.3',
      title: 'Pure Unidirectional State: The Elm Architecture (TEA)',
      depth: 'mechanism',
      summary:
        'Replace tangled two-way bindings and scattered callbacks with one pure loop: Model -> view -> Msg -> update -> (Model\', Cmd).',
      terms: ['Elm Architecture', 'TEA', 'Model', 'Msg', 'update', 'Cmd'],
      slides: [
        {
          id: 's-9-1-3-diagram',
          title: 'The Closed Pure Loop of Elm / TEA',
          subtitle: 'Side effects never mutate UI state directly; they return as data (Cmd) executed by the runtime.',
          visual: <ElmTeaLoopSvg />,
          notes: (
            <p>
              <strong>The Elm Architecture (TEA)</strong> directly inspired Redux, Zustand, Swift Composable
              Architecture, and Rust&apos;s Iced/Ratatui. Because <code>update(msg, model)</code> is a pure function
              returning <code>(newModel, cmd)</code>, you can replay any user bug report deterministically by feeding
              the recorded list of <code>Msg</code> values into <code>update</code>!
            </p>
          ),
        },
        {
          id: 's-9-1-3-trace',
          title: 'Worked Trace: Async Search Request Inside Pure TEA',
          subtitle: 'Zero callbacks mutating variables mid-flight — even HTTP calls return as Msg values.',
          visual: (
            <StateTrace
              title="TEA Pure Loop: User Clicks Search"
              columns={['Phase', 'Model', 'Cmd / Event']}
              steps={[
                { label: 'Idle', summary: 'User types query "fp" into search box.', status: 'normal', state: { model: '{ query: "fp", status: Idle }', cmd: 'None', next_msg: 'Msg.Submit' } },
                { label: 'update(Submit)', summary: 'Returns Loading model + pure HttpGet description (no fetch run yet!).', status: 'ok', state: { model: '{ query: "fp", status: Loading }', cmd: 'Cmd.HttpGet("/search?q=fp")', next_msg: 'Runtime executes fetch' } },
                { label: 'update(Loaded)', summary: 'Runtime wraps JSON response in Msg.Loaded and calls update purely.', status: 'ok', state: { model: '{ query: "fp", status: Ok(["Monads"]) }', cmd: 'None', next_msg: 'view() re-renders' } },
              ]}
            />
          ),
          notes: (
            <p>
              Notice how impossible states disappear when you model <code>status</code> as an algebraic sum type
              (<code>Idle | Loading | Ok(data) | Err(msg)</code>) instead of three loose booleans (
              <code>isLoading</code>, <code>hasError</code>, <code>data</code>).
            </p>
          ),
        },
        {
          id: 's-9-1-3-check',
          title: 'Quick Check: Side Effects in Elm/TEA',
          subtitle: 'Verify how pure update() triggers HTTP requests or timers.',
          visual: (
            <CheckQuestion
              prompt="In The Elm Architecture (TEA), how does a pure update(msg, model) function trigger an HTTP request without breaking purity?"
              options={[
                { id: 'a', label: 'It awaits fetch() directly inside update()', detail: 'That would make update impure and non-deterministic.' },
                { id: 'b', label: 'It mutates window.pendingRequests', detail: 'TEA forbids hidden global mutations.' },
                { id: 'c', label: 'It throws a special HTTP exception caught by the browser', detail: 'Control-flow exceptions are not TEA commands.' },
                { id: 'd', label: 'It returns a pure Cmd value describing the request alongside the new Model, and the runtime executes it', detail: 'Results come back later as a new Msg!' },
              ]}
              correctId="d"
              explanation="TEA treats side effects as pure data values (Cmd). update() stays 100% deterministic and testable — you can even unit-test that Submit emits the exact right Cmd without mocking the network!"
            />
          ),
          notes: (
            <p>
              That is the exact same &quot;program as data&quot; philosophy we learned in Chapter 8&apos;s{' '}
              <code>IO</code> monad — applied cleanly to interactive user interfaces.
            </p>
          ),
        },
      ],
    },
  ],
};

function MathTextSafe() {
  return <span>O(2^n)</span>;
}
