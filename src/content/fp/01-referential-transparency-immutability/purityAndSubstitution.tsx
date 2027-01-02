import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Derivation, Fragment, MathFormula } from '@/primitives';
import { EquationalSubstitutionLab } from './labs/EquationalSubstitutionLab';

function PureVsImpureSvg() {
  return (
    <svg
      viewBox="0 0 800 265"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between a pure mathematical function box and an impure function with hidden mutable state and external I/O arrows"
    >
      <defs>
        <marker id="fp01ArrOk" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
        <marker id="fp01ArrBad" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
      </defs>

      {/* Left panel: Pure function */}
      <rect x="20" y="18" width="360" height="225" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="200" y="44" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--ok)">
        Pure Function (Total &amp; Deterministic)
      </text>

      <rect x="44" y="106" width="76" height="44" rx="7" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="82" y="132" textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--text)">
        Input x
      </text>

      <line x1="120" y1="128" x2="152" y2="128" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#fp01ArrOk)" />

      <rect x="156" y="96" width="90" height="64" rx="8" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="2" />
      <text x="201" y="124" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ok)">
        f(x)
      </text>
      <text x="201" y="143" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        no side effects
      </text>

      <line x1="246" y1="128" x2="278" y2="128" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#fp01ArrOk)" />

      <rect x="282" y="106" width="76" height="44" rx="7" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="320" y="132" textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--text)">
        Output y
      </text>

      <rect x="44" y="182" width="314" height="42" rx="7" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.2" />
      <text x="201" y="200" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--text)">
        Same x always yields same y
      </text>
      <text x="201" y="216" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        Safe to substitute, memoize, replay, parallelize
      </text>

      {/* Right panel: Impure function */}
      <rect x="420" y="18" width="360" height="225" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="600" y="44" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--danger)">
        Impure Function (Hidden Inputs &amp; Effects)
      </text>

      <rect x="520" y="58" width="160" height="28" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.2" strokeDasharray="4 2" />
      <text x="600" y="76" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--danger)">
        Global State / Clock / DB
      </text>
      <line x1="575" y1="86" x2="575" y2="104" stroke="var(--danger)" strokeWidth="1.7" markerEnd="url(#fp01ArrBad)" />
      <line x1="625" y1="104" x2="625" y2="86" stroke="var(--danger)" strokeWidth="1.7" markerEnd="url(#fp01ArrBad)" />

      <rect x="444" y="114" width="76" height="44" rx="7" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="482" y="140" textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--text)">
        Input x
      </text>

      <line x1="520" y1="136" x2="552" y2="136" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#fp01ArrBad)" />

      <rect x="556" y="106" width="90" height="60" rx="8" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="2" />
      <text x="601" y="132" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--danger)">
        g(x)
      </text>
      <text x="601" y="150" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        reads/writes heap
      </text>

      <line x1="646" y1="136" x2="678" y2="136" stroke="var(--danger)" strokeWidth="2" markerEnd="url(#fp01ArrBad)" />

      <rect x="682" y="114" width="76" height="44" rx="7" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="720" y="140" textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--text)">
        Output ?
      </text>

      <rect x="444" y="182" width="314" height="42" rx="7" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.2" />
      <text x="601" y="200" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--text)">
        Call order &amp; timing change the answer
      </text>
      <text x="601" y="216" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        Refactoring let y = g(x) breaks observable behavior
      </text>
    </svg>
  );
}

