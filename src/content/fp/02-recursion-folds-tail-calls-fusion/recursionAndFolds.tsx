import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, MathFormula, StateTrace } from '@/primitives';
import { FoldrFoldlFusionLab } from './labs/FoldrFoldlFusionLab';

function FoldAssociationSvg() {
  return (
    <svg
      viewBox="0 0 800 250"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Tree diagrams comparing foldr right-associative grouping 1 op (2 op (3 op z)) with foldl left-associative grouping (((z op 1) op 2) op 3)"
    >
      {/* Left: foldr */}
      <rect x="20" y="16" width="366" height="218" rx="10" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="203" y="42" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--accent)">
        foldr (op) z [1, 2, 3]  —  Right-Nested
      </text>

      <line x1="125" y1="84" x2="80" y2="124" stroke="var(--accent)" strokeWidth="1.8" />
      <line x1="125" y1="84" x2="185" y2="124" stroke="var(--accent)" strokeWidth="1.8" />
      <line x1="185" y1="124" x2="145" y2="164" stroke="var(--accent)" strokeWidth="1.8" />
      <line x1="185" y1="124" x2="245" y2="164" stroke="var(--accent)" strokeWidth="1.8" />
      <line x1="245" y1="164" x2="205" y2="196" stroke="var(--accent)" strokeWidth="1.8" />
      <line x1="245" y1="164" x2="290" y2="196" stroke="var(--accent)" strokeWidth="1.8" />

      <circle cx="125" cy="80" r="16" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="2" />
      <text x="125" y="84" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">op</text>
      <circle cx="80" cy="126" r="15" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="80" y="131" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">1</text>

      <circle cx="185" cy="124" r="16" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="2" />
      <text x="185" y="128" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">op</text>
      <circle cx="145" cy="166" r="15" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="145" y="171" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">2</text>

      <circle cx="245" cy="164" r="16" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="2" />
      <text x="245" y="168" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">op</text>
      <circle cx="205" cy="198" r="14" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="205" y="203" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">3</text>
      <circle cx="290" cy="198" r="14" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="290" y="203" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--purple)">z</text>

      <text x="203" y="224" textAnchor="middle" fontSize="11" fill="var(--text-muted)">
        1 op (2 op (3 op z))  —  mirrors Cons structure!
      </text>

      {/* Right: foldl */}
      <rect x="414" y="16" width="366" height="218" rx="10" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="597" y="42" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--purple)">
        foldl (op) z [1, 2, 3]  —  Left-Nested
      </text>

      <line x1="675" y1="84" x2="720" y2="124" stroke="var(--purple)" strokeWidth="1.8" />
      <line x1="675" y1="84" x2="615" y2="124" stroke="var(--purple)" strokeWidth="1.8" />
      <line x1="615" y1="124" x2="655" y2="164" stroke="var(--purple)" strokeWidth="1.8" />
      <line x1="615" y1="124" x2="555" y2="164" stroke="var(--purple)" strokeWidth="1.8" />
      <line x1="555" y1="164" x2="595" y2="196" stroke="var(--purple)" strokeWidth="1.8" />
      <line x1="555" y1="164" x2="510" y2="196" stroke="var(--purple)" strokeWidth="1.8" />

      <circle cx="675" cy="80" r="16" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="2" />
      <text x="675" y="84" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--purple)">op</text>
      <circle cx="720" cy="126" r="15" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="720" y="131" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">3</text>

      <circle cx="615" cy="124" r="16" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="2" />
      <text x="615" y="128" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--purple)">op</text>
      <circle cx="655" cy="166" r="15" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="655" y="171" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">2</text>

      <circle cx="555" cy="164" r="16" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="2" />
      <text x="555" y="168" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--purple)">op</text>
      <circle cx="595" cy="198" r="14" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="595" y="203" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">1</text>
      <circle cx="510" cy="198" r="14" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="510" y="203" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">z</text>

      <text x="597" y="224" textAnchor="middle" fontSize="11" fill="var(--text-muted)">
        ((z op 1) op 2) op 3  —  accumulates front-to-back!
      </text>
    </svg>
  );
}

