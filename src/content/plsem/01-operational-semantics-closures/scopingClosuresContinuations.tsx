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
import { ClosureEnvFrameLab } from './labs/ClosureEnvFrameLab';

function LexicalVsDynamicSvg() {
  return (
    <svg
      viewBox="0 0 820 236"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Lexical scoping resolving x via definition-site parent link versus Dynamic scoping resolving x via caller stack link"
    >
      <defs>
        <marker id="sc-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="sc-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      {/* Top Shared Code Banner */}
      <rect x="14" y="8" width="792" height="44" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="28" y="27" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        let x = 10 in (let f = (λy. x + y) in (let x = 99 in f 1))
      </text>
      <text x="28" y="43" fontSize="9.8" fill="var(--text-muted)">
        f is DEFINED where x = 10, then CALLED where x = 99 shadows x. Which binding does x resolve to?
      </text>

      {/* Left: Lexical (Static) Scoping */}
      <rect x="14" y="64" width="386" height="162" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="30" y="86" fontSize="12" fontWeight="700" fill="var(--ok)">
        A. Lexical (Static) Scoping → Returns 11
      </text>
      <text x="30" y="102" fontSize="9.8" fill="var(--text-muted)">
        Follows DEFINITION-SITE environment link (env_def)
      </text>

      <rect x="30" y="114" width="150" height="42" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="105" y="132" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Env₀: [ x ↦ 10 ]
      </text>
      <text x="105" y="148" textAnchor="middle" fontSize="9.2" fill="var(--ok)">
        f’s birth environment
      </text>

      <rect x="228" y="114" width="156" height="42" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="306" y="132" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Call f(1): [ y ↦ 1 ]
      </text>
      <text x="306" y="148" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        parent = Env₀ (ignores 99)
      </text>

      <line x1="228" y1="135" x2="180" y2="135" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#sc-arr-ok)" />

      <rect x="30" y="170" width="354" height="42" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="207" y="188" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        x + y = 10 + 1 = 11
      </text>
      <text x="207" y="203" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        α-equivalence holds: renaming inner x to z never changes f!
      </text>

      {/* Right: Dynamic Scoping */}
      <rect x="420" y="64" width="386" height="162" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="436" y="86" fontSize="12" fontWeight="700" fill="var(--warn)">
        B. Dynamic Scoping → Returns 100
      </text>
      <text x="436" y="102" fontSize="9.8" fill="var(--text-muted)">
        Walks runtime CALL STACK (Last-In, First-Out, LIFO)
      </text>

      <rect x="436" y="114" width="150" height="42" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="511" y="132" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Caller: [ x ↦ 99 ]
      </text>
      <text x="511" y="148" textAnchor="middle" fontSize="9.2" fill="var(--warn)">
        most recent frame on stack
      </text>

      <rect x="634" y="114" width="156" height="42" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="712" y="132" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Call f(1): [ y ↦ 1 ]
      </text>
      <text x="712" y="148" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        parent = Caller frame
      </text>

      <line x1="634" y1="135" x2="586" y2="135" stroke="var(--warn)" strokeWidth="2" markerEnd="url(#sc-arr-warn)" />

      <rect x="436" y="170" width="354" height="42" rx="6" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="613" y="188" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        x + y = 99 + 1 = 100
      </text>
      <text x="613" y="203" textAnchor="middle" fontSize="9.4" fill="var(--text-secondary)">
        Breaks modularity: caller’s local variable names hijack f’s behavior!
      </text>
    </svg>
  );
}

