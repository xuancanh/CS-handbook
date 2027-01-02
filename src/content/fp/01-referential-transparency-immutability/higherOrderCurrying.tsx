import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, MathFormula, MetricChart, StateTrace } from '@/primitives';

function PipelineDiagramSvg() {
  return (
    <svg
      viewBox="0 0 800 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Data transformation pipeline flowing left to right through filter, map, and reduce stages"
    >
      <defs>
        <marker id="fp01PipeArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      <rect x="18" y="20" width="764" height="180" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x="400" y="45" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--text)">
        Function Pipeline: Data Flows Left-to-Right Through Single-Purpose Stages
      </text>

      {/* Input */}
      <rect x="34" y="82" width="122" height="58" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="95" y="106" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">
        [1, 2, 3, 4]
      </text>
      <text x="95" y="126" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Raw input list
      </text>

      <line x1="156" y1="111" x2="188" y2="111" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#fp01PipeArr)" />

      {/* filter */}
      <rect x="192" y="76" width="136" height="70" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.8" />
      <text x="260" y="101" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--teal)">
        filter(isEven)
      </text>
      <text x="260" y="120" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        keeps matching items
      </text>
      <text x="260" y="136" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--teal)">
        -&gt; [2, 4]
      </text>

      <line x1="328" y1="111" x2="360" y2="111" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#fp01PipeArr)" />

      {/* map */}
      <rect x="364" y="76" width="136" height="70" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="432" y="101" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">
        map(x =&gt; x * x)
      </text>
      <text x="432" y="120" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        transforms each item
      </text>
      <text x="432" y="136" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--accent)">
        -&gt; [4, 16]
      </text>

      <line x1="500" y1="111" x2="532" y2="111" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#fp01PipeArr)" />

      {/* sum / reduce */}
      <rect x="536" y="76" width="130" height="70" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="601" y="101" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--purple)">
        sum (fold)
      </text>
      <text x="601" y="120" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        collapses to 1 value
      </text>
      <text x="601" y="136" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--purple)">
        -&gt; 20
      </text>

      <line x1="666" y1="111" x2="694" y2="111" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#fp01PipeArr)" />

      {/* Output */}
      <rect x="698" y="88" width="66" height="46" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.8" />
      <text x="731" y="116" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--ok)">
        20
      </text>

      <text x="400" y="178" textAnchor="middle" fontSize="11" fill="var(--text-muted)">
        No intermediate variable names needed: compare sum(map(square, filter(isEven, xs))) — nested inside-out — vs. xs |&gt; filter |&gt; map |&gt; sum
      </text>
    </svg>
  );
}

function CurryingBoxSvg() {
  return (
    <svg
      viewBox="0 0 800 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between an uncurried 2-argument function taking a tuple and a curried function returning a specialized closure"
    >
      <defs>
        <marker id="fp01CurryArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--purple)" />
        </marker>
      </defs>

      {/* Uncurried */}
      <rect x="20" y="20" width="350" height="184" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.3" />
      <text x="195" y="46" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--text)">
        Uncurried: (Int, Int) -&gt; Int
      </text>
      <rect x="44" y="88" width="90" height="46" rx="7" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="89" y="115" textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--text)">
        (rate, amt)
      </text>
      <line x1="134" y1="111" x2="162" y2="111" stroke="var(--purple)" strokeWidth="2" markerEnd="url(#fp01CurryArr)" />
      <rect x="166" y="86" width="92" height="50" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="212" y="116" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">
        tax(r, a)
      </text>
      <line x1="258" y1="111" x2="286" y2="111" stroke="var(--purple)" strokeWidth="2" markerEnd="url(#fp01CurryArr)" />
      <rect x="290" y="88" width="58" height="46" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="319" y="116" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">
        Int
      </text>
      <text x="195" y="172" textAnchor="middle" fontSize="10.8" fill="var(--text-muted)">
        Requires both arguments at the exact same moment.
      </text>

      {/* Curried */}
      <rect x="404" y="20" width="376" height="184" rx="10" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="592" y="46" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--purple)">
        Curried: Int -&gt; (Int -&gt; Int)
      </text>
      <rect x="424" y="88" width="58" height="46" rx="7" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="453" y="116" textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--text)">
        rate
      </text>
      <line x1="482" y1="111" x2="506" y2="111" stroke="var(--purple)" strokeWidth="2" markerEnd="url(#fp01CurryArr)" />
      <rect x="510" y="82" width="102" height="58" rx="8" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.8" />
      <text x="561" y="107" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--purple)">
        fn(amt)
      </text>
      <text x="561" y="125" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        captures rate
      </text>
      <line x1="612" y1="111" x2="636" y2="111" stroke="var(--purple)" strokeWidth="2" markerEnd="url(#fp01CurryArr)" />
      <rect x="640" y="88" width="58" height="46" rx="7" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="669" y="116" textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--text)">
        amt
      </text>
      <line x1="698" y1="111" x2="718" y2="111" stroke="var(--purple)" strokeWidth="2" markerEnd="url(#fp01CurryArr)" />
      <rect x="722" y="88" width="42" height="46" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="743" y="116" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">
        Int
      </text>
      <text x="592" y="172" textAnchor="middle" fontSize="10.8" fill="var(--text-muted)">
        Supply rate once to create a reusable specialized function!
      </text>
    </svg>
  );
}

