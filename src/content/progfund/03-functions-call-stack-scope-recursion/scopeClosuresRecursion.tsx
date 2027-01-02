import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
} from '@/primitives';

function ClosureHeapEscapeSvg() {
  return (
    <svg
      viewBox="0 0 780 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="How returning a closure keeps captured outer variables alive in a heap-allocated environment cell after the outer stack frame pops"
    >
      <defs>
        <marker id="clArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      <rect x="20" y="20" width="215" height="154" rx="9" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" strokeDasharray="5 3" />
      <text x="127" y="42" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-muted)">makeCounter() Stack Frame</text>
      <text x="127" y="64" textAnchor="middle" fontSize="9.6" fill="var(--text-faint)">(POPPED after return!)</text>
      <rect x="44" y="84" width="166" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="127" y="110" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">count moved to heap →</text>

      <rect x="292" y="20" width="210" height="154" rx="9" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.6" />
      <text x="397" y="42" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--purple)">Closure Object (Heap)</text>
      <rect x="312" y="60" width="170" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="397" y="84" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--purple)">code_ptr: inc_body</text>
      <rect x="312" y="112" width="170" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--purple-border)" />
      <text x="397" y="136" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--purple)">env_ptr: 0xH42</text>

      <line x1="482" y1="132" x2="544" y2="108" stroke="var(--purple)" strokeWidth="2" markerEnd="url(#clArrow)" />

      <rect x="550" y="54" width="210" height="100" rx="9" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="655" y="78" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">Environment Cell (0xH42)</text>
      <text x="655" y="106" textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">count = 0 → 1 → 2</text>
      <text x="655" y="132" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">Lives as long as closure lives</text>
    </svg>
  );
}

