import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  StateTrace,
} from '@/primitives';
import { MonadKleisliStackLab } from './labs/MonadKleisliStackLab';

function FunctorVsMonadSvg() {
  return (
    <svg
      viewBox="0 0 800 250"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Functor map, Applicative ap, and Monad bind showing how bind flattens nested M(M(b)) contexts"
    >
      {/* Row 1: Functor fmap */}
      <rect x="20" y="16" width="150" height="58" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="95" y="40" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text)">Functor (fmap)</text>
      <text x="95" y="59" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">a -&gt; b</text>

      <line x1="170" y1="45" x2="215" y2="45" stroke="var(--text-faint)" strokeWidth="1.5" />
      <polygon points="215,40 226,45 215,50" fill="var(--text-faint)" />

      <rect x="230" y="16" width="170" height="58" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="315" y="41" textAnchor="middle" fontSize="12" fontFamily="var(--font-mono)" fill="var(--accent)">M a</text>
      <text x="315" y="59" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">one wrapped value</text>

      <line x1="400" y1="45" x2="450" y2="45" stroke="var(--accent)" strokeWidth="1.5" />
      <polygon points="450,40 461,45 450,50" fill="var(--accent)" />

      <rect x="466" y="16" width="314" height="58" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="623" y="41" textAnchor="middle" fontSize="12" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">M b</text>
      <text x="623" y="59" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">cannot add a new failure or dependency</text>

      {/* Row 2: What happens if you fmap a -> M b */}
      <rect x="20" y="96" width="150" height="58" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="95" y="120" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--warn)">fmap Trap</text>
      <text x="95" y="139" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">a -&gt; M b</text>

      <line x1="170" y1="125" x2="215" y2="125" stroke="var(--text-faint)" strokeWidth="1.5" />
      <polygon points="215,120 226,125 215,130" fill="var(--text-faint)" />

      <rect x="230" y="96" width="170" height="58" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="315" y="121" textAnchor="middle" fontSize="12" fontFamily="var(--font-mono)" fill="var(--accent)">M a</text>
      <text x="315" y="139" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">step 1 output</text>

      <line x1="400" y1="125" x2="450" y2="125" stroke="var(--warn)" strokeWidth="1.5" />
      <polygon points="450,120 461,125 450,130" fill="var(--warn)" />

      <rect x="466" y="96" width="314" height="58" rx="8" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="623" y="121" textAnchor="middle" fontSize="12" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--warn)">M (M b)</text>
      <text x="623" y="139" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">nested boxes grow on every step!</text>

      {/* Row 3: Monad bind */}
      <rect x="20" y="176" width="150" height="58" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="95" y="200" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--purple)">Monad (bind)</text>
      <text x="95" y="219" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-muted)">join . fmap f</text>

      <line x1="170" y1="205" x2="215" y2="205" stroke="var(--purple)" strokeWidth="1.5" />
      <polygon points="215,200 226,205 215,210" fill="var(--purple)" />

      <rect x="230" y="176" width="170" height="58" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="315" y="201" textAnchor="middle" fontSize="12" fontFamily="var(--font-mono)" fill="var(--purple)">M (M b)</text>
      <text x="315" y="219" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">collapsed by join</text>

      <line x1="400" y1="205" x2="450" y2="205" stroke="var(--ok)" strokeWidth="1.5" />
      <polygon points="450,200 461,205 450,210" fill="var(--ok)" />

      <rect x="466" y="176" width="314" height="58" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="623" y="201" textAnchor="middle" fontSize="12" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--ok)">M b</text>
      <text x="623" y="219" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">single flat layer ready for next step</text>
    </svg>
  );
}