export const higherOrderCurryingTopic: Topic = {
  id: 'higher-order-currying-pipelines',
  number: '1.2',
  title: 'Higher-Order Functions, Currying & Pipelines',
  summary:
    'Treating functions as ordinary values lets you parameterize behavior (map, filter, compose), specialize multi-argument functions one parameter at a time (currying), and build readable left-to-right pipelines.',
  status: 'ready',
  sections: [
    {
      id: 'sec-fp01-hof-currying',
      number: '1.2.1',
      title: 'Functions as Values, Currying & Partial Application',
      depth: 'mechanism',
      summary:
        'From first-class functions to the curry isomorphism, partial application, and left-to-right pipeline design.',
      terms: [
        'First-class function',
        'Higher-order function',
        'Currying',
        'Partial application',
        'Function composition',
        'Point-free style',
      ],
      slides: [
        {
          id: 'fp01-s8-hof-primer',
          title: 'First-Class & Higher-Order Functions (Plain-English Primer)',
          subtitle: 'Once a function can be passed in a variable just like an integer, loops become reusable verbs.',
          tag: 'Primer',
          fragments: 2,
          takeaway: 'A higher-order function abstracts the control-flow skeleton once and lets callers plug in the varying behavior.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-2" style={{ gap: '0.7rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--accent)' }}>First-Class Value</div>
                  <p style={{ margin: 0, fontSize: '0.83rem', lineHeight: 1.5 }}>
                    You can store a function in a variable, put it inside a list, pass it as an argument to another function,
                    or return a brand-new function as a result.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>Higher-Order Function (HOF)</div>
                  <p style={{ margin: 0, fontSize: '0.83rem', lineHeight: 1.5 }}>
                    Any function that <strong>takes a function as an argument</strong> and/or <strong>returns a function</strong>.
                    Examples: <code className="mono">map</code>, <code className="mono">filter</code>, <code className="mono">sortBy</code>,{' '}
                    <code className="mono">retry</code>, and <code className="mono">compose</code>.
                  </p>
                </div>
              </div>

              <Fragment index={1}>
                <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                  <div className="panel-box-title">Why HOFs Replace Copy-Pasted Loops</div>
                  <pre className="mono" style={{ margin: 0, fontSize: '0.79rem', lineHeight: 1.55, overflowX: 'auto' }}>{`// Instead of writing a new for-loop for every transformation:
doubleAll(xs)  = map(x => x * 2, xs)
namesOf(users) = map(u => u.name, users)
active(users)  = filter(u => u.isActive, users)`}</pre>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box" style={{ borderColor: 'var(--teal-border)', background: 'var(--teal-soft)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>Closure = Function + Captured Environment</div>
                  <p style={{ margin: 0, fontSize: '0.83rem', lineHeight: 1.5 }}>
                    When <code className="mono">makeAdder(n)</code> returns <code className="mono">x =&gt; x + n</code>, the returned
                    function remembers <code className="mono">n</code> in a hidden environment record called a <strong>closure</strong>.
                    With immutable values, closures behave just like frozen mathematical constants.
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Every experienced programmer has written the same <code className="mono">for</code>-loop skeleton hundreds of times:
                create an empty output list, iterate index <code className="mono">i</code>, transform or test element{' '}
                <code className="mono">xs[i]</code>, push to the output list, return it.
              </p>
              <p>
                Higher-order functions factor out the <strong>boring loop wiring</strong> once and let you name the{' '}
                <strong>domain rule</strong> cleanly. That reduces off-by-one bugs and makes the reader immediately see <em>intent</em>
                (<code className="mono">filter</code> vs. <code className="mono">map</code> vs. <code className="mono">fold</code>)
                without simulating loop indices in their head.
              </p>
            </div>
          ),
        },
        {
          id: 'fp01-s9-currying-diagram',
          title: 'Currying vs. Partial Application: One Argument at a Time',
          subtitle: 'Right-associativity of the function arrow makes multi-arg functions naturally composable.',
          tag: 'Visual Diagram',
          takeaway: 'Currying transforms a tuple-taking function into a chain of 1-arg functions; partial application supplies fewer than all arguments.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <CurryingBoxSvg />
              <div className="panel-box" style={{ background: 'var(--bg-elevated)' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                  <MathFormula tex="(A \times B \to C) \;\cong\; (A \to (B \to C))" />
                </div>
                <div style={{ fontSize: '0.79rem', color: 'var(--text-muted)', textAlign: 'center', marginTop: '0.35rem' }}>
                  Here <strong>A, B</strong> are input types, <strong>C</strong> is the output type,{' '}
                  <strong>A × B</strong> is a pair/tuple, and <strong>≅</strong> means lossless one-to-one conversion (the Curry-Uncurry isomorphism).
                </div>
              </div>
            </div>
          ),
          notes: (
            <div>
              <p>
                People often mix up two closely related terms. Here is the crisp distinction:
              </p>
              <ul>
                <li><strong>Currying</strong> (named after Haskell Curry) is a <em>shape transformation</em>: turning <code className="mono">(a, b) =&gt; c</code> into <code className="mono">a =&gt; b =&gt; c</code>.</li>
                <li><strong>Partial application</strong> is the <em>act of calling</em> a function with only some of its arguments, e.g., <code className="mono">add10 = add(10)</code>, getting back a new function waiting for the rest.</li>
              </ul>
              <p>
                Because of currying, putting the <strong>configuration/callback argument first</strong> and the <strong>data argument last</strong>{' '}
                (like <code className="mono">map(fn)(list)</code>) lets you snap functions together cleanly into pipelines!
              </p>
            </div>
          ),
        },
        {
          id: 'fp01-s10-pipelines-diagram',
          title: 'Pipelines & Function Composition: Reading Code Like Prose',
          subtitle: 'Compare deeply nested inside-out calls with flat left-to-right data flow.',
          tag: 'Pipelines',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <PipelineDiagramSvg />
              <div className="lab-grid-2" style={{ gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Composition (right-to-left math)</div>
                  <div style={{ fontSize: '0.82rem', marginBottom: '0.25rem' }}>
                    <MathFormula tex="(g \circ f)(x) = g(f(x))" />
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    <strong>f</strong> runs first on x, then <strong>g</strong> runs on the result. In Haskell this operator is a dot (<code className="mono">g . f</code>).
                  </div>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Forward Pipe (left-to-right code)</div>
                  <div className="mono" style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--accent)', marginBottom: '0.25rem' }}>
                    x |&gt; f |&gt; g  ===  g(f(x))
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    Built into Elixir, F#, OCaml, Elm, Gleam, and R (<code className="mono">|&gt;</code>); keeps data flow in reading order.
                  </div>
                </div>
              </div>
            </div>
          ),
          notes: (
            <div>
              <p>
                With <code className="mono">sum(map(square, filter(isEven, xs)))</code>, your eyes have to jump to the far right to find
                <code className="mono">xs</code>, then read backwards from inside to outside. With a forward pipe{' '}
                <code className="mono">xs |&gt; filter(isEven) |&gt; map(square) |&gt; sum</code>, every stage sits on its own clean line in
                the exact order data travels at runtime.
              </p>
              <p>
                <strong>Point-free style</strong> omits the trailing parameter (<code className="mono">process = filter(isEven) |&gt; map(square)</code>).
                Use it when it makes a pipeline read like a crisp recipe — never when it hides meaning behind cryptic operator soup!
              </p>
            </div>
          ),
        },
        {
          id: 'fp01-s11-code-walkthrough',
          title: 'Worked Code: Pure Pipelines in Rust & Python',
          subtitle: 'Step through closures, partial application, and iterator pipelines without mutating input data.',
          tag: 'Code Walkthrough',
          visual: (
            <CodeWalkthrough
              title="Curried Discount Pipeline (Python)"
              filename="pricing_pipeline.py"
              language="python"
              code={`from typing import Callable

def apply_rate(rate: float) -> Callable[[float], float]:
    # Pure closure: captures immutable float \`rate\`
    return lambda price: round(price * (1.0 - rate), 2)

def compose(g: Callable, f: Callable) -> Callable:
    return lambda x: g(f(x))

member_discount = apply_rate(0.15)     # partial application
loyalty_bonus   = apply_rate(0.05)
checkout_price  = compose(loyalty_bonus, member_discount)

cart = [100.0, 250.0, 40.0]
final_prices = [checkout_price(p) for p in cart if p >= 50.0]
# final_prices == [80.75, 201.88], cart is untouched!`}
              steps={[
                {
                  title: 'Define a curried builder',
                  lines: [3, 4, 5],
                  tag: 'Currying',
                  explanation:
                    'apply_rate takes a single float rate and returns a brand-new function expecting price. Because Python floats are immutable, the captured rate inside the lambda can never drift later.',
                },
                {
                  title: 'Generic composition combinator',
                  lines: [7, 8],
                  tag: 'HOF',
                  explanation:
                    'compose takes two unary functions g and f and returns a single combined function x -> g(f(x)). Note that f runs first, then g.',
                },
                {
                  title: 'Specialize reusable rules',
                  lines: [10, 11, 12],
                  tag: 'Partial App',
                  explanation:
                    'Instead of passing (0.15, 0.05, price) everywhere, we build named domain concepts: member_discount, loyalty_bonus, and checkout_price.',
                },
                {
                  title: 'Run pipeline over immutable snapshot',
                  lines: [14, 15, 16],
                  tag: 'Pipeline',
                  explanation:
                    'The comprehension filters prices >= 50.0 and maps checkout_price in one pass. Item 40.0 is skipped cleanly; cart remains [100.0, 250.0, 40.0].',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Notice a subtle Python pitfall to watch for in real production code: <strong>late-binding loop closures</strong>.
                If you write <code className="mono">[lambda x: x + i for i in range(3)]</code> in Python, all three lambdas capture the
                <em>same mutable loop variable</em> <code className="mono">i</code> and evaluate to <code className="mono">x + 2</code>!
                Passing <code className="mono">i</code> into a builder function like <code className="mono">apply_rate(rate)</code> gives each
                closure its own immutable parameter binding and completely avoids the bug.
              </p>
            </div>
          ),
        },
        {
          id: 'fp01-s12-trace-closure',
          title: 'State Trace: Evaluating compose(loyalty_bonus, member_discount)(100.0)',
          subtitle: 'Watch the call stack and closure bindings evolve step-by-step.',
          tag: 'Execution Trace',
          visual: (
            <StateTrace
              title="Pipeline Evaluation Trace on price = 100.0"
              columns={['Binding / Frame', 'Current Value', 'Change']}
              steps={[
                {
                  label: 'Create closures',
                  summary: 'Both specialized functions are constructed with immutable captured rates.',
                  status: 'normal',
                  state: {
                    'member_discount.rate': '0.15 (frozen)',
                    'loyalty_bonus.rate': '0.05 (frozen)',
                    'input price': '100.0',
                    'stage output': '(pending)',
                  },
                },
                {
                  label: 'Apply inner f',
                  summary: 'compose runs member_discount(100.0) first.',
                  status: 'normal',
                  state: {
                    'member_discount.rate': '0.15 (frozen)',
                    'loyalty_bonus.rate': '0.05 (frozen)',
                    'input price': '100.0',
                    'stage output': '85.0 (100.0 * 0.85)',
                  },
                },
                {
                  label: 'Apply outer g',
                  summary: 'compose feeds 85.0 straight into loyalty_bonus.',
                  status: 'ok',
                  state: {
                    'member_discount.rate': '0.15 (frozen)',
                    'loyalty_bonus.rate': '0.05 (frozen)',
                    'input price': '100.0',
                    'stage output': '80.75 (85.0 * 0.95)',
                  },
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Verify the arithmetic by hand! <code className="mono">100 × (1 − 0.15) = 85.00</code>, then{' '}
                <code className="mono">85 × (1 − 0.05) = 85 − 4.25 = 80.75</code>. Notice also that multiplying by{' '}
                <code className="mono">0.85</code> and <code className="mono">0.95</code> is commutative if you skip intermediate rounding —
                another algebraic property you only notice cleanly when pricing rules are pure functions.
              </p>
            </div>
          ),
        },
        {
          id: 'fp01-s13-tradeoffs-check',
          title: 'Production Internals: Closure Overhead, Arity & Check',
          subtitle: 'When compilers erase closure allocations completely — and when they cannot.',
          tag: 'Internals & Check',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetricChart
                title="Relative Per-Element Cost: Processing 1M Floats (Illustrative)"
                defaultScale="linear"
                items={[
                  {
                    label: 'Fused Rust / GHC loop (inlined HOF)',
                    sublabel: 'zero closure allocation, SIMD auto-vectorized',
                    value: 1,
                    displayValue: '1.0x (~0.8 ms)',
                    tone: 'ok',
                  },
                  {
                    label: 'Unfused 3-pass immutable arrays',
                    sublabel: 'allocates 2 intermediate heap arrays, GC pressure',
                    value: 6.5,
                    displayValue: '6.5x (~5.2 ms)',
                    tone: 'warn',
                  },
                  {
                    label: 'Dynamic closure per element (no inline)',
                    sublabel: 'indirect branch + heap closure record per call',
                    value: 14,
                    displayValue: '14x (~11 ms)',
                    tone: 'danger',
                  },
                ]}
                footnote="Illustrative comparison showing why compiler inlining/fusion (and lazy iterators in Rust/Java/Python) matter on hot paths."
              />

              <CheckQuestion
                prompt="In curried form, what is the type of a function add = a => b => a + b after you evaluate add(7)?"
                scenario="Given add : Int -> (Int -> Int)"
                options={[
                  { id: 'a', label: 'Int — it computes 7 + 0 by default' },
                  { id: 'b', label: '(Int, Int) -> Int — it still expects a tuple' },
                  { id: 'c', label: 'Int -> Int — a specialized function waiting for b' },
                  { id: 'd', label: 'Unit — nothing is returned until both arguments arrive' },
                ]}
                correctId="c"
                explanation="Function arrows associate to the right: Int -> (Int -> Int). Supplying the first Int (7) consumes the outer arrow and returns a closure of type Int -> Int that adds 7 to whatever b you pass next."
              />

              <Callout kind="production" title="Staff Triage: Beware Hidden Allocation in Hot Pipelines">
                In JavaScript/TypeScript, chaining <code>arr.filter(...).map(...).map(...)</code> eagerly allocates a brand-new array
                at every dot! On 100k-row hot paths in Node/browser workers, switch to lazy iterators (ES2025 Iterator Helpers{' '}
                <code>arr.values().filter(...).map(...).toArray()</code>) or Rust <code>.iter().filter(...).map(...)</code> so every
                element flows through CPU registers with zero intermediate heap arrays.
              </Callout>
            </div>
          ),
          notes: (
            <div>
              <p>
                A huge misconception is "FP pipelines are inherently slow." In reality, <strong>source-level purity enables the fastest
                compiled loops</strong>. Rust iterators compile <code className="mono">.filter().map().sum()</code> into the exact same
                tight machine-code loop as hand-written C — often faster because bounds checks vanish. The slowdown only happens when an
                eager runtime (like classic JS arrays) materializes a full intermediate array between every pipeline stage.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