export const scopeClosuresRecursionTopic: Topic = {
  id: 'scope-closures-recursion',
  number: '3.2',
  title: 'Lexical Scope, Closures & Recursion vs. Iteration',
  summary:
    'Understand lexical scope resolution and shadowing, how closures capture environments safely on the heap, and when to prefer iteration or tail calls over recursion.',
  status: 'ready',
  sections: [
    {
      id: 'lexical-scope-shadowing',
      number: '3.2.1',
      title: 'Lexical Scoping, Shadowing & Name Resolution',
      depth: 'concept',
      summary: 'Where a variable is written in source code — not where a function is called — determines what it resolves to.',
      terms: ['lexical scope', 'shadowing', 'block scope', 'dynamic scope'],
      slides: [
        {
          id: 'pf-3-2-1-primer',
          title: 'Lexical (Static) Scope & Variable Shadowing',
          subtitle: 'Lookups walk outward through the nested blocks in the source text, stopping at the first match.',
          tag: 'Motivation & Primer',
          fragments: 1,
          takeaway: 'In lexical scoping, a function remembers where it was DEFINED, never where it was CALLED.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box">
                  <p className="panel-box-title">Lexical vs. Dynamic Scope</p>
                  <div className="kv-list">
                    <div className="kv-row"><span><strong>Lexical (Static)</strong></span><span>C, Rust, Go, JS, Python, Java — resolved from nesting</span></div>
                    <div className="kv-row"><span><strong>Dynamic (Rare)</strong></span><span>Old Lisp / Bash <code>local</code> — walks caller stack</span></div>
                    <div className="kv-row"><span><strong>Shadowing</strong></span><span>Inner binding hides outer name with the same spelling</span></div>
                  </div>
                </div>
                <div className="panel-box">
                  <p className="panel-box-title">Classic Shadowing Bug</p>
                  <div className="mono" style={{ fontSize: '0.78rem', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                    err := initDB()<br />
                    if needBackup &#123;<br />
                    &nbsp;&nbsp;db, err := openBackup() // shadows err!<br />
                    &#125;<br />
                    // outer err is STILL nil here!
                  </div>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="pitfall" title="Go’s Famous := Shadowing Trap">
                  In Go, writing <code>x, err := f()</code> inside an <code>if</code> block declares a brand-new inner <code>err</code> instead of updating the outer <code>err</code>! Enable <code>go vet -shadow</code> or staticcheck in CI to catch it automatically.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Lexical scoping makes programs dramatically easier to reason about: you can tell which variable a name refers to just by reading the enclosing braces on screen, without tracing every possible runtime caller! Just watch out for unintentional shadowing in inner blocks.
            </p>
          ),
        },
        {
          id: 'pf-3-2-1-check',
          title: 'Quick Check: Lexical Scope Lookup',
          subtitle: 'Trace the nested definition — not the call site.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              prompt="let x = 10; function show() { return x; } function run() { let x = 99; return show(); } — What does run() return?"
              options={[
                { id: 'a', label: '10 (lexical scope: show sees the outer x where it was defined)' },
                { id: 'b', label: '99 (dynamic scope: show sees run’s local x)' },
                { id: 'c', label: 'undefined' },
                { id: 'd', label: 'ReferenceError' },
              ]}
              correctId="a"
              explanation="Almost all modern languages use lexical scoping. Because show() was defined at the top level where x = 10, calling it from inside run() still reads 10 — never run’s local x = 99."
            />
          ),
          notes: (
            <p>
              That predictability is why lexical scoping replaced dynamic scoping almost everywhere in modern language design.
            </p>
          ),
        },
      ],
    },
    {
      id: 'first-class-closures',
      number: '3.2.2',
      title: 'First-Class Closures & Environment Capture',
      depth: 'mechanism',
      summary: 'A closure is simply a pair: (code pointer, captured environment). Captured locals survive even after the outer function returns.',
      terms: ['closure', 'free variable', 'escape analysis', 'late binding', 'FnMut'],
      slides: [
        {
          id: 'pf-3-2-2-escape',
          title: 'Closure = Code Pointer + Captured Environment',
          subtitle: 'When an inner function escapes, captured variables outlive the outer stack frame via heap promotion.',
          tag: 'Visual Diagram',
          takeaway: 'Closures capture variable BINDINGS (cells), not frozen snapshots — unless the language/code copies them explicitly.',
          visual: <ClosureHeapEscapeSvg />,
          notes: (
            <p>
              Follow the arrow from left to right. Normally, <code>count</code> would live on <code>makeCounter()</code>’s stack frame and disappear on return. Because the returned closure still references <code>count</code> (a <strong>free variable</strong>), the compiler’s escape analysis allocates a small environment cell <code>0xH42</code> on the heap. Every call to the closure increments that private, persistent cell — giving you encapsulated state without even defining a class!
            </p>
          ),
        },
        {
          id: 'pf-3-2-2-code',
          title: 'The Late-Binding Loop Closure Trap & Fix (Python)',
          subtitle: 'Why building lambdas in a loop surprises almost every developer at least once.',
          tag: 'Code Walkthrough',
          visual: (
            <CodeWalkthrough
              title="Late-Binding Closure Bug vs. Default-Arg Snapshot (Python)"
              filename="closures.py"
              language="python"
              code={`# BUG: All 3 lambdas capture the SAME variable 'i' (value 2 after loop!).
bad_fns = [lambda: i for i in range(3)]
print([f() for f in bad_fns])   # Prints: [2, 2, 2]

# FIX: Bind current value immediately as a default argument.
good_fns = [lambda i=i: i for i in range(3)]
print([f() for f in good_fns])  # Prints: [0, 1, 2]`}
              steps={[
                {
                  title: 'Shared loop cell',
                  lines: [2, 3],
                  explanation: 'Python resolves i when the lambda is CALLED, not created. After range(3) finishes, i equals 2, so every lambda returns 2.',
                  tag: 'Trap',
                },
                {
                  title: 'Early value binding',
                  lines: [6, 7],
                  explanation: 'Default argument expressions are evaluated at function definition time — freezing 0, 1, and 2 into separate closure frames.',
                  tag: 'Fix',
                },
              ]}
            />
          ),
          notes: (
            <p>
              This exact trap also happens in JavaScript with <code>var</code> (fixed in ES6 by <code>let</code> creating a fresh binding per loop iteration) and in Go before Go 1.22 (Go 1.22 permanently fixed <code>for</code>-loop variable scoping to create a fresh variable per iteration!).
            </p>
          ),
        },
      ],
    },
    {
      id: 'recursion-vs-iteration',
      number: '3.2.3',
      title: 'Recursion vs. Iteration & Tail-Call Optimization',
      depth: 'internals',
      summary: 'Compare call-tree explosion, space costs, explicit heap stacks, and tail-call frame reuse.',
      terms: ['recursion', 'iteration', 'tail call', 'TCO', 'memoization', 'explicit stack'],
      slides: [
        {
          id: 'pf-3-2-3-worked',
          title: 'Worked Cost Analysis: Naive vs. Memoized vs. Iterative Fibonacci',
          subtitle: 'Same mathematical recurrence, wildly different time and stack-space complexity.',
          tag: 'Worked Example',
          visual: (
            <Derivation
              title="Comparing Fibonacci(n) Implementations"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Naive recursion: fib(n-1) + fib(n-2)',
                  tex: 'T(n) = T(n-1) + T(n-2) + O(1) \\implies O(\\varphi^n) \\approx O(1.618^n),\\; S = O(n)',
                  note: 'Recomputes subproblems millions of times: fib(40) makes ~331 million calls!',
                },
                {
                  label: '2. Memoized recursion (top-down cache)',
                  tex: 'T(n) = O(n),\\quad S = O(n) \\text{ (cache + call stack)}',
                  note: 'Still hits stack overflow around n ≈ 1,000 in Python or large n in C/Java!',
                },
                {
                  label: '3. Iterative loop (bottom-up)',
                  tex: 'T(n) = O(n),\\quad S = O(1) \\text{ (just two registers: a, b)}',
                  note: 'Zero stack frames, zero recursion limit, maximum cache locality.',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Use recursion naturally when your data is a bounded tree/graph (depth <code>O(log n)</code> like balanced trees or quicksort) where the implicit stack mirrors the problem structure. Convert to an <strong>explicit heap stack</strong> or simple loop whenever depth can grow linearly with untrusted user input!
            </p>
          ),
        },
        {
          id: 'pf-3-2-3-check',
          title: 'Quick Check: Tail-Call Optimization (TCO)',
          subtitle: 'Identify which recursive call is actually in tail position.',
          tag: 'Retrieval Check',
          visual: (
            <CheckQuestion
              prompt="Why can a compiler reuse the current stack frame for fact_acc(n-1, n*acc), whereas it CANNOT for n * fact(n-1)?"
              options={[
                { id: 'a', label: 'Because multiplication is slower than recursion' },
                { id: 'b', label: 'Because fact_acc performs no work after the recursive call returns (tail position), whereas n * fact(n-1) must keep n alive to multiply afterward' },
                { id: 'c', label: 'Because two-argument functions bypass the call stack' },
                { id: 'd', label: 'Because compilers only optimize void functions' },
              ]}
              correctId="b"
              explanation="In tail position, the caller simply returns whatever the callee returns, so no caller locals or return address need preserving — the call lowers to a simple jump (JMP) using O(1) stack space."
            />
          ),
          notes: (
            <p>
              Important practical note: Scheme, Erlang, and Elixir <em>guarantee</em> TCO; Python, Java, and Go intentionally do <strong>not</strong> guarantee TCO (to preserve clean stack traces!). Don’t rely on TCO unless your language specification mandates it.
            </p>
          ),
        },
      ],
    },
    {
      id: 'stack-sota-triage',
      number: '3.2.4',
      title: 'Modern Async Frames (2024–2026) & Staff Triage',
      depth: 'sota',
      summary: 'How async/await compiles functions into heap state machines and how Go 1.22 fixed loop closures.',
      terms: ['async state machine', 'WASM tail calls', 'Go 1.22', 'triage'],
      slides: [
        {
          id: 'pf-3-2-4-sota',
          title: '2024–2026 Runtime Innovations & Triage Checklist',
          subtitle: 'Modern languages preserve stack ergonomics without blowing thread stacks.',
          tag: 'SOTA & Triage',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box">
                <p className="panel-box-title">Modern Runtime Advances</p>
                <div className="kv-list">
                  <div className="kv-row"><span><strong>Go 1.22+ loops</strong></span><span>Fresh loop variable per iteration kills closure capture bugs</span></div>
                  <div className="kv-row"><span><strong>Rust / C# async</strong></span><span>Stackless state machines store only live locals across <code>await</code></span></div>
                  <div className="kv-row"><span><strong>WASM Tail Calls</strong></span><span>Standardized <code>return_call</code> supports deep functional languages</span></div>
                  <div className="kv-row"><span><strong>Rust Fn / FnMut / FnOnce</strong></span><span>Type-system tracks borrow vs. move inside closures</span></div>
                </div>
              </div>
              <div className="panel-box">
                <p className="panel-box-title">Staff Production Triage</p>
                <div className="kv-list">
                  <div className="kv-row"><span><strong>SIGSEGV / StackOverflow</strong></span><span>Check unbounded recursion &amp; oversized local arrays</span></div>
                  <div className="kv-row"><span><strong>Memory leak via callback</strong></span><span>Closure accidentally captured huge outer object</span></div>
                  <div className="kv-row"><span><strong>Callbacks all see last N</strong></span><span>Shared loop binding captured by closure</span></div>
                  <div className="kv-row"><span><strong>Caller sees surprise mutation</strong></span><span>Pass-by-sharing mutated aliased object</span></div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              Watch that memory-leak row: in JavaScript and Python, a tiny event handler closure that references a single field from a huge outer scope can keep unexpected references alive across GC cycles. Next, Chapter 4 brings together collections, memory layout, shallow/deep copying, iterator invalidation, and mutable hash-key corruption!
            </p>
          ),
        },
      ],
    },
  ],
};