function KleisliFishSvg() {
  return (
    <svg
      viewBox="0 0 800 170"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 800, margin: '0 auto' }}
      role="img"
      aria-label="Kleisli arrow composition chaining parseId, lookupUser, and loadEmail into a single arrow from String to M Email"
    >
      <rect x="20" y="34" width="170" height="68" rx="8" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="105" y="61" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--accent)">parseId</text>
      <text x="105" y="82" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">String -&gt; M Int</text>

      <text x="220" y="73" textAnchor="middle" fontSize="15" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">&gt;=&gt;</text>

      <rect x="250" y="34" width="180" height="68" rx="8" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="340" y="61" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--purple)">lookupUser</text>
      <text x="340" y="82" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Int -&gt; M User</text>

      <text x="460" y="73" textAnchor="middle" fontSize="15" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">&gt;=&gt;</text>

      <rect x="490" y="34" width="180" height="68" rx="8" fill="var(--teal-soft)" stroke="var(--teal-border)" strokeWidth="1.5" />
      <text x="580" y="61" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--teal)">loadEmail</text>
      <text x="580" y="82" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">User -&gt; M Email</text>

      <line x1="670" y1="68" x2="705" y2="68" stroke="var(--ok)" strokeWidth="2" />
      <polygon points="705,63 716,68 705,73" fill="var(--ok)" />

      <rect x="720" y="42" width="66" height="52" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="753" y="72" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">M Email</text>

      <rect x="100" y="122" width="600" height="34" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" strokeWidth="1" />
      <text x="400" y="143" textAnchor="middle" fontSize="11.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        (f &gt;=&gt; g) x  =  f x &gt;&gt;= g      |      Identity arrow: pure :: a -&gt; M a
      </text>
    </svg>
  );
}

