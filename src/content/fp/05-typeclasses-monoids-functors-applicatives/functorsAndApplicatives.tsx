import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, Fragment, MathFormula, MetricChart } from '@/primitives';
import { ApplicativeHaxlBatchLab } from './labs/ApplicativeHaxlBatchLab';

export const functorsAndApplicativesTopic: Topic = {
  id: 'functors-traversable-applicatives-haxl',
  number: '5.2',
  title: 'Functors, Traversable & Applicative Static Batching (Haxl)',
  summary:
    'Map pure functions inside contexts (Functor), turn nested containers inside-out (Traversable), and unlock automatic parallel batching and deduplication using Applicative independence (Meta Haxl).',
  status: 'ready',
  sections: [
    {
      id: 'sec-fp05-functors-applicatives',
      number: '5.2.1',
      title: 'Functor, Traversable & Applicative Batching',
      depth: 'sota',
      summary:
        'Why Applicative is weaker than Monad — and why that exact weakness is its biggest production superpower.',
      terms: ['Functor', 'Functor laws', 'Traversable', 'Applicative', 'Haxl', 'Static dependency analysis'],
      slides: [
        {
          id: 'fp05-s5-functor-primer',
          title: 'Functor: Lifting a Pure Function Inside Any Box',
          subtitle: 'One word — map — works on Lists, Options, Results, Trees, and Futures.',
          tag: 'Primer',
          fragments: 2,
          takeaway: 'A Functor preserves structure while transforming values inside it — guaranteed by identity and composition laws.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                <div className="panel-box-title" style={{ color: 'var(--accent)' }}>
                  Same Idea Across Every Container / Context F&lt;A&gt;
                </div>
                <div className="mono" style={{ fontSize: '0.82rem', lineHeight: 1.65 }}>
                  map (+1) [10, 20, 30]     ==  [11, 21, 31]     // List&lt;Int&gt;<br />
                  map (+1) (Just 10)        ==  Just 11          // Option&lt;Int&gt;<br />
                  map (+1) Nothing          ==  Nothing          // stays empty!<br />
                  map (+1) (Err "timeout")  ==  Err "timeout"    // skips error!
                </div>
              </div>

              <Fragment index={1}>
                <div className="lab-grid-2" style={{ gap: '0.7rem' }}>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Law 1: Identity</div>
                    <MathFormula tex="\text{fmap}(\text{id},\, x) = x" display />
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      Mapping the do-nothing function changes nothing — no hidden re-ordering or dropping elements!
                    </div>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--accent-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Law 2: Composition</div>
                    <MathFormula tex="\text{fmap}(g \circ f,\, x) = \text{fmap}(g,\, \text{fmap}(f,\, x))" display />
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      Just like list map fusion — two passes over any Functor always collapse into one pass!
                    </div>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <div className="panel-box" style={{ background: 'var(--teal-soft)', borderColor: 'var(--teal-border)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--teal)' }}>Traversable: Flipping Containers Inside-Out</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', lineHeight: 1.5 }}>
                    Have a list of <code className="mono">Result&lt;User, Err&gt;</code> and want <em>one</em>{' '}
                    <code className="mono">Result&lt;List&lt;User&gt;, Err&gt;</code> (fail fast if any fails)? That is{' '}
                    <code className="mono">sequence</code> / <code className="mono">traverse</code> — exact same pattern as JS{' '}
                    <code className="mono">Promise.all(urls.map(fetch))</code>!
                  </p>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice how demystified these terms become when tied to code you already write every week:
                <strong>Functor</strong> is just <code className="mono">.map()</code> that behaves honestly.{' '}
                <strong>Traversable</strong> is literally the general version of <code className="mono">Promise.all(xs.map(fn))</code> —
                it works for <code className="mono">Option</code>, <code className="mono">Result</code>, <code className="mono">Validation</code>{' '}
                (collecting <em>all</em> errors instead of just the first!), and <code className="mono">Future</code>.
              </p>
            </div>
          ),
        },
        {
          id: 'fp05-s6-applicative-power',
          title: 'Applicative vs. Monad: Why Less Power Unlocks Automatic Batching',
          subtitle: 'When step B does not depend on step A\'s value, the compiler/scheduler can inspect and batch BOTH up front!',
          tag: 'Core Insight',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div className="lab-grid-2" style={{ gap: '0.75rem' }}>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--purple-border)', background: 'var(--purple-soft)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--purple)' }}>Applicative (&lt;*&gt; / liftA2)</div>
                  <pre className="mono" style={{ margin: 0, fontSize: '0.79rem', lineHeight: 1.55 }}>{`-- Static, independent structure!
combine <$> fetchUser 101
        <*> fetchPrefs 101
        <*> fetchFlags org7`}</pre>
                  <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', marginTop: '0.35rem' }}>
                    <strong>All 3 fetches are visible before any I/O starts.</strong> Safe to batch, deduplicate, and run in parallel!
                  </div>
                </div>

                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--warn-border)', background: 'var(--warn-soft)' }}>
                  <div className="panel-box-title" style={{ color: 'var(--warn)' }}>Monad (&gt;&gt;= / flatMap)</div>
                  <pre className="mono" style={{ margin: 0, fontSize: '0.79rem', lineHeight: 1.55 }}>{`-- Dynamic data dependency!
u <- fetchUser 101
fetchOrg (u.orgId)  -- unknown until u arrives!`}</pre>
                  <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', marginTop: '0.35rem' }}>
                    More expressive, but forces sequential round trips because the second query depends on the first's result!
                  </div>
                </div>
              </div>

              <Callout kind="research" title="Meta Haxl (ICFP 2014 -> 2024–2026 Production)">
                Meta's <strong>Haxl</strong> library (used to detect spam &amp; abuse across billions of events per day) exploits{' '}
                <code>ApplicativeDo</code> in GHC: engineers write clean, readable sequential-looking rules, and the runtime
                automatically collects all independent RPC/DB fetches into a single batched, deduplicated network round — eliminating
                N+1 query storms without manual batching plumbing!
              </Callout>
            </div>
          ),
          notes: (
            <div>
              <p>
                This is one of the deepest design principles in all of computer science: the <strong>Principle of Least Power</strong>.
                Choosing <code className="mono">Applicative</code> instead of <code className="mono">Monad</code> forbids dynamic branching
                between effects — and in return, you gain static analysis, automatic error accumulation (form validation returning{' '}
                <em>all</em> invalid fields at once!), and Haxl-style automatic RPC batching.
              </p>
            </div>
          ),
        },
        {
          id: 'fp05-s7-haxl-lab',
          title: 'Interactive Lab: Sequential Monad vs. Applicative Haxl Batching',
          subtitle: 'Toggle between serial (>>=) and batched (<*>) execution and observe latency, rounds, and deduplication.',
          tag: 'Interactive Lab',
          visual: <ApplicativeHaxlBatchLab />,
          notes: (
            <div>
              <p>
                Compare the timeline bars directly! In <strong>Sequential (Monad &gt;&gt;=)</strong> mode, 5 queries consume{' '}
                <code className="mono">18 + 18 + 18 + 22 + 12 = 88 ms</code> across 5 serial network rounds.
              </p>
              <p>
                Switch to <strong>Batched (Applicative &lt;*&gt;)</strong>: Haxl inspects all 5 independent fetches statically,
                deduplicates the repeated <code className="mono">getUser(101)</code>, batches <code className="mono">101 &amp; 204</code>{' '}
                into one UserDB call, and dispatches all 3 services in parallel — finishing in <strong>22 ms (4.0× faster)</strong> in
                a single round!
              </p>
            </div>
          ),
        },
        {
          id: 'fp05-s8-metrics-and-check',
          title: 'Production N+1 Impact & Retrieval Check',
          subtitle: 'Why GraphQL DataLoader, Meta Haxl, and Scala ZIO Query all share the exact same Applicative core.',
          tag: 'Check & Summary',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <MetricChart
                title="Page-Load RPC Latency: Fetching 20 Independent User Profiles (15 ms/call)"
                defaultScale="linear"
                items={[
                  {
                    label: 'Naive monadic loop (serial await in for-loop)',
                    sublabel: '20 serial round trips × 15 ms',
                    value: 300,
                    displayValue: '300 ms',
                    tone: 'danger',
                  },
                  {
                    label: 'Applicative / DataLoader batch (1 round)',
                    sublabel: '1 batched WHERE id IN (...) query',
                    value: 18,
                    displayValue: '18 ms (16.7× faster)',
                    tone: 'ok',
                  },
                ]}
                footnote="Illustrative latency comparison showing why GraphQL DataLoader & Haxl exist."
              />

              <CheckQuestion
                prompt="Why can an Applicative query DSL like Haxl automatically batch and deduplicate remote fetches, whereas arbitrary Monad (>>=) chains cannot?"
                options={[
                  { id: 'a', label: 'Applicative forces all queries to use UDP instead of TCP' },
                  { id: 'b', label: 'Monads are forbidden from returning strings or integers' },
                  { id: 'c', label: 'Applicative runs code inside a kernel module' },
                  { id: 'd', label: 'Applicative combinations have statically independent branches, so all requests are known before executing the first' },
                ]}
                correctId="d"
                explanation="In Applicative (f <$> a <*> b), neither a nor b can depend on the runtime result of the other. That static independence lets the scheduler inspect the entire batch of requests up front, deduplicate keys, and issue one parallel round-trip per service."
              />
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice how cleanly Chapters 1–5 connect together as one unified story:
                pure functions (Ch. 1) enable safe folds &amp; fusion (Ch. 2); ADTs &amp; optics model exact domain states (Ch. 3);
                Call-by-Need laziness demands understanding WHNF &amp; strictness (Ch. 4); and typeclasses — Monoid, Functor,
                Traversable, Applicative (Ch. 5) — give us composable, law-backed abstractions ready for <strong>Monads, Effects &amp;
                Typed FP Architecture</strong> next!
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