function StructuralSharingSvg() {
  return (
    <svg
      viewBox="0 0 800 245"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Persistent immutable linked list structural sharing where list v2 prepends node 9 and shares nodes 1, 2, and 3 with list v1"
    >
      <defs>
        <marker id="fp01ShareArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="fp01NewArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      <rect x="24" y="18" width="752" height="208" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.3" />
      <text x="400" y="42" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--text)">
        Persistent Structural Sharing: cons(9, v1) Reuses Every Existing Node in O(1)
      </text>

      {/* v1 pointer */}
      <rect x="64" y="72" width="110" height="36" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="119" y="94" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">
        v1 = [1, 2, 3]
      </text>
      <path d="M 174 90 L 296 90 L 296 106 L 306 106" fill="none" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#fp01ShareArr)" />

      {/* v2 pointer */}
      <rect x="64" y="148" width="110" height="36" rx="7" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="119" y="170" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--purple)">
        v2 = cons(9, v1)
      </text>
      <line x1="174" y1="166" x2="210" y2="166" stroke="var(--purple)" strokeWidth="2" markerEnd="url(#fp01NewArr)" />

      {/* New node 9 */}
      <rect x="214" y="144" width="84" height="44" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="2" />
      <text x="256" y="164" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--purple)">
        9 | *
      </text>
      <text x="256" y="180" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        1 new node
      </text>
      <path d="M 298 166 L 330 166 L 330 138" fill="none" stroke="var(--purple)" strokeWidth="2" markerEnd="url(#fp01NewArr)" />

      {/* Shared node 1 */}
      <rect x="308" y="92" width="102" height="44" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="359" y="112" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ok)">
        1 | *
      </text>
      <text x="359" y="128" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        shared
      </text>
      <line x1="410" y1="114" x2="444" y2="114" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#fp01ShareArr)" />

      {/* Shared node 2 */}
      <rect x="448" y="92" width="102" height="44" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="499" y="112" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ok)">
        2 | *
      </text>
      <text x="499" y="128" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        shared
      </text>
      <line x1="550" y1="114" x2="584" y2="114" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#fp01ShareArr)" />

      {/* Shared node 3 */}
      <rect x="588" y="92" width="102" height="44" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="639" y="112" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ok)">
        3 | nil
      </text>
      <text x="639" y="128" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        shared
      </text>

      {/* Bottom note */}
      <rect x="190" y="194" width="490" height="22" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1" />
      <text x="435" y="209" textAnchor="middle" fontSize="10.8" fill="var(--text-muted)">
        Because nodes 1, 2, 3 are immutable, no copy is needed and neither v1 nor v2 can corrupt the other.
      </text>
    </svg>
  );
}