export const monadsAndKleisliTopic: Topic = {
  id: 'monads-and-kleisli',
  number: '6.1',
  title: 'Monads, Kleisli Composition & Everyday Contexts',
  summary:
    'Why data-dependent sequential steps break Functor and Applicative, how bind/flatMap flattens nested contexts, the three Monad laws, and hands-on mental models for Maybe, Either, Reader, State, and do-notation.',
  status: 'ready',
  sections: [
    {
      id: 'sec-6-1-1-why-monad',
      number: '6.1.1',
      title: 'Why Sequencing Effects Needs Monad',
      depth: 'concept',
      summary:
        'Start from the nested null-check pyramid, define M a, pure, bind, and join in plain English, visualize why fmap nests boxes, and hand-trace a three-step user email pipeline.',
      terms: ['Monad', 'bind', 'flatMap', 'join', 'pure', 'return', 'effect context'],
      slides: [
        {
          id: 's-6-1-1-motivation',
          title: 'The Pyramid of Doom & Plain-English Vocabulary Primer',
          subtitle: 'When Step 2 needs the value produced by Step 1, you need a way to chain fallible or contextual functions cleanly.',
          fragments: 2,
          takeaway: 'A Monad is just a context M with a way to wrap a plain value (pure) and a way to chain dependent steps without nesting boxes (bind/flatMap).',
          visual: (
            <div style={{ display: 'grid', gap: 12 }}>
              <Fragment index={1}>
                <div className="panel-box">
                  <div className="panel-box-title">Motivating Problem: Dependent Steps That Can Fail</div>
                  <p style={{ margin: 0, fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Suppose you want to turn a raw URL string into an email address: first parse an integer ID,
                    then query the user table, then read their verified email. Step 2 cannot run until Step 1
                    succeeds and hands over the parsed ID. Without an abstraction, every caller ends up writing
                    deeply nested <code>if (res != null)</code> pyramids that hide the happy path.
                  </p>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Context &amp; Wrapping</div>
                    <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, lineHeight: 1.6 }}>
                      <li><strong>Context (<code>M a</code>):</strong> a computation returning an <code>a</code> with extra meaning (might be missing, carry an error, read config, or update state).</li>
                      <li><strong><code>pure</code> / <code>return</code>:</strong> puts a plain value <code>a</code> into a minimal context <code>M a</code> with no extra effect.</li>
                    </ul>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Chaining &amp; Flattening</div>
                    <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, lineHeight: 1.6 }}>
                      <li><strong><code>bind</code> (<code>&gt;&gt;=</code>, <code>flatMap</code>):</strong> feeds the unwrapped <code>a</code> inside <code>M a</code> into <code>a -&gt; M b</code> and returns one flat <code>M b</code>.</li>
                      <li><strong><code>join</code> (<code>flatten</code>):</strong> collapses two identical layers <code>M (M b)</code> into a single <code>M b</code>.</li>
                    </ul>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Forget category-theory slogans for a moment. Start with the everyday coding problem: you have three
                ordinary-looking functions, except each one can fail or carry extra context (like a config object or
                a state counter).
              </p>
              <p>
                <strong>Functor</strong> lets you transform the value inside a box using a plain function{' '}
                <code>a -&gt; b</code>. <strong>Applicative</strong> lets you combine independent boxes whose shapes
                are known up front. Neither one lets Step 2 inspect Step 1&apos;s output and decide whether to run,
                fail, or branch.
              </p>
              <p>
                That exact missing piece is <strong>bind</strong> (spelled <code>&gt;&gt;=</code> in Haskell,{' '}
                <code>flatMap</code> in Scala/Rust/JS, and <code>and_then</code> in Rust <code>Option</code>/
                <code>Result</code>). You can read the whole chapter knowing only the four terms on this slide.
              </p>
            </div>
          ),
        },
        {
          id: 's-6-1-1-diagram',
          title: 'Visualizing Why bind Equals join After fmap',
          subtitle: 'Every dependent step adds a new context layer; Monad keeps the stack flat at depth 1.',
          visual: <FunctorVsMonadSvg />,
          notes: (
            <div>
              <p>
                Walk top to bottom across the three rows of the diagram:
              </p>
              <ol>
                <li>
                  <strong>Top row (Functor):</strong> A plain function <code>a -&gt; b</code> touches only the value
                  inside <code>M a</code>. One layer in, one layer out.
                </li>
                <li>
                  <strong>Middle row (the trap):</strong> If you pass a context-producing function{' '}
                  <code>a -&gt; M b</code> to <code>fmap</code>, it faithfully wraps a second box inside the first,
                  leaving you with <code>M (M b)</code>. Three steps give <code>M (M (M d))</code>!
                </li>
                <li>
                  <strong>Bottom row (Monad):</strong> <code>bind</code> simply runs <code>fmap</code> and then calls{' '}
                  <code>join</code> to fuse the two layers into one <code>M b</code>. For <code>Maybe</code>,{' '}
                  <code>Just Nothing</code> flattens to <code>Nothing</code>; for lists, <code>[[1, 2], [3]]</code>
                  flattens to <code>[1, 2, 3]</code>.
                </li>
              </ol>
            </div>
          ),
        },
        {
          id: 's-6-1-1-worked',
          title: 'Worked Example: Hand-Tracing a Maybe Pipeline',
          subtitle: 'Trace both a happy input ("42") and a failing input ("abc") through three chained binds.',
          visual: (
            <StateTrace
              title="Tracing parseId >=> lookupUser >=> loadEmail on Maybe"
              columns={['Stage / Value', 'Current Value', 'Note']}
              steps={[
                {
                  label: 'Input 1: "42"',
                  summary: 'Start with raw URL segment "42" (User 42 exists with verified email ada@lab.dev).',
                  status: 'normal',
                  state: {
                    input: '"42"',
                    step1_parseId: 'pending',
                    step2_lookupUser: 'pending',
                    step3_loadEmail: 'pending',
                  },
                },
                {
                  label: 'After parseId("42")',
                  summary: 'parseId succeeds and wraps 42 inside Just(42).',
                  status: 'ok',
                  state: {
                    input: '"42"',
                    step1_parseId: 'Just(42)',
                    step2_lookupUser: 'receives 42',
                    step3_loadEmail: 'pending',
                  },
                },
                {
                  label: 'After lookupUser(42)',
                  summary: 'bind unwraps 42, calls lookupUser(42), gets Just(User("Ada")).',
                  status: 'ok',
                  state: {
                    input: '"42"',
                    step1_parseId: 'Just(42)',
                    step2_lookupUser: 'Just(Ada)',
                    step3_loadEmail: 'receives Ada',
                  },
                },
                {
                  label: 'After loadEmail(Ada)',
                  summary: 'Pipeline completes with a single flat Just("ada@lab.dev").',
                  status: 'ok',
                  state: {
                    input: '"42"',
                    step1_parseId: 'Just(42)',
                    step2_lookupUser: 'Just(Ada)',
                    step3_loadEmail: 'Just("ada@lab.dev")',
                  },
                },
                {
                  label: 'Input 2: "abc" (failure)',
                  summary: 'parseId("abc") returns Nothing. Both remaining binds skip their callbacks and forward Nothing.',
                  status: 'fault',
                  state: {
                    input: '"abc"',
                    step1_parseId: 'Nothing',
                    step2_lookupUser: 'SKIPPED -> Nothing',
                    step3_loadEmail: 'SKIPPED -> Nothing',
                  },
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Notice how <code>bind</code> completely hides the branching logic inside the type&apos;s definition:
              </p>
              <p>
                <code>Nothing &gt;&gt;= _ = Nothing</code> and <code>Just x &gt;&gt;= f = f x</code>.
              </p>
              <p>
                When Step 1 fails on <code>&quot;abc&quot;</code>, Steps 2 and 3 are never even called — no null
                pointer dereference, no wasted database query, and no nested <code>if</code> statements in business logic.
              </p>
            </div>
          ),
        },
        {
          id: 's-6-1-1-check',
          title: 'Quick Check: fmap vs. bind',
          subtitle: 'Verify the exact type difference before moving to Kleisli composition.',
          visual: (
            <CheckQuestion
              prompt="You have a value of type Maybe Int and a function lookupUser :: Int -> Maybe User. What is the type of fmap lookupUser (Just 42)?"
              options={[
                { id: 'a', label: 'Maybe User', detail: 'Automatically flattened by fmap.' },
                { id: 'b', label: 'Maybe (Maybe User)', detail: 'Functor wraps the result without flattening.' },
                { id: 'c', label: 'User', detail: 'Unwraps the value directly.' },
                { id: 'd', label: 'Either String User', detail: 'Promotes failure to an error message.' },
              ]}
              correctId="b"
              explanation="fmap has type (a -> b) -> M a -> M b. Substituting b = Maybe User produces Maybe (Maybe User). You need bind (>>=) or join to collapse the two Maybe layers into Maybe User."
            />
          ),
          notes: (
            <p>
              Whenever you see double wrappers like <code>Option&lt;Option&lt;T&gt;&gt;</code>,{' '}
              <code>Promise&lt;Promise&lt;T&gt;&gt;</code>, or <code>List&lt;List&lt;T&gt;&gt;</code>, you probably
              called <code>map</code> where you meant <code>flatMap</code> / <code>bind</code>.
            </p>
          ),
        },
      ],
    },
    {
      id: 'sec-6-1-2-kleisli-laws',
      number: '6.1.2',
      title: 'Kleisli Composition & the Three Monad Laws',
      depth: 'mechanism',
      summary:
        'Compose effectful arrows directly with the fish operator (>=>), derive all three Monad laws step-by-step, and see a concrete counterexample where a broken bind violates refactoring safety.',
      terms: ['Kleisli arrow', 'fish operator', 'Left Identity', 'Right Identity', 'Associativity'],
      slides: [
        {
          id: 's-6-1-2-kleisli',
          title: 'Kleisli Arrows: Function Composition for Effectful Steps',
          subtitle: 'Normal composition (g . f) breaks when outputs are wrapped in M. The Kleisli fish operator (>=>) fixes it.',
          visual: <KleisliFishSvg />,
          notes: (
            <div>
              <p>
                A <strong>Kleisli arrow</strong> is simply any function of shape <code>a -&gt; M b</code>. You cannot
                glue <code>parseId :: String -&gt; M Int</code> and <code>lookupUser :: Int -&gt; M User</code> with
                plain composition because the first returns <code>M Int</code> while the second expects a bare{' '}
                <code>Int</code>.
              </p>
              <p>
                The fish operator <code>(&gt;=&gt;)</code> bridges the gap by running <code>f x</code> and piping its
                unwrapped value into <code>g</code> via <code>bind</code>. Together with the identity arrow{' '}
                <code>pure :: a -&gt; M a</code>, Kleisli arrows form a genuine category — which is the cleanest way
                to remember the three Monad laws!
              </p>
            </div>
          ),
        },
        {
          id: 's-6-1-2-laws',
          title: 'Formal Definition: The Three Monad Laws',
          subtitle: 'Every variable defined inline: x is a plain value, m is a wrapped M a, and f, g are Kleisli arrows.',
          visual: (
            <Derivation
              title="The Three Monad Laws (Bind Form & Kleisli Form)"
              revealAllByDefault={false}
              steps={[
                {
                  label: '1. Left Identity',
                  tex: '\\text{pure}(x) \\gg\\!= f \\;\\equiv\\; f(x) \\qquad (\\text{pure} >=> f \\equiv f)',
                  note: 'Here x :: a is a plain value and f :: a -> M b. Wrapping x in a trivial context and immediately feeding it to f must equal calling f(x) directly.',
                },
                {
                  label: '2. Right Identity',
                  tex: 'm \\gg\\!= \\text{pure} \\;\\equiv\\; m \\qquad (f >=> \\text{pure} \\equiv f)',
                  note: 'Here m :: M a is any monadic value. Unwrapping m just to re-wrap its value with pure must change nothing.',
                },
                {
                  label: '3. Associativity',
                  tex: '(m \\gg\\!= f) \\gg\\!= g \\;\\equiv\\; m \\gg\\!= (\\lambda x.\\, f(x) \\gg\\!= g)',
                  note: 'Here f :: a -> M b and g :: b -> M c. Grouping steps on the left vs. nesting them on the right must behave identically (just like (a + b) + c = a + (b + c)).',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Why should working engineers care about these three equations? Because <strong>compiler desugaring and
                human refactoring rely on them silently</strong>.
              </p>
              <p>
                When you extract two lines of a <code>do</code>-block (or <code>async/await</code> / Scala{' '}
                <code>for</code>-comprehension) into a helper function, you are applying Associativity. When you delete
                a redundant <code>return x</code> line, you are applying Left or Right Identity.
              </p>
            </div>
          ),
        },
        {
          id: 's-6-1-2-pitfall',
          title: 'What Goes Wrong When a Type Breaks the Monad Laws',
          subtitle: 'Adding a hidden side effect inside bind makes refactoring change program behavior.',
          visual: (
            <div style={{ display: 'grid', gap: 12 }}>
              <CodeWalkthrough
                title="A Broken Logging/Tick Monad (Violates Left & Right Identity)"
                filename="broken_monad.py"
                language="python"
                code={`def pure(x):
    return (x, 0)  # 0 ticks recorded

def bad_bind(m, f):
    val, ticks1 = m
    next_val, ticks2 = f(val)
    return (next_val, ticks1 + ticks2 + 1)  # BUG: hidden +1 tick!

f = lambda x: (x + 3, 1)
assert bad_bind(pure(5), f) == (8, 2)  # NOT equal to f(5) == (8, 1)!`}
                steps={[
                  {
                    title: 'Minimal pure wrapper',
                    lines: [1, 2],
                    explanation: 'pure(x) wraps x with 0 ticks, claiming to introduce no effect.',
                  },
                  {
                    title: 'Hidden work inside bind',
                    lines: [4, 7],
                    explanation: 'Adding +1 inside bind means the mere act of chaining changes the observable result.',
                  },
                  {
                    title: 'Left Identity fails',
                    lines: [9, 10],
                    explanation: 'pure(5) >>= f gives 2 ticks while f(5) gives 1 tick. Refactoring breaks metrics!',
                  },
                ]}
              />
              <Callout kind="pitfall" title="Real-World Law Violation: JavaScript Promise.then">
                JavaScript <code>Promise</code> auto-flattens thenables recursively, so you cannot represent a nested{' '}
                <code>Promise&lt;Promise&lt;T&gt;&gt;</code>. That ergonomics shortcut violates parametricity and
                breaks strict associativity when libraries wrap generic promises.
              </Callout>
            </div>
          ),
          notes: (
            <p>
              You can test this exact broken bind interactively inside the <strong>Monad Law Verifier</strong> tab of
              the lab in the next section. Watch all three laws flip from <code>HOLDS</code> to <code>VIOLATED</code>{' '}
              the moment a single hidden <code>+1</code> sneaks into <code>bind</code>.
            </p>
          ),
        },
        {
          id: 's-6-1-2-check',
          title: 'Quick Check: Which Law Protects Refactoring?',
          subtitle: 'Identify the law that lets you extract helper functions cleanly.',
          visual: (
            <CheckQuestion
              prompt="You refactor `(m >>= f) >>= g` into `m >>= (x -> f x >>= g)` so you can name the second half as a helper function. Which Monad law guarantees behavior stays identical?"
              options={[
                { id: 'a', label: 'Left Identity', detail: 'Controls pure(x) >>= f.' },
                { id: 'b', label: 'Right Identity', detail: 'Controls m >>= pure.' },
                { id: 'c', label: 'Associativity', detail: 'Allows regrouping nested binds safely.' },
                { id: 'd', label: 'Commutativity', detail: 'Monads are NOT commutative in general.' },
              ]}
              correctId="c"
              explanation="Associativity guarantees that grouping sequential binds on the left or right produces the same result. Note that Monads are generally NOT commutative — running f before g matters!"
            />
          ),
          notes: (
            <p>
              Keep in mind the crucial distinction: Monads are <strong>associative</strong> (regrouping parentheses is
              safe), NOT <strong>commutative</strong> (swapping order of steps changes state, errors, or I/O).
            </p>
          ),
        },
      ],
    },
    {
      id: 'sec-6-1-3-everyday-monads',
      number: '6.1.3',
      title: 'The Everyday Monads: Maybe, Either, Reader, State & do-Notation',
      depth: 'concept',
      summary:
        'See how four classic monads model optionality, typed errors, dependency injection, and pure mutable state — then test them live with MonadKleisliStackLab.',
      terms: ['Maybe', 'Either', 'Reader', 'State', 'do-notation'],
      slides: [
        {
          id: 's-6-1-3-quartet',
          title: 'Four Everyday Monads Under One Roof',
          subtitle: 'Each one simply picks a different meaning for the context M.',
          visual: (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Maybe a (Optional Value)</div>
                <p style={{ margin: '0 0 6px', fontSize: 12.5, fontFamily: 'var(--font-mono)', color: 'var(--accent)' }}>
                  Nothing | Just a
                </p>
                <p style={{ margin: 0, fontSize: 12.5, color: 'var(--text-secondary)' }}>
                  Short-circuits on absence. Ideal when there is only one obvious way to fail (e.g., cache miss).
                </p>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Either e a (Typed Error)</div>
                <p style={{ margin: '0 0 6px', fontSize: 12.5, fontFamily: 'var(--font-mono)', color: 'var(--danger)' }}>
                  Left e | Right a
                </p>
                <p style={{ margin: 0, fontSize: 12.5, color: 'var(--text-secondary)' }}>
                  Short-circuits on the first <code>Left</code> while preserving the error value <code>e</code>.
                </p>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Reader r a (Read-Only Environment)</div>
                <p style={{ margin: '0 0 6px', fontSize: 12.5, fontFamily: 'var(--font-mono)', color: 'var(--purple)' }}>
                  r -&gt; a
                </p>
                <p style={{ margin: 0, fontSize: 12.5, color: 'var(--text-secondary)' }}>
                  Threads a shared config, logger, or DB pool implicitly without passing <code>env</code> to every call.
                </p>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">State s a (Pure Threaded State)</div>
                <p style={{ margin: '0 0 6px', fontSize: 12.5, fontFamily: 'var(--font-mono)', color: 'var(--teal)' }}>
                  s -&gt; (a, s)
                </p>
                <p style={{ margin: 0, fontSize: 12.5, color: 'var(--text-secondary)' }}>
                  Returns both a result and a fresh state value <code>s&apos;</code>. Models counters, PRNGs, and compilers purely.
                </p>
              </div>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice how <code>Reader</code> and <code>State</code> are not &quot;magic containers&quot; holding an{' '}
                <code>a</code> right now — they are <strong>functions</strong> waiting for an input environment{' '}
                <code>r</code> or initial state <code>s</code>! That is why thinking of a monad as a &quot;context&quot;
                or &quot;computation&quot; beats the beginner &quot;box&quot; metaphor.
              </p>
            </div>
          ),
        },
        {
          id: 's-6-1-3-do-notation',
          title: 'How do-Notation Desugars Into Nested bind Calls',
          subtitle: 'Imperative-looking vertical lines are purely syntactic sugar for right-nested lambdas.',
          visual: (
            <CodeWalkthrough
              title="Desugaring do-notation (Left-to-Right Mental Model)"
              filename="desugar.py"
              language="python"
              code={`# Author-written do-notation (pseudocode):
# do:
#     uid   <- parseId(raw)
#     user  <- lookupUser(uid)
#     email <- loadEmail(user)
#     pure(email)

# Exact desugared expression executed by the compiler:
bind(parseId(raw), lambda uid:
    bind(lookupUser(uid), lambda user:
        bind(loadEmail(user), lambda email:
            pure(email)
        )
    )
)`}
              steps={[
                {
                  title: 'Each arrow becomes a lambda parameter',
                  lines: [9, 10],
                  explanation: 'Because inner lambdas sit inside outer lambdas, later steps can still read uid even after user is fetched.',
                },
                {
                  title: 'Final line returns a plain value into M',
                  lines: [11, 12],
                  explanation: 'pure(email) wraps the computed result back into the context (or Right Identity lets you return loadEmail(user) directly).',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Languages across ecosystems reuse this exact same idea: Haskell <code>do</code>, Scala{' '}
              <code>for ... yield</code>, Rust <code>?</code> operator (specialized to <code>Option</code>/
              <code>Result</code>/<code>Try</code>), OCaml <code>let*</code>, and JS <code>async/await</code>{' '}
              (specialized to <code>Promise</code>).
            </p>
          ),
        },
        {
          id: 's-6-1-3-lab',
          title: 'Interactive Lab: Kleisli Pipeline, Transformer Order & Laws',
          subtitle: 'Switch between all three tabs to see bind short-circuiting, stack ordering bugs, and law violations live.',
          visual: <MonadKleisliStackLab />,
          notes: (
            <p>
              Try setting Raw ID to <code>&quot;404&quot;</code> and toggling between <code>Either</code> and{' '}
              <code>Maybe</code> to see what information gets preserved. Then visit the <strong>Monad Law Verifier</strong>{' '}
              tab and toggle the broken <code>bind</code>.
            </p>
          ),
        },
        {
          id: 's-6-1-3-check',
          title: 'Quick Check: Choosing the Right Monad',
          subtitle: 'Match the business requirement to the simplest lawful monad.',
          visual: (
            <CheckQuestion
              prompt="You are implementing a deterministic pseudo-random number generator (PRNG) in a pure language with no mutable variables. Which monad fits best?"
              options={[
                { id: 'a', label: 'State Seed Int', detail: 'Threads the updated seed cleanly from call to call.' },
                { id: 'b', label: 'Maybe Int', detail: 'Only captures missing values, not changing seeds.' },
                { id: 'c', label: 'Reader Seed Int', detail: 'Read-only environment; cannot advance the seed.' },
                { id: 'd', label: 'Either String Int', detail: 'Models errors rather than evolving state.' },
              ]}
              correctId="a"
              explanation="Each random draw both produces an Int AND returns the next Seed (Seed -> (Int, Seed)). That matches State Seed Int exactly."
            />
          ),
          notes: (
            <p>
              Always pick the <em>least powerful</em> context that models your requirement: <code>Maybe</code> before{' '}
              <code>Either</code>, <code>Reader</code> before <code>State</code>, and pure <code>State</code> before
              full <code>IO</code>.
            </p>
          ),
        },
      ],
    },
  ],
};