export const recursionAndFoldsTopic: Topic = {
  id: 'recursion-folds-tail-calls',
  number: '2.1',
  title: 'Structural Recursion, Folds & Tail-Call Optimization',
  summary:
    'Replace mutable loops with structural recursion over algebraic lists, master the difference between foldr, lazy foldl, and strict foldl\', and eliminate stack overflows with tail-call accumulators.',
  status: 'ready',
  sections: [
    {
      id: 'sec-fp02-structural-recursion',
      number: '2.1.1',
      title: 'Structural Recursion & The Universal Fold Pattern',
      depth: 'concept',
      summary:
        'Why lists are just nested Cons(head, tail) pairs, and how foldr/foldl generalize every loop over them.',
      terms: [
        'Structural recursion',
        'Base case',
        'foldr (right fold)',
        'foldl (left fold)',
        'Strict foldl prime',
        'Tail-call optimization (TCO)',
      ],
      slides: [
        {
          id: 'fp02-s1-recursion-primer',
          title: 'How Do You Loop Without Mutable Variables?',
          subtitle: 'Every linked list has exactly two shapes — and every recursive function mirrors those two shapes.',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway: 'Structural recursion always terminates on finite data because each recursive call shrinks the input by one constructor.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                <div className="panel-box-title">Anatomy of an Immutable List</div>
                <div className="mono" style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--accent)', marginBottom: '0.3rem' }}>
                  [1, 2, 3]   ===   Cons(1, Cons(2, Cons(3, Nil)))
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  <strong>Nil</strong> is the empty list (0 elements). <strong>Cons(head, tail)</strong> pairs one element{' '}
                  <code className="mono">head</code> with a strictly smaller list <code className="mono">tail</code>.
                </div>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2" style={{ gap: '0.7rem' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Structural Recursion</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', lineHeight: 1.5 }}>
                      A function with one case per data shape: return a base answer on <strong>Nil</strong>, and combine{' '}
                      <code className="mono">head</code> with the recursive answer on <strong>tail</strong>.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>Catamorphism (Fold)</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', lineHeight: 1.5 }}>
                      The general helper that captures structural recursion once! Replace every <strong>Cons</strong> with a
                      combining function <code className="mono">op</code> and replace <strong>Nil</strong> with a starting value{' '}
                      <code className="mono">z</code>.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box" style={{ borderColor: 'var(--accent-border)', background: 'var(--accent-soft)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Look How Many Loops Are Secretly Just Fold</div>
                  <div className="lab-grid-2" style={{ gap: '0.45rem', fontSize: '0.8rem' }}>
                    <span className="mono">sum = fold (+) 0</span>
                    <span className="mono">product = fold (*) 1</span>
                    <span className="mono">allTrue = fold (&amp;&amp;) True</span>
                    <span className="mono">length = fold (_ acc -&gt; 1 + acc) 0</span>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice how intimidating the word <em>catamorphism</em> sounds until you see the picture:{' '}
                <code className="mono">Cons(1, Cons(2, Cons(3, Nil)))</code> literally becomes{' '}
                <code className="mono">op(1, op(2, op(3, z)))</code>! You just swap the two constructors for your own function and base value.
              </p>
              <p>
                Why is structural recursion safer than arbitrary <code className="mono">while</code> loops? Because every recursive call
                strips one <code className="mono">Cons</code> wrapper off a finite list, proving termination automatically!
              </p>
            </div>
          ),
        },
        {
          id: 'fp02-s2-foldr-vs-foldl',
          title: 'foldr vs. foldl: Grouping Direction Changes Everything',
          subtitle: 'Same three inputs, completely different tree shapes and runtime behaviors.',
          tag: 'Visual Diagram',
          takeaway: 'When an operator is NOT associative (like subtraction), foldr and foldl return completely different numbers.',
          visual: <FoldAssociationSvg />,
          notes: (
            <div>
              <p>
                Walk through both trees carefully. On the left, <strong>foldr</strong> hangs the recursion down the right spine,
                matching the exact shape of <code className="mono">Cons(1, Cons(2, Cons(3, Nil)))</code>. That gives{' '}
                <code className="mono">foldr</code> a superpower in lazy languages: if <code className="mono">op</code> does not
                need its second argument (like <code className="mono">False &amp;&amp; _</code> or{' '}
                <code className="mono">Cons(f(x), _)</code>), it stops early — even on an <em>infinite</em> list!
              </p>
              <p>
                On the right, <strong>foldl</strong> builds its tree left-to-right starting from <code className="mono">z</code>.
                That looks just like a traditional loop accumulator <code className="mono">acc = op(acc, x)</code>, which is ideal
                for strict reduction into a single scalar — <em>provided you force the accumulator strictly</em>.
              </p>
            </div>
          ),
        },
        {
          id: 'fp02-s3-worked-subtraction',
          title: 'Worked Example: Subtraction Exposes the Difference Immediately',
          subtitle: 'Calculate foldr (-) 0 [1, 2, 3] and foldl (-) 0 [1, 2, 3] by hand.',
          tag: 'Hand Worked Example',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-2" style={{ gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>foldr (-) 0 [1, 2, 3]</div>
                  <pre className="mono" style={{ margin: 0, fontSize: '0.81rem', lineHeight: 1.6 }}>{`= 1 - (2 - (3 - 0))
= 1 - (2 - 3)
= 1 - (-1)
= 2`}</pre>
                </div>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--purple-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>foldl (-) 0 [1, 2, 3]</div>
                  <pre className="mono" style={{ margin: 0, fontSize: '0.81rem', lineHeight: 1.6 }}>{`= ((0 - 1) - 2) - 3
= ((-1) - 2) - 3
= (-3) - 3
= -6`}</pre>
                </div>
              </div>
              <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '0.3rem' }}>
                  <MathFormula tex="\text{foldr}(\oplus, z, xs) = \text{foldl}(\oplus, z, xs) \quad \text{if } \oplus \text{ is associative and } z \text{ is a two-sided identity}" />
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textAlign: 'center' }}>
                  Here <strong>⊕</strong> is a binary operator, <strong>z</strong> satisfies z ⊕ x = x ⊕ z = x, and <strong>xs</strong> is any finite list.
                  Addition (<code className="mono">+</code>, z=0) qualifies; subtraction (<code className="mono">-</code>) does not!
                </div>
              </div>
            </div>
          ),
          notes: (
            <div>
              <p>
                Verify both calculations! <code className="mono">3 - 0 = 3</code>, <code className="mono">2 - 3 = -1</code>,{' '}
                <code className="mono">1 - (-1) = 2</code>. Meanwhile, going left-to-right gives <code className="mono">0 - 1 = -1</code>,{' '}
                <code className="mono">-1 - 2 = -3</code>, <code className="mono">-3 - 3 = -6</code>.
              </p>
              <p>
                This is why FP loves <strong>Monoids</strong> (covered in Chapter 5!): whenever <code className="mono">⊕</code> is associative
                with identity <code className="mono">z</code>, grouping does not matter — you can fold left, fold right, or split the list across
                64 CPU cores and combine the chunk totals in parallel!
              </p>
            </div>
          ),
        },
        {
          id: 'fp02-s4-tail-calls',
          title: 'Tail-Call Optimization (TCO) & The Stack-Overflow Cliff',
          subtitle: 'Why naive recursion crashes at N = 100,000 and an accumulator runs in O(1) stack.',
          tag: 'Mechanisms & Internals',
          visual: (
            <CodeWalkthrough
              title="Non-Tail Recursion vs. Tail-Call Accumulator (Rust / Pseudo)"
              filename="folds_tco.rs"
              language="rust"
              code={`// 1. NOT tail-recursive: must add \`head\` AFTER recursive call returns
fn sum_naive(xs: &[i64]) -> i64 {
    match xs {
        [] => 0,
        [head, tail @ ..] => head + sum_naive(tail), // stack grows O(n)!
    }
}

// 2. Tail-recursive with accumulator: recursive call is the FINAL action
fn sum_tail(xs: &[i64], acc: i64) -> i64 {
    match xs {
        [] => acc,
        [head, tail @ ..] => sum_tail(tail, acc + head), // reusable frame!
    }
}

// 3. Production Rust: explicit loop / Iterator::fold (guaranteed O(1) stack)
fn sum_iter(xs: &[i64]) -> i64 {
    xs.iter().copied().fold(0, |acc, x| acc + x)
}`}
              steps={[
                {
                  title: 'Hidden work after the call',
                  lines: [2, 3, 4, 5, 6],
                  tag: 'O(n) Stack',
                  explanation:
                    'Because `head + ...` still has to execute AFTER sum_naive(tail) returns, the CPU must keep `head` and the return address on the call stack for every single element.',
                },
                {
                  title: 'Accumulator moves work BEFORE the call',
                  lines: [10, 11, 12, 13, 14],
                  tag: 'Tail Position',
                  explanation:
                    'Nothing remains to do after sum_tail(tail, acc + head) returns! A compiler with TCO overwrites the current registers and executes a single JMP instruction instead of CALL.',
                },
                {
                  title: 'Explicit fold guarantees O(1) stack everywhere',
                  lines: [18, 19, 20],
                  tag: 'Production',
                  explanation:
                    'Important caveat: Rust, Python, and Java do NOT guarantee arbitrary TCO in debug/general builds. Use explicit folds/iterators or trampolines when N can exceed ~10k.',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                A recursive call is in <strong>tail position</strong> when its return value is returned directly without any pending
                addition, wrapping, or cleanup around it. In Scheme, OCaml, Elixir, Erlang, Haskell, and Scala (<code className="mono">@tailrec</code>),
                tail calls compile straight into a loop jump — zero stack growth.
              </p>
              <Callout kind="pitfall" title="Classic Haskell Trap: Lazy foldl STILL Leaks Memory">
                Even though <code>foldl</code> is syntactically tail-recursive, Haskell's lazy evaluation does NOT compute{' '}
                <code>acc + x</code> before making the tail call! Instead it builds a giant heap chain of unevaluated thunks{' '}
                <code>(((0+1)+2)+3)+...</code> and overflows the stack the moment you print the result. Always use{' '}
                <code>Data.List.foldl'</code> (with a prime) for strict scalar reductions.
              </Callout>
            </div>
          ),
        },
        {
          id: 'fp02-s5-interactive-lab',
          title: 'Interactive Lab: Compare foldr, lazy foldl, strict foldl\' & Fusion',
          subtitle: 'Step through stack frames, heap thunks, and projected memory at N = 1k, 100k, and 1M.',
          tag: 'Interactive Lab',
          visual: <FoldrFoldlFusionLab />,
          notes: (
            <div>
              <p>
                Run all four modes on <code className="mono">[1, 2, 3, 4]</code> and watch the three counters at the bottom of the card:
              </p>
              <ul>
                <li><strong>foldr (+):</strong> Stack Depth climbs to 4 frames (O(n)) for strict <code className="mono">+</code>.</li>
                <li><strong>foldl (+) (lazy):</strong> Stack stays at 1 until the very end — while Heap Thunks silently explodes to 4, then triggers a stack cliff when forced!</li>
                <li><strong>foldl' (+) (strict):</strong> Stack stays 1, Heap Thunks stays 0. Constant O(1) space forever.</li>
                <li><strong>Fused map+filter+sum:</strong> Zero intermediate lists allocated; elements stay in CPU registers.</li>
              </ul>
            </div>
          ),
        },
        {
          id: 'fp02-s6-state-trace-check',
          title: 'Execution Trace & Retrieval Check: Choosing the Right Fold',
          subtitle: 'Verify the exact rule used in GHC, OCaml, and Scala standard libraries.',
          tag: 'Trace & Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <StateTrace
                title="Short-Circuiting foldr (&&) on [True, False, <infinite...>]"
                columns={['Step', 'Evaluated Prefix', 'Status']}
                steps={[
                  {
                    label: 'Head = True',
                    summary: 'True && rest depends on rest, so peek at element 2.',
                    status: 'normal',
                    state: { 'current element': 'True', 'remaining stream': '[False, ...∞]', 'result': '(pending)' },
                  },
                  {
                    label: 'Head = False',
                    summary: '(&&) ignores its second argument when the first is False! Stops immediately.',
                    status: 'ok',
                    state: { 'current element': 'False', 'remaining stream': 'NEVER TOUCHED', 'result': 'False (short-circuited!)' },
                  },
                ]}
              />

              <CheckQuestion
                prompt="You are summing 5,000,000 integers in a lazy functional language (Haskell). Which fold avoids both heap thunk buildup and a stack overflow?"
                options={[
                  { id: 'a', label: 'foldr (+) 0 xs — right fold matches the list spine' },
                  { id: 'b', label: 'foldl (+) 0 xs — it is tail-recursive so it uses O(1) space' },
                  { id: 'c', label: "foldl' (+) 0 xs — tail-recursive AND forces the accumulator every step" },
                  { id: 'd', label: 'reverse xs |> foldr (+) 0 — reversing converts right to left' },
                ]}
                correctId="c"
                explanation="foldl' (strict left fold) evaluates acc + x to a concrete number before jumping to the next tail call, yielding O(1) stack and O(1) heap. Lazy foldl builds a 5M-deep thunk chain, and foldr (+) builds a 5M-deep addition chain."
              />
            </div>
          ),
          notes: (
            <div>
              <p>
                Memorize this one-sentence production heuristic: <strong>use <code className="mono">foldr</code> when building a new lazy
                structure or short-circuiting</strong> (like <code className="mono">map</code>, <code className="mono">filter</code>,{' '}
                <code className="mono">all</code>, <code className="mono">any</code>), and <strong>use strict <code className="mono">foldl'</code>
                when collapsing a finite collection into a strict scalar</strong> (like <code className="mono">sum</code>,{' '}
                <code className="mono">count</code>, <code className="mono">min</code>, <code className="mono">max</code>).
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