function ClosureLayoutsSvg() {
  const layouts = [
    {
      title: '1. Linked Environment Frames',
      header: '{ code_ptr, env_ptr } → Frame₀ → Frame₁',
      lookup: 'Lookup: O(depth) pointer chase',
      gc: 'Space Risk: Dead siblings in Frame₀ stay pinned (space leak)',
      usedBy: 'Naive Scheme/JavaScript interpreters, unoptimized Lisp',
      tone: 'warn' as const,
    },
    {
      title: '2. Flat (Display) Closures',
      header: '{ code_ptr, fv₀, fv₁, ... }  (inline struct)',
      lookup: 'Lookup: O(1) offset load [rdi + 8]',
      gc: 'Space-Safe: Copies ONLY free variables FV(λ); dead locals freed',
      usedBy: 'Rust FnOnce/move, OCaml/Haskell, Go read-only captures',
      tone: 'ok' as const,
    },
    {
      title: '3. Shared Mutable Boxes / Upvalues',
      header: '{ code_ptr, &Cell₀ }  (shared indirection)',
      lookup: 'Lookup: 1 pointer deref (or stack R[i] while open)',
      gc: 'Semantics: Two closures mutating x share the SAME heap Cell/UpVal',
      usedBy: 'Lua 5.0+ UpVal, Python Cell, Go escaped var, JavaScript heap slot',
      tone: 'accent' as const,
    },
  ];

  return (
    <svg
      viewBox="0 0 840 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="Three closure memory representations: Linked Environment Frames, Flat Closures, and Shared Mutable Upvalue Boxes"
    >
      <rect x="12" y="8" width="816" height="216" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="28" y="30" fontSize="12" fontWeight="700" fill="var(--text)">
        Closure = Code Pointer + Environment Record (Three Production Layouts)
      </text>

      {layouts.map((item, idx) => {
        const y = 42 + idx * 58;
        const fill =
          item.tone === 'ok' ? 'var(--ok-soft)' : item.tone === 'warn' ? 'var(--warn-soft)' : 'var(--accent-soft)';
        const stroke = item.tone === 'ok' ? 'var(--ok)' : item.tone === 'warn' ? 'var(--warn)' : 'var(--accent)';
        return (
          <g key={item.title} transform={`translate(24, ${y})`}>
            <rect x="0" y="0" width="792" height="50" rx="7" fill={fill} stroke={stroke} strokeWidth="1.5" />
            <text x="14" y="20" fontSize="11" fontWeight="700" fill={stroke}>
              {item.title}
            </text>
            <text x="14" y="38" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {item.usedBy}
            </text>
            <text x="282" y="19" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {item.header}
            </text>
            <text x="282" y="38" fontSize="9.7" fill="var(--text-secondary)">
              {item.lookup}  ·  {item.gc}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function TailCallStackSvg() {
  return (
    <svg
      viewBox="0 0 820 222"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of non-tail recursion growing O(N) stack frames versus Proper Tail Calls reusing a single O(1) frame"
    >
      {/* Left: Non-Tail Call */}
      <rect x="14" y="10" width="386" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="30" y="32" fontSize="12" fontWeight="700" fill="var(--danger)">
        A. Non-Tail Recursion: O(N) Stack Frames
      </text>
      <text x="30" y="48" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        fact(n) = n * fact(n - 1)   // caller still owes (* n)
      </text>

      <rect x="34" y="60" width="346" height="30" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.2" />
      <text x="207" y="79" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Frame 0: n=3  | pending: 3 * [return_val]
      </text>
      <rect x="34" y="96" width="346" height="30" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.2" />
      <text x="207" y="115" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Frame 1: n=2  | pending: 2 * [return_val]
      </text>
      <rect x="34" y="132" width="346" height="30" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.2" />
      <text x="207" y="151" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Frame 2: n=1  | pending: 1 * [return_val]
      </text>

      <text x="207" y="186" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--danger)">
        N = 1,000,000 → Stack Overflow (8 MB thread stack exhausted)
      </text>

      {/* Right: Proper Tail Call */}
      <rect x="420" y="10" width="386" height="202" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="436" y="32" fontSize="12" fontWeight="700" fill="var(--ok)">
        B. Proper Tail Call (PTC): O(1) Frame Reuse
      </text>
      <text x="436" y="48" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        factT(n, acc) = factT(n - 1, n * acc)  // zero pending work
      </text>

      <rect x="440" y="66" width="346" height="58" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="613" y="88" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Single Active Frame (Slot 0 Overwritten In-Place)
      </text>
      <text x="613" y="108" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--ok)">
        (3, 1) → jmp (2, 3) → jmp (1, 6) → ret 6
      </text>

      <rect x="440" y="138" width="346" height="58" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="613" y="159" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text)">
        Steele (1977): &quot;Procedure Call = GOTO Passing Arguments&quot;
      </text>
      <text x="613" y="177" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
        No return address pushed: callee returns directly to original caller κ₀
      </text>
    </svg>
  );
}

export const scopingClosuresContinuationsTopic: Topic = {
  id: 'scoping-closures-and-continuations',
  number: '1.2',
  title: 'Scoping, Closures, Upvalues & Tail Continuations',
  summary:
    'Contrast Lexical vs. Dynamic scoping, solve the upward Funarg problem with Flat/Linked Closures and Lua/Go/Rust upvalues, trace the CEK machine, and unify Proper Tail Calls (PTC) with Continuation-Passing Style (CPS).',
  status: 'ready',
  sections: [
    {
      id: 'lexical-vs-dynamic-scoping-funarg',
      number: '1.2.1',
      title: 'Lexical vs. Dynamic Scoping & The Funarg Problem',
      depth: 'concept',
      summary:
        'See why Lexical Scoping resolves free variables via birth-site environments while Dynamic Scoping walks the call stack, and understand why returning a closure breaks pure Last-In, First-Out (LIFO) stacks.',
      prerequisites: ['Section 1.1.2 (λ-Calculus & Free Variables)'],
      terms: [
        'Lexical (Static) Scoping',
        'Dynamic Scoping',
        'Closure',
        'Funarg Problem (Upward & Downward)',
      ],
      slides: [
        {
          id: 'lexical-vs-dynamic-scoping',
          title: 'Lexical (Static) vs. Dynamic Scoping: Two Ways to Look Up Free Variables',
          subtitle: 'Birth-site environment chain versus runtime call stack (Last-In, First-Out, LIFO)',
          tag: 'Concept · Scoping Rules',
          fragments: 2,
          takeaway:
            'Lexical scoping binds free variables to the scope where a function was defined (preserving α-renaming and modularity), whereas dynamic scoping binds them to the caller’s runtime stack.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <LexicalVsDynamicSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Why Lexical Won General-Purpose Languages</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Under dynamic scoping, renaming a local variable in a caller silently breaks helper functions you
                      call! Lexical scoping guarantees you can read, refactor, and type-check a function using only its
                      surrounding source code.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. Where Dynamic Scoping Survives Today
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Explicit opt-in dynamic binding powers Emacs Lisp <code>let</code> variables, Bash{' '}
                      <code>local</code> variables, exception handlers (<code>try/catch</code> unwinding the call stack),
                      and React Context / Go <code>context.Context</code>!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Historically, John McCarthy’s original Lisp 1.0 (1960) accidentally implemented{' '}
                <strong>dynamic scoping</strong> in its interpreter because passing a dynamic association list (a-list)
                downward was trivial—while lexical scoping required building explicit <strong>closures</strong> (the
                famous <em>FUNARG</em> device).
              </p>
              <p>
                Scheme (Sussman &amp; Steele, 1975) proved that lexical scoping + first-class closures could be compiled
                efficiently, establishing lexical scope as the universal default in Rust, Go, JavaScript, Python, Haskell,
                and OCaml.
              </p>
            </>
          ),
          terms: ['Lexical (Static) Scoping', 'Dynamic Scoping'],
          references: [
            {
              label: 'Recursive Functions of Symbolic Expressions and Their Computation by Machine, Part I',
              authors: 'McCarthy, J.',
              venue: 'Communications of the ACM, 3(4), pp. 184–195',
              year: 1960,
            },
            {
              label: 'Structure and Interpretation of Computer Programs (SICP)',
              authors: 'Abelson, H. & Sussman, G. J.',
              venue: 'MIT Press, 2nd ed., Chapter 3 (The Environment Model of Evaluation)',
              year: 1996,
            },
          ],
        },
        {
          id: 'funarg-and-closures-intro',
          title: 'The Funarg Problem & Why Stack-Only Frames Fail',
          subtitle: 'Downward funargs fit on the call stack; upward funargs outlive their creator’s stack frame',
          tag: 'Concept · Upward Funarg',
          fragments: 0,
          takeaway:
            'A Closure = (Code Pointer, Captured Environment): returning a function upward forces captured bindings to outlive the creator’s Last-In, First-Out (LIFO) stack frame—and watch out for late binding of loop cells!',
          visual: (
            <CodeWalkthrough
              title="Upward Funarg & Python’s Classic Late-Binding Closure Pitfall"
              filename="funarg_closures.py"
              language="python"
              code={`def make_adder(n):
    # Downward vs Upward: n must survive AFTER make_adder returns!
    return lambda x: x + n

add5 = make_adder(5)      # make_adder frame pops, yet add5(10) == 15

# Classic Late-Binding Loop Bug (mutated shared cell 'i'):
funcs_bug = [lambda x: x + i for i in range(3)]
# All 3 closures capture the SAME cell 'i' (final value = 2)!
print([f(10) for f in funcs_bug])   # Prints [12, 12, 12] !

# Fix: bind a fresh parameter 'k=i' per iteration (or new block scope):
funcs_ok = [lambda x, k=i: x + k for i in range(3)]
print([f(10) for f in funcs_ok])    # Prints [10, 11, 12]`}
              steps={[
                {
                  title: '1. Upward Funarg: Escaping the Stack',
                  lines: [1, 2, 3, 5],
                  tag: 'Upward Funarg',
                  explanation:
                    'When make_adder(5) returns lambda x: x + n, its stack frame is popped. If n lived only on the stack, add5(10) would read garbage! Python boxes n into a heap Cell object referenced by add5.__closure__.',
                },
                {
                  title: '2. Downward Funarg (Stack-Safe Contrast)',
                  lines: [2],
                  tag: 'Downward Funarg',
                  explanation:
                    'By contrast, passing a callback downward (e.g., list.sort(key=lambda r: r.age)) never outlives the caller’s frame, so C/Rust compilers can keep its captured environment on the stack with zero heap allocation.',
                },
                {
                  title: '3. Late-Binding Loop Variable Trap',
                  lines: [8, 9, 10],
                  tag: 'Shared Cell Pitfall',
                  explanation:
                    'In Python (and pre-Go 1.22 `for` loops, or JavaScript `var`), loop variable `i` is ONE binding mutated in-place across iterations. All 3 closures capture the same Cell(i), so when called later they all read i = 2!',
                },
                {
                  title: '4. Per-Iteration Value Capture Fix',
                  lines: [13, 14],
                  tag: 'Value Capture',
                  explanation:
                    'Default parameter k=i evaluates at lambda creation time, creating 3 distinct value bindings (0, 1, 2). Go 1.22+ fixed this at the language semantics level by giving each `for` iteration its own fresh variable.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Peter Landin (1964) coined the term <strong>closure</strong> in his SECD machine paper: a pair{' '}
                <MathFormula tex="\langle \lambda x.\, e,\; \rho \rangle" /> "closing" an open lambda expression over the
                environment <MathFormula tex="\rho" /> containing values for all its free variables{' '}
                <MathFormula tex="FV(\lambda x.\, e)" />.
              </p>
              <Callout kind="production" title="Go 1.22 Loopvar Semantics Change (2024)">
                Before Go 1.22, <code>for _, v := range items &#123; go func() &#123; use(v) &#125;() &#125;</code> was
                one of the most common production bugs in Go (and caused real security vulnerabilities). Starting in Go
                1.22, <code>for</code> loops semantically allocate a fresh variable per iteration when captured!
              </Callout>
            </>
          ),
          terms: ['Closure', 'Funarg Problem (Upward & Downward)'],
          references: [
            {
              label: 'The Mechanical Evaluation of Expressions',
              authors: 'Landin, P. J.',
              venue: 'The Computer Journal, 6(4), pp. 308–320',
              year: 1964,
            },
            {
              label: 'The Function of FUNCTION in LISP, or Why the FUNARG Problem Should Be Called the Environment Problem',
              authors: 'Moses, J.',
              venue: 'ACM SIGSAM Bulletin, No. 15, pp. 13–27',
              year: 1970,
            },
          ],
        },
        {
          id: 'check-scoping-funarg',
          title: 'Diagnostic Check: Lexical Scoping & Closure Variable Capture',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.2.1',
          takeaway:
            'Lexical scoping binds names at definition time, while capturing a single mutable loop variable by reference causes all closures in the loop to observe the variable’s final value.',
          visual: (
            <CheckQuestion
              scenario="In a lexically scoped language: x = 10; def mk(): return (lambda y: x + y); x = 20; f = mk(); x = 30. Meanwhile a loop builds 3 closures referencing mutable loop counter i (0 → 1 → 2 → loop exits at 3)."
              prompt="Wait: if `x` is a single module-level mutable binding and `i` is a single mutable loop variable, what do `f(1)` and the 3 loop closures return?"
              options={[
                {
                  id: 'a',
                  label: 'f(1) returns 31, and every loop closure sees i = 3',
                  detail: 'Lexical scope fixes WHICH binding cell is referenced (module x, loop i), not an early snapshot if mutated.',
                },
                {
                  id: 'b',
                  label: 'f(1) returns 21, and the loop closures return 0, 1, 2',
                  detail: 'Lexical closures always freeze a deep copy of every variable at creation time.',
                },
                {
                  id: 'c',
                  label: 'f(1) returns 11, because x was 10 when mk was parsed',
                  detail: 'Static scoping binds variables to the initial value at parse time.',
                },
                {
                  id: 'd',
                  label: 'f(1) throws NameError because mk’s frame already popped',
                  detail: 'Closures cannot access outer variables once mk() returns.',
                },
              ]}
              correctId="a"
              explanation="Lexical scoping determines WHICH variable binding (storage cell) a name refers to at definition time—not freezing an immutable snapshot when the variable itself is mutated in place! Because `x` is a single mutable module variable updated to 30 before `f(1)` runs, `f(1)` reads 30 + 1 = 31. Likewise, all 3 closures share the single mutable loop variable `i`, which ends at 3."
            />
          ),
          notes: (
            <>
              <p>
                Notice how clearly this distinguishes <strong>lexical binding resolution</strong> (which storage slot{' '}
                <code>x</code> refers to) from <strong>capture-by-value vs. capture-by-reference</strong> (whether the
                closure copies the current value or points to the shared slot).
              </p>
            </>
          ),
        },
      ],
    },
    {
      id: 'closure-layouts-upvalues-cek',
      number: '1.2.2',
      title: 'Closure Memory Layouts: Linked Frames, Flat Closures, Upvalues & CEK',
      depth: 'internals',
      summary:
        'Analyze how production compilers represent closures in RAM: Linked Environment Frames vs. Safe-for-Space Flat Closures, Lua 5.0+ open-to-closed upvalues, Go escape analysis, Rust Fn traits, and the CEK machine.',
      prerequisites: ['Section 1.2.1 (Lexical Scoping & Upward Funarg)'],
      terms: [
        'Linked Environment Frame',
        'Flat Closure',
        'Upvalue (Open / Closed)',
        'Escape Analysis',
        'CEK Machine',
      ],
      slides: [
        {
          id: 'flat-vs-linked-closures',
          title: 'Closure Memory Layouts: Linked Frames vs. Flat Closures vs. Upvalue Boxes',
          subtitle: 'How Garbage Collection (GC) reachability and O(1) field offsets shape compiler design',
          tag: 'Internals · Closure Representation',
          fragments: 3,
          takeaway:
            'Linked frames suffer O(depth) lookup and GC space leaks on dead outer locals; Flat Closures copy only FV(λ) for O(1) access and space safety, while shared mutable captures use boxed cells/upvalues.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ClosureLayoutsSvg />
              <div className="lab-grid-3">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      1. Linked Frame Space Leak
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      If an outer function loads a 100 MB buffer and returns a tiny closure reading only a 4-byte{' '}
                      <code>id</code>, a naive linked frame pointer keeps the 100 MB buffer alive for Garbage Collection
                      (GC) until the closure dies!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Flat Closures (Shao &amp; Appel 1994)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Compiling a closure as an anonymous struct holding <code>code_ptr</code> plus{' '}
                      <strong>only</strong> its free variables <MathFormula tex="FV(\lambda)" /> guarantees{' '}
                      <code>O(1)</code> field loads and makes dead locals immediately collectible.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={3} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">3. Hybrid Safe-for-Space</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      When many closures share 100 read-only variables, copying all 100 into every closure bloats RAM.
                      Production compilers (V8, OCaml, SML/NJ) share immutable sub-frames or box only mutated captures!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the trade-off explored by Zhong Shao and Andrew Appel (1994) in{' '}
                <em>Space-Efficient Closure Representations</em>:
              </p>
              <ul>
                <li>
                  Pure <strong>linked environments</strong> are cheap to construct (just store one pointer to the parent
                  frame), but violate <em>Safe-for-Space</em> invariants because dead bindings in parent frames stay
                  reachable—infamously causing real-world memory leaks in JavaScript VMs (e.g., V8 Context objects shared
                  by sibling closures!).
                </li>
                <li>
                  Pure <strong>flat closures</strong> copy each free variable into the closure record. Immutable
                  primitives/pointers can be copied directly by value; <em>mutated</em> variables shared across multiple
                  closures must be boxed into a 1-word heap cell so mutations remain visible to all sharers.
                </li>
              </ul>
            </>
          ),
          terms: ['Linked Environment Frame', 'Flat Closure'],
          references: [
            {
              label: 'Space-Efficient Closure Representations',
              authors: 'Shao, Z. & Appel, A. W.',
              venue: 'ACM LFP (LISP and Functional Programming), pp. 150–161',
              year: 1994,
            },
            {
              label: 'Compiling with Continuations',
              authors: 'Appel, A. W.',
              venue: 'Cambridge University Press',
              year: 1992,
            },
          ],
        },
        {
          id: 'lua-upvalues-go-rust-escape',
          title: 'Production Internals: Rust Fn Traits, Go Escape Analysis & Lua Upvalues',
          subtitle: 'Zero-allocation stack borrows versus heap-migrated environments across modern systems languages',
          tag: 'Internals · Rust / Go / Lua',
          fragments: 0,
          takeaway:
            'Rust compiles every closure to a unique anonymous struct implementing Fn/FnMut/FnOnce (zero heap by default), Go promotes captured locals via Escape Analysis, and Lua migrates Open Upvalues to Closed Upvalues on scope exit.',
          visual: (
            <CodeWalkthrough
              title="Rust Closures: Compiler-Synthesized Anonymous Structs (Fn / FnMut / FnOnce)"
              filename="rust_closures.rs"
              language="rust"
              code={`fn make_counter(start: i32) -> impl FnMut() -> i32 {
    let mut count = start;
    // 'move' transfers ownership of 'count' INTO the flat closure struct:
    move || {
        count += 1;
        count
    }
}

fn demo() {
    let factor = 10;
    let scale = |x: i32| x * factor; // Fn: captures &factor (zero heap!)
    println!("{}", scale(4));        // 40 — stack-allocated flat struct

    let mut c = make_counter(0);     // Flat struct { count: i32 } returned by value
    println!("{} {}", c(), c());     // 1 2 — mutates self.count via &mut self
}`}
              steps={[
                {
                  title: '1. Every Closure Has a Unique Anonymous Struct Type',
                  lines: [12, 13],
                  tag: 'Zero-Cost Flat Closure',
                  explanation:
                    'For `scale`, rustc synthesizes `struct __ScaleClosure<\'a> { factor: &\'a i32 }`. Because `scale` never escapes `demo`, it stays on the stack (often fully inlined!) with zero heap allocation and no dynamic dispatch.',
                },
                {
                  title: '2. Fn vs. FnMut vs. FnOnce Trait Hierarchy',
                  lines: [1, 4, 5, 6],
                  tag: 'Borrowing Modes',
                  explanation:
                    'The three traits map directly to `self` receiver modes: `Fn(&self)` (shared read-only capture), `FnMut(&mut self)` (mutates captured fields), and `FnOnce(self)` (consumes captured fields). Note: `Fn : FnMut : FnOnce`.',
                },
                {
                  title: '3. Why `move` Enables Stack-Free Return Without GC',
                  lines: [1, 2, 4, 15],
                  tag: 'Ownership Escape',
                  explanation:
                    'Without `move`, `|| { count += 1; count }` would try to borrow `&mut count` from `make_counter`’s dying stack frame—rejected at compile time! `move` embeds `count: i32` directly inside the returned flat closure struct.',
                },
                {
                  title: '4. Contrast: Go Escape Analysis & Lua 5.0+ Upvalues',
                  lines: [2, 16],
                  tag: 'Go & Lua Runtime',
                  explanation:
                    'In Go, `go build -gcflags=-m` reports `moved to heap: count` whenever a closure capturing `count` escapes its function. In Lua 5.0+, `UpVal.v` initially points directly to Virtual Machine (VM) stack slot `R[i]` (open) and only copies to `UpVal.u.value` (closed) via `luaF_close()` when the stack frame exits!',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Compare how three production runtimes solve the exact same upward-funarg problem without sacrificing fast
                non-escaping closures:
              </p>
              <ul>
                <li>
                  <strong>Rust:</strong> Statically monomorphizes each closure into a flat value struct; heap allocation
                  only happens if you explicitly erase the type into <code>Box&lt;dyn Fn()&gt;</code> or share mutable
                  state via <code>Rc&lt;RefCell&lt;T&gt;&gt;</code> / <code>Arc&lt;Mutex&lt;T&gt;&gt;</code>.
                </li>
                <li>
                  <strong>Go:</strong> Compiler Escape Analysis keeps non-escaping captures on the stack and promotes
                  captured locals (especially mutated ones) to heap allocations when a closure pointer can outlive the
                  frame.
                </li>
                <li>
                  <strong>Lua 5.0+ (Ierusalimschy et al., 2005):</strong> Maintains a per-thread linked list of{' '}
                  <strong>open upvalues</strong> pointing directly into live Lua VM stack registers. When two inner
                  closures share a local variable, they share the <em>same</em> <code>UpVal</code> struct! Upon leaving
                  the lexical block or returning, <code>luaF_close()</code> copies the register’s value inside the{' '}
                  <code>UpVal</code> struct itself (<em>closing</em> it).
                </li>
              </ul>
            </>
          ),
          terms: ['Upvalue (Open / Closed)', 'Escape Analysis'],
          references: [
            {
              label: 'The Implementation of Lua 5.0',
              authors: 'Ierusalimschy, R., de Figueiredo, L. H., & Celes, W.',
              venue: 'Journal of Universal Computer Science (J.UCS), 11(7), pp. 1159–1176',
              year: 2005,
            },
          ],
        },
        {
          id: 'cek-machine-closures',
          title: 'The CEK Abstract Machine: Formalizing Closures + Continuations',
          subtitle: 'Control–Environment–Kontinuation (CEK) transitions eliminate substitution overhead completely',
          tag: 'Internals · Abstract Machine',
          fragments: 0,
          takeaway:
            'The CEK machine replaces expensive AST substitution with an explicit environment ρ, closure values ⟨λx. e, ρ⟩, and an explicit continuation stack κ representing "what to do next".',
          visual: (
            <StateTrace
              title="CEK Machine Execution of ((λx. x + y) 5) under ρ₀ = [ y ↦ 10 ]"
              columns={['CEK Register', 'Current Machine State', 'Transition Role']}
              steps={[
                {
                  label: 'Eval App',
                  summary: 'Inspect application (e₁ e₂). Push argument frame arg(5, ρ₀, κ) onto Kontinuation κ and descend into e₁.',
                  state: {
                    'C (Control)': '(λx. x + y) 5',
                    'E (Environment ρ)': '[ y ↦ 10 ]',
                    'K (Kontinuation κ)': 'mt  (empty halt)',
                  },
                },
                {
                  label: 'Eval Fn',
                  summary: 'Control is a lambda value! Package it with current ρ₀ into closure ⟨λx. x + y, [y↦10]⟩ and switch to evaluating arg 5.',
                  state: {
                    'C (Control)': '5',
                    'E (Environment ρ)': '[ y ↦ 10 ]',
                    'K (Kontinuation κ)': 'fn(⟨λx. x + y, [y↦10]⟩, mt)',
                  },
                },
                {
                  label: 'Bind & Apply',
                  summary: 'Argument 5 is a value! Pop fn(⟨λx. x + y, ρ_cl⟩, mt), extend ρ_cl with x ↦ 5, and enter body.',
                  state: {
                    'C (Control)': 'x + y',
                    'E (Environment ρ)': '[ x ↦ 5, y ↦ 10 ]',
                    'K (Kontinuation κ)': 'mt',
                  },
                },
                {
                  label: 'Eval Body',
                  summary: 'Evaluate x + y in extended lexical environment [x ↦ 5, y ↦ 10]: x resolves to 5, y resolves to 10.',
                  state: {
                    'C (Control)': '5 + 10',
                    'E (Environment ρ)': '[ x ↦ 5, y ↦ 10 ]',
                    'K (Kontinuation κ)': 'mt',
                  },
                },
                {
                  label: 'Halt Value',
                  summary: 'Arithmetic completes with 15 and Kontinuation κ is mt (empty): machine halts cleanly with value 15.',
                  status: 'ok',
                  state: {
                    'C (Control)': '15  (final value)',
                    'E (Environment ρ)': 'done',
                    'K (Kontinuation κ)': 'mt',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Why did Felleisen &amp; Friedman (1986) design the <strong>CEK machine</strong> (building on Landin’s
                1964 SECD machine)? Because β-reduction via AST substitution{' '}
                <MathFormula tex="e[x := v]" /> has to walk the whole expression tree on every function call, whereas the
                CEK machine runs in <code>O(1)</code> per transition using:
              </p>
              <ul>
                <li>
                  <strong>C (Control):</strong> Current expression (or value) under focus.
                </li>
                <li>
                  <strong>E (Environment <MathFormula tex="\rho" />):</strong> Immutable map from variables to values
                  (plus closure pairs <MathFormula tex="\langle \lambda x.\, e, \rho \rangle" />).
                </li>
                <li>
                  <strong>K (Kontinuation <MathFormula tex="\kappa" />):</strong> Explicit stack of pending evaluation
                  frames (<code>arg</code>, <code>fn</code>, <code>mt</code>)—turning the implicit recursion of an
                  eval-context interpreter into an explicit data structure!
                </li>
              </ul>
              <p>
                Adding a mutable heap <strong>S (Store <MathFormula tex="\sigma" />)</strong> yields the{' '}
                <strong>CESK</strong> machine, the standard formal model for imperative closures, mutable boxes, and
                abstract interpretation!
              </p>
            </>
          ),
          terms: ['CEK Machine', 'Closure'],
          references: [
            {
              label: 'Control Operators, the SECD-Machine, and the λ-Calculus',
              authors: 'Felleisen, M. & Friedman, D. P.',
              venue: 'Formal Description of Programming Concepts III, North-Holland, pp. 193–217',
              year: 1986,
            },
          ],
        },
      ],
    },
    {
      id: 'proper-tail-calls-cps-lab',
      number: '1.2.3',
      title: 'Proper Tail Calls, CPS Continuations & Closure Frame Lab',
      depth: 'sota',
      summary:
        'Prove why Proper Tail Calls (PTC) guarantee O(1) space via continuation identity, transform recursion into Continuation-Passing Style (CPS), explore stack/heap closure mechanics in the interactive POE Lab, and verify mastery.',
      prerequisites: [
        'Section 1.2.1 (Lexical Scoping)',
        'Section 1.2.2 (Closure Layouts & CEK Machine)',
      ],
      terms: [
        'Proper Tail Calls (PTC)',
        'Continuation-Passing Style (CPS)',
        'Trampoline',
        'Delimited Continuation',
      ],
      slides: [
        {
          id: 'proper-tail-calls-vs-stack',
          title: 'Proper Tail Calls (PTC): Why Tail Calls Are Jumps with Arguments',
          subtitle: 'Passing the caller’s continuation κ₀ unchanged eliminates O(N) stack frame growth',
          tag: 'SOTA · Tail Semantics',
          fragments: 2,
          takeaway:
            'A language implements Proper Tail Calls (PTC) if and only if tail-position calls never grow the continuation stack κ—not merely self-recursion, but mutual tail calls across arbitrary functions.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <TailCallStackSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Syntactic Tail Position &amp; Mutual Recursion</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A call <code>g(args)</code> is in <strong>tail position</strong> if its return value is immediately
                      returned with zero pending operators, destructors, or exception handlers. True PTC (Scheme, Lua,
                      Erlang, OCaml) optimizes <code>even(n) → odd(n-1)</code>, not just self-loops!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. Why JVM, Python &amp; C++ Lack Guaranteed PTC
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      C++ destructors (RAII) run <em>after</em> the tail expression, stack-walking debuggers want full
                      backtraces, and Python (Guido van Rossum) explicitly rejected PTC to preserve tracebacks. Clang/LLVM
                      provides opt-in <code>musttail</code> for interpreter dispatch loops!
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice William Clinger’s (1998) formal criterion in{' '}
                <em>Proper Tail Recursion and Space Efficiency</em>: "tail-call optimization" is not an optional compiler
                hint—it is an <strong>asymptotic space complexity guarantee</strong> of the operational semantics! In a
                CEK machine, a tail call reuses the current continuation <MathFormula tex="\kappa" /> without pushing a
                new frame onto <MathFormula tex="\kappa" />.
              </p>
              <Callout kind="production" title="C++ / LLVM `musttail` & WebAssembly `return_call`">
                Modern VM interpreters (like Protobuf parsers and V8/Lua/CPython threaded dispatchers) use Clang’s{' '}
                <code>[[clang::musttail]]</code> attribute so handler functions tail-jump directly to the next opcode
                handler in <code>O(1)</code> stack space, and WebAssembly added <code>return_call</code> /{' '}
                <code>return_call_indirect</code> specifically for functional languages targeting Wasm!
              </Callout>
            </>
          ),
          terms: ['Proper Tail Calls (PTC)'],
          references: [
            {
              label: 'Debunking the "Expensive Procedure Call" Myth, or, Procedure Call Implementations Considered Harmful, or, LAMBDA: The Ultimate GOTO',
              authors: 'Steele, G. L.',
              venue: 'ACM Annual Conference (MIT AI Memo 443), pp. 153–162',
              year: 1977,
            },
            {
              label: 'Proper Tail Recursion and Space Efficiency',
              authors: 'Clinger, W. D.',
              venue: 'ACM PLDI, pp. 174–185',
              year: 1998,
            },
          ],
        },
        {
          id: 'cps-and-trampolines',
          title: 'Continuation-Passing Style (CPS), Trampolines & Modern Async',
          subtitle: 'Reifying "the rest of the computation" as an explicit closure k makes every call a tail call',
          tag: 'SOTA · Continuations',
          fragments: 0,
          takeaway:
            'CPS converts every function f(x) into f_k(x, k) that passes its result to continuation k instead of returning—powering compiler IRs, trampolines, coroutines, and algebraic effects.',
          visual: (
            <Derivation
              title="CPS (Continuation-Passing Style) Transform of Recursive Factorial"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Direct Style (Non-Tail Multiplication Pending on Stack)',
                  tex: '\\text{fact}(n) = \\mathbf{if}\\; n = 0 \\;\\mathbf{then}\\; 1 \\;\\mathbf{else}\\; n \\times \\text{fact}(n - 1)',
                  note: 'Caller waits for fact(n − 1) to return on the call stack, then multiplies by n.',
                },
                {
                  label: 'CPS Signature: Add Explicit Continuation Parameter k',
                  tex: '\\text{fact}_k(n, k) = \\mathbf{if}\\; n = 0 \\;\\mathbf{then}\\; k(1) \\;\\mathbf{else}\\; \\text{fact}_k\\!\\left(n - 1,\\; \\lambda v.\\, k(n \\times v)\\right)',
                  note: 'Notice BOTH branches end in tail calls: k(1) or fact_k(...). The pending (n × []) work moved from the call stack into the heap closure λv. k(n × v)!',
                },
                {
                  label: 'Trace fact_k(2, id) — Every Call Returns Nothing Directly',
                  tex: '\\text{fact}_k(2, \\text{id}) \\to \\text{fact}_k(1, \\lambda v_1.\\, \\text{id}(2 \\times v_1)) \\to \\text{fact}_k(0, \\lambda v_0.\\, (\\lambda v_1.\\, \\text{id}(2 \\times v_1))(1 \\times v_0))',
                  note: 'Base case calls k(1), unwinding the closure chain: (1 × 1) → (2 × 1) → id(2) = 2.',
                },
                {
                  label: 'Trampoline Pattern (Emulating PTC in Python / JS / Java)',
                  tex: '\\mathbf{while}\\; \\text{isThunk}(step):\\; step = step() \\qquad (\\text{O(1) stack, heap-allocated continuations})',
                  note: 'When a runtime lacks PTC, returning a zero-arg closure Bounce(fn) to a driver loop keeps stack depth O(1) while moving the continuation chain onto the heap.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                John Reynolds (1993) documented how <strong>Continuation-Passing Style (CPS)</strong> was independently
                discovered multiple times because it unlocks two superpowers for compiler and runtime architects:
              </p>
              <ul>
                <li>
                  <strong>Compiler Intermediate Representation (IR):</strong> Plotkin (1975) proved CPS translation
                  fixes evaluation order explicitly (Call-by-Value vs. Call-by-Name CPS) so subsequent compiler passes
                  are order-independent; Appel’s SML/NJ compiler used CPS IR directly!
                </li>
                <li>
                  <strong>Async/Await, Delimited Continuations &amp; Algebraic Effects (2024–2026 SOTA):</strong>{' '}
                  JavaScript <code>async/await</code>, Kotlin <code>suspend</code> functions (which literally compile to
                  a state-machine <code>Continuation&lt;T&gt;</code> parameter!), OCaml 5’s{' '}
                  <strong>effect handlers</strong> (fibers/one-shot delimited continuations), and Rust’s{' '}
                  <code>Future::poll</code> state machines are all direct descendants of CPS and delimited continuations (
                  <code>shift</code>/<code>reset</code>)!
                </li>
              </ul>
            </>
          ),
          terms: ['Continuation-Passing Style (CPS)', 'Trampoline', 'Delimited Continuation'],
          references: [
            {
              label: 'The Discoveries of Continuations',
              authors: 'Reynolds, J. C.',
              venue: 'Lisp and Symbolic Computation, 6(3–4), pp. 233–247',
              year: 1993,
            },
            {
              label: 'Call-by-Name, Call-by-Value and the λ-Calculus',
              authors: 'Plotkin, G. D.',
              venue: 'Theoretical Computer Science, 1(2), pp. 125–159',
              year: 1975,
            },
          ],
        },
        {
          id: 'closure-env-frame-lab',
          title: 'Interactive Lab: Closure Environment Frames, Upvalues & Tail Calls',
          subtitle: 'Predict at Step 0, then trace stack vs. heap transitions across Go/Python, Lua UpVal, Flat Closures, and PTC',
          tag: 'Interactive Lab · POE Tracer',
          takeaway:
            'Escaping mutable captures require heap cells or closed upvalues; flat closures eliminate linked-frame space leaks; Proper Tail Calls reuse Slot 0 in O(1) stack space.',
          visual: <ClosureEnvFrameLab />,
          notes: (
            <>
              <p>
                Work through all four presets using Predict → Observe → Explain (POE):
              </p>
              <ol>
                <li>
                  <strong>Upward Funarg (Go/Python):</strong> Observe how returning a closure mutating <code>n</code>{' '}
                  forces <code>n</code> to escape the popping stack frame into a heap box.
                </li>
                <li>
                  <strong>Lua Open → Closed Upvalue:</strong> Watch <code>UpVal.v</code> point directly to stack slot{' '}
                  <code>R[1]</code> while open, then migrate via <code>luaF_close</code> into <code>UpVal.u.value</code>{' '}
                  on return.
                </li>
                <li>
                  <strong>Linked Env Leak vs. Flat Closure:</strong> Compare keeping a dead 64 MB buffer pinned via a
                  linked frame pointer vs. copying only free variable <code>tag</code> (16 B total).
                </li>
                <li>
                  <strong>Proper Tail Call vs. Non-Tail:</strong> Contrast <code>O(N)</code> pending continuation frames
                  against <code>O(1)</code> in-place frame reuse.
                </li>
              </ol>
            </>
          ),
          terms: ['Flat Closure', 'Upvalue (Open / Closed)', 'Proper Tail Calls (PTC)'],
        },
        {
          id: 'check-closures-upvalues-ptc',
          title: 'Diagnostic Check: Closure Layouts, Upvalues & Proper Tail Calls',
          subtitle: 'Predict → Observe → Explain',
          tag: 'Retrieval Check · Section 1.2.3',
          takeaway:
            'Flat closures prevent GC space leaks by capturing only free variables, Lua open upvalues avoid heap allocation until scope exit, and Proper Tail Calls require O(1) continuation space.',
          visual: (
            <CheckQuestion
              scenario="A function allocates a 50 MB temporary buffer `buf`, reads `len = buf.len()`, and returns a closure `() => len`. Later, a mutual recursion `ping(n) -> pong(n-1)` runs for n = 1,000,000."
              prompt="Which runtime behavior prevents both a 50 MB memory leak AND a stack overflow?"
              options={[
                {
                  id: 'a',
                  label: 'Linked environment frames for the closure, and Call-by-Name thunks for ping/pong',
                  detail: 'Linked frames isolate dead variables automatically while CBN skips stack frames.',
                },
                {
                  id: 'b',
                  label: 'Capture-by-reference into `buf` on the stack, and a recursive Big-Step evaluator',
                  detail: 'Keeping `buf` on the stack lets the closure read it safely after return.',
                },
                {
                  id: 'c',
                  label: 'A flat closure capturing only `len` (O(1) space-safe), and Proper Tail Calls (PTC) for ping/pong',
                  detail: 'Flat closures drop dead `buf`, and PTC reuses the caller continuation κ without pushing frames.',
                },
                {
                  id: 'd',
                  label: 'Converting the closure to Dynamic Scoping, and running `ping` inside a CEK machine without `κ`',
                  detail: 'Dynamic scoping frees outer frames immediately on return.',
                },
              ]}
              correctId="c"
              explanation="A flat closure computes FV(() => len) = {len} and stores only `len`, allowing Garbage Collection to reclaim the 50 MB `buf` immediately—whereas a naive linked environment frame pointer would keep `buf` alive! For `ping(n)` calling `pong(n - 1)` in tail position, Proper Tail Calls (PTC) pass the caller's continuation κ unchanged and overwrite the active stack frame in place, running 1,000,000 mutual calls in O(1) stack space."
            />
          ),
          notes: (
            <>
              <p>
                Notice why Option A fails: a linked environment frame retains the entire outer frame (including the 50 MB{' '}
                <code>buf</code>) until the returned closure is garbage-collected. And Option C’s{' '}
                <code>ping ↔ pong</code> mutual recursion is why true Proper Tail Calls (Clinger 1998) cannot be replaced
                by a simple "self-tail-recursion-only `while` loop" rewrite!
              </p>
            </>
          ),
        },
      ],
    },
  ],
};