export const purityAndSubstitutionTopic: Topic = {
  id: 'purity-and-substitution',
  number: '1.1',
  title: 'Pure Functions, Referential Transparency & Immutability',
  summary:
    'Why forbidding silent mutation lets you reason about code with high-school algebra, how structural sharing keeps immutable data fast, and why equational reasoning unlocks safe parallelism and compiler optimization.',
  status: 'ready',
  sections: [
    {
      id: 'sec-fp01-purity-primer',
      number: '1.1.1',
      title: 'What Purity Actually Means (Zero-Prior-Knowledge Primer)',
      depth: 'concept',
      summary:
        'A plain-English introduction to pure functions, side effects, referential transparency, and immutability — starting from the exact debugging pain they solve.',
      terms: [
        'Pure function',
        'Side effect',
        'Referential transparency',
        'Immutability',
        'Equational reasoning',
        'Structural sharing',
      ],
      slides: [
        {
          id: 'fp01-s1-motivation-vocab',
          title: 'Why Order Bugs Happen — and Four Words That Prevent Them',
          subtitle: 'Start with a concrete mystery: calling the exact same line twice and getting two different answers.',
          tag: 'Motivation & Primer',
          fragments: 2,
          takeaway: 'A pure function acts like a math formula: its output depends solely on its inputs, and running it leaves the world unchanged.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ background: 'var(--warn-soft)', borderColor: 'var(--warn-border)' }}>
                <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                  The Everyday Mystery
                </div>
                <p style={{ margin: 0, fontSize: '0.88rem', lineHeight: 1.55 }}>
                  Imagine refactoring <code className="mono">total = fee(order) + fee(order)</code> into{' '}
                  <code className="mono">f = fee(order); total = f + f</code>. Every human expects both lines to behave identically.
                  In stateful code, if <code className="mono">fee</code> reads a mutable counter, logs to disk, or modifies{' '}
                  <code className="mono">order</code> in place, that harmless refactor silently changes production totals.
                </p>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2" style={{ gap: '0.7rem' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Pure Function</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', lineHeight: 1.5 }}>
                      A function that (1) always returns the same output for the same inputs (<strong>deterministic</strong>), and
                      (2) causes zero observable changes outside its return value (<strong>no side effects</strong>).
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>Side Effect</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', lineHeight: 1.5 }}>
                      Any interaction with the world beyond returning a value: mutating a global variable, modifying an argument object,
                      writing a file, reading the clock, throwing an unchecked error, or sending a network packet.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="lab-grid-2" style={{ gap: '0.7rem' }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Referential Transparency (RT)</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', lineHeight: 1.5 }}>
                      An expression is <strong>referentially transparent</strong> if you can replace it everywhere with its resulting
                      value — and vice versa — without changing the program's meaning.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>Immutability</div>
                    <p style={{ margin: 0, fontSize: '0.83rem', lineHeight: 1.5 }}>
                      Once a value (number, string, record, list) is created, its contents can never be overwritten in place.
                      Updating means constructing a new value that describes the change.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Think of this chapter as trading fragile time-dependent behavior for timeless algebra. In high school, if you knew{' '}
                <code className="mono">y = 2 + 3</code>, you could freely write <code className="mono">5</code> instead of{' '}
                <code className="mono">2 + 3</code> anywhere on the page — even on a different line, even in reverse order. You never
                had to ask: "Wait, was the chalk warmed up yet? Did someone run <code className="mono">2 + 3</code> earlier?"
              </p>
              <p>
                Functional programming brings that exact guarantee to software. Notice that <strong>purity is about the boundary</strong>:
                real programs obviously still talk to disks, networks, and screens! Instead of letting side effects hide inside arbitrary
                helper functions, FP pushes I/O to the outer edge ("functional core, imperative shell") so your core business logic stays
                100% predictable and testable with plain inputs and outputs.
              </p>
            </div>
          ),
        },
        {
          id: 'fp01-s2-pure-vs-impure-diagram',
          title: 'Seeing the Difference: Data Arrows vs. Hidden Wires',
          subtitle: 'Every hidden arrow into or out of a function destroys local reasoning.',
          tag: 'Visual Mental Model',
          takeaway: 'With pure functions, the type signature is an honest contract of everything the function can read or produce.',
          visual: <PureVsImpureSvg />,
          notes: (
            <div>
              <p>
                Walk your eyes across the left box first. Only <strong>two arrows</strong> touch <code className="mono">f(x)</code>:
                the input <code className="mono">x</code> going in, and the output <code className="mono">y</code> coming out. That
                means if you want to understand, test, or cache <code className="mono">f(42)</code>, you need zero mocks, zero database
                fixtures, and zero knowledge of what happened five milliseconds earlier.
              </p>
              <p>
                Now compare the right box. Dashed red arrows connect <code className="mono">g(x)</code> to global state, the wall clock,
                or a database. Those wires are invisible at the call site! Two calls that look identical — <code className="mono">g(5)</code>{' '}
                and <code className="mono">g(5)</code> — can return different answers, crash one time and pass the next, or corrupt a
                completely unrelated thread sharing the same heap.
              </p>
            </div>
          ),
        },
        {
          id: 'fp01-s3-worked-substitution',
          title: 'Worked Example: Checking Referential Transparency by Hand',
          subtitle: 'Substitute a small expression step-by-step and watch when algebra holds versus breaks.',
          tag: 'Hand Worked Example',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-2" style={{ gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Test A: Pure List Concat</div>
                  <pre className="mono" style={{ margin: 0, fontSize: '0.79rem', lineHeight: 1.55, overflowX: 'auto' }}>{`x = [1, 2]
r1 = concat(x, [3]) + concat(x, [3])
// Step 1: evaluate concat([1, 2], [3]) -> [1, 2, 3]
// Step 2: x is unchanged, so 2nd call -> [1, 2, 3]
// Compare with:
let y = concat(x, [3])
r2 = y + y  // -> [1, 2, 3, 1, 2, 3]
// r1 == r2  ==>  REFERENTIALLY TRANSPARENT`}</pre>
                </div>

                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--danger)' }}>Test B: Mutable Buffer Append</div>
                  <pre className="mono" style={{ margin: 0, fontSize: '0.79rem', lineHeight: 1.55, overflowX: 'auto' }}>{`buf = [1, 2]   // mutable!
// Call 1 mutates buf in place to [1, 2, 3]
// Call 2 mutates buf in place to [1, 2, 3, 3]
r1 = push(buf, 3).len + push(buf, 3).len  // 3 + 4 = 7
// Now substitute:
let y = push(buf, 3)  // buf is [1, 2, 3], y.len = 3
r2 = y.len + y.len    // 3 + 3 = 6
// 7 != 6  ==>  NOT REFERENTIALLY TRANSPARENT`}</pre>
                </div>
              </div>

              <Callout kind="invariant" title="The Substitution Test">
                Take any expression <strong>e</strong> in your program. Replace every occurrence of <strong>e</strong> with a single
                binding <code>let v = e</code> (or inline <code>e</code> everywhere <code>v</code> appears). If the program's output
                and observable behavior ever differ — even on one edge case — then <strong>e</strong> is not referentially transparent.
              </Callout>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice how mechanical this test is! You do not need to memorize vague rules like "don't mutate." Just apply the
                substitution test by hand:
              </p>
              <ol>
                <li>In Test A, <code className="mono">concat([1, 2], [3])</code> returns a fresh sequence without touching <code className="mono">x</code>. Both evaluations see the exact same input, so computing it once into <code className="mono">y</code> gives the exact same length and elements as computing it twice.</li>
                <li>In Test B, <code className="mono">push(buf, 3)</code> returns 3 on the first call and 4 on the second because it silently rewrote <code className="mono">buf</code>. Notice the sneaky bug: <code className="mono">r1 = 7</code> while <code className="mono">r2 = 6</code>.</li>
              </ol>
              <p>
                Even in languages like TypeScript, Python, or Rust, writing small functions that pass this test makes code dramatically easier to debug and review.
              </p>
            </div>
          ),
        },
        {
          id: 'fp01-s4-equational-derivation',
          title: 'Substitution-Model Equational Reasoning (Formal Stepwise Proof)',
          subtitle: 'Proving two programs are equal without running a single test suite.',
          tag: 'Formal Theory',
          visual: (
            <Derivation
              title="Proving map(g, map(f, xs)) = map(g . f, xs) on [2, 5]"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Definitions (inline variables)',
                  tex: '\\text{map}(h, [a, b]) = [h(a), h(b)], \\quad (g \\circ f)(x) = g(f(x))',
                  note: 'Here h, f, g are pure unary functions; [a, b] is a 2-element immutable list; ∘ denotes function composition (apply f first, then g).',
                },
                {
                  label: 'Start from left-hand side (LHS)',
                  tex: '\\text{map}(g, \\text{map}(f, [2, 5]))',
                  note: 'Take f(x) = x + 1 and g(y) = 10y as concrete pure functions to double-check every rewrite.',
                },
                {
                  label: 'Reduce inner map (beta-substitution)',
                  tex: '= \\text{map}(g, [f(2), f(5)])',
                  note: 'Safe because f has no side effects — order of evaluating f(2) and f(5) cannot matter.',
                },
                {
                  label: 'Reduce outer map',
                  tex: '= [g(f(2)),\\; g(f(5))]',
                  note: 'With f(x)=x+1, g(y)=10y this yields [g(3), g(6)] = [30, 60].',
                },
                {
                  label: 'Fold definition of composition (g ∘ f)',
                  tex: '= [(g \\circ f)(2),\\; (g \\circ f)(5)] = \\text{map}(g \\circ f, [2, 5])',
                  note: 'We proved two passes over memory equal one pass — zero intermediate list allocated!',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Click <strong>Next</strong> through the derivation to experience <strong>equational reasoning</strong>. Every line is
                justified solely by substituting equals for equals — the exact same rule your algebra teacher taught you.
              </p>
              <p>
                Why does a systems engineer care? Because step 5 is a real compiler optimization called <strong>map fusion</strong>:
                turning two loops over a giant list into a single loop with no temporary array in between. A compiler can apply this
                rewrite automatically <em>only</em> when it knows <code className="mono">f</code> and <code className="mono">g</code>{' '}
                are pure (otherwise fusing the loops could change the order of side effects like printing or mutating counters).
              </p>
            </div>
          ),
        },
        {
          id: 'fp01-s5-structural-sharing',
          title: 'Wait — Does Immutability Copy Everything? Structural Sharing',
          subtitle: 'Persistent data structures share unmodified nodes so "updates" stay O(1) or O(log n).',
          tag: 'Performance & Internals',
          takeaway: 'Immutability is what makes sharing memory safe: nobody can mutate a node out from under an older version.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <StructuralSharingSvg />
              <div className="lab-grid-3" style={{ gap: '0.65rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Cons List Prepend</div>
                  <div className="mono" style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--ok)' }}>O(1) time &amp; space</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Allocates 1 node, points to old head.</div>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Persistent Vector / HAMT</div>
                  <div className="mono" style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--accent)' }}>O(log32 n) ≈ O(1)</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Copies only 1–6 path nodes for 1M items.</div>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Naive Array Clone</div>
                  <div className="mono" style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--danger)' }}>O(n) time &amp; space</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>What you get if you spread [...arr, x] in a loop!</div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <div>
              <p>
                Newcomers often worry: "If I can never mutate a list of one million items, won't adding one item copy all million?"
                Not with <strong>persistent data structures</strong>. Look at the diagram: <code className="mono">v2 = cons(9, v1)</code>{' '}
                allocates a <em>single</em> node containing <code className="mono">9</code> and points its tail directly at{' '}
                <code className="mono">v1</code>. Both versions coexist forever with zero defensive copying.
              </p>
              <p>
                For random-access arrays and hash maps, Clojure, Scala, Immutable.js, and Rust's <code className="mono">im</code> crate
                use <strong>32-way Hash Array Mapped Tries (HAMTs)</strong>. Because <MathFormula tex="32^6 = 1{,}073{,}741{,}824" />,
                updating one key in a billion-entry map copies only 6 tiny 32-slot nodes instead of a billion entries.
              </p>
            </div>
          ),
        },
        {
          id: 'fp01-s6-lab-and-triage',
          title: 'Interactive Lab: Watch Substitution Hold vs. Shatter',
          subtitle: 'Step through pure rewrites and impure side-effect failures across three real refactoring scenarios.',
          tag: 'Interactive Lab',
          visual: <EquationalSubstitutionLab />,
          notes: (
            <div>
              <p>
                Switch between <strong>Pure Function</strong> and <strong>Impure (Side Effect)</strong> for each scenario and click{' '}
                <strong>Step Rewrite</strong>:
              </p>
              <ul>
                <li><strong>Shared Expression Refactor:</strong> Notice how pure <code className="mono">addOne</code> lets you factor <code className="mono">let y = ...</code> cleanly, while <code className="mono">nextId()</code> returns 9 directly vs. 8 refactored.</li>
                <li><strong>Pipeline Reordering:</strong> Moving <code className="mono">map</code> before <code className="mono">filter</code> preserves the return array in both modes — but in the impure version, an out-of-stock item leaks into the billing audit log!</li>
                <li><strong>Curried Specialization:</strong> Watch how capturing a mutable cell turns a pure multiplier into a time-bomb under concurrent updates.</li>
              </ul>
            </div>
          ),
        },
        {
          id: 'fp01-s7-check',
          title: 'Retrieval Check: Identifying Referential Transparency',
          subtitle: 'Test your intuition before moving to higher-order functions and currying.',
          tag: 'Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CheckQuestion
                prompt="A teammate refactors logAndSum(a) + logAndSum(a) into let s = logAndSum(a) in s + s, where logAndSum prints 'called' to stdout and returns a + 10. Does the refactor preserve program behavior?"
                options={[
                  { id: 'a', label: 'Yes — the return value is identical in both versions' },
                  { id: 'b', label: 'No — stdout changes from printing twice to printing once, breaking RT' },
                  { id: 'c', label: 'Yes — stdout is external to the CPU registers, so compilers may ignore it' },
                  { id: 'd', label: 'It depends on whether a is a negative integer or zero' },
                ]}
                correctId="b"
                explanation="Referential transparency requires that replacing an expression with its bound value preserves ALL observable behavior, including I/O. Because logAndSum writes to stdout as a side effect, computing it once prints 'called' once instead of twice, so it is NOT referentially transparent."
              />

              <Callout kind="research" title="Modern SOTA (2024–2026): In-Place Reuse Without Losing Purity">
                Languages like <strong>Lean 4</strong> and <strong>Koka</strong> (using <em>Perceus</em> reference counting, FBIP:
                Functional But In-Place) prove statically at compile time when a persistent node has reference count 1 — and mutate
                its memory slot in place with zero allocation, preserving pure equational semantics on the surface while matching C speed underneath.
              </Callout>
            </div>
          ),
          notes: (
            <div>
              <p>
                A classic Staff interview nuance: "Isn't immutable data slower because of garbage collection?" Modern compilers using
                <strong>FBIP (Functional But In-Place)</strong> — popularized by Lean 4, Koka, and Roc — bridge both worlds. When a value
                is uniquely owned (refcount = 1), the runtime reuses the exact bytes in place. You keep equational reasoning in your source
                code and cache-friendly mutation in the machine code.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
