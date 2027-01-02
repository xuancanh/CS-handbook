import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, MetricChart } from '@/primitives';
import { HyrumSeamRefactorLab } from './labs/HyrumSeamRefactorLab';

export const legacySeamsOrmAndCasesTopic: Topic = {
  id: 'legacy-seams-orm-and-cases',
  number: '8.2',
  title: 'God Object Refactoring via Seams, ORM N+1 Cliffs & Case Studies',
  summary:
    'Safely cracking legacy monoliths with Michael Feathers’ seams and characterization tests, diagnosing DI/ORM N+1 cliffs, and lessons from Stripe, AWS, and OpenTelemetry SDKs.',
  status: 'ready',
  sections: [
    {
      id: 'seams-and-orm-nplus1',
      number: '8.2.1',
      title: 'Refactoring God Objects via Seams & Fixing ORM N+1 Cliffs',
      depth: 'internals',
      summary:
        'How to gain testability without a risky rewrite, and how lazy object graphs blow up endpoint latency linearly with row count.',
      terms: ['Object Seam', 'Characterization Test', 'Strangler Fig', 'N+1 Query Problem', 'Cartesian Explosion'],
      slides: [
        {
          id: 'feathers-seams-primer',
          title: 'Cracking a 3,000-Line God Object Safely (Feathers’ Seams)',
          subtitle: 'Change behavior in one place WITHOUT rewriting the whole file',
          tag: 'Legacy Refactor',
          fragments: 2,
          takeaway: 'Never refactor legacy code before locking down its current behavior with Characterization Tests.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Callout kind="invariant" title="Michael Feathers’ Definition of a Seam">
                A <strong>seam</strong> is a place where you can alter behavior in your program{' '}
                <em>without editing in that place</em> — letting you swap a live SMTP server, clock, or database client
                for a fake during tests.
              </Callout>
              <Fragment index={1}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                    gap: '0.6rem',
                  }}
                >
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">1. Characterize</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Record <em>actual</em> current output as a golden test — even quirks — before touching logic.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">2. Insert Seam</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Use <strong>Extract &amp; Override</strong> (object seam) or inject one collaborator interface
                      with a default production value.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">3. Strangle Slice</div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Move one cohesive capability (e.g., TaxCalculator) out to a clean module; repeat weekly.
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box" style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  <strong>Also watch DI container bloat:</strong> Constructors with 14 injected dependencies are a
                  loud smell that a class violates Single Responsibility — split it into cohesive use-case handlers!
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Big-bang rewrites almost always fail because the legacy God Object encodes years of undocumented edge
                cases (tax rounding, timezone exceptions, VIP discounts). Using <strong>seams + characterization
                tests</strong> (from Michael Feathers&rsquo; <em>Working Effectively with Legacy Code</em>) lets you
                ship value while steadily shrinking the blast radius.
              </p>
            </div>
          ),
        },
        {
          id: 'orm-nplus1-code',
          title: 'Diagnosing the ORM N+1 Query Cliff & Cartesian Explosion',
          subtitle: 'Why clean-looking OOP loops destroy database p99 latency',
          tag: 'Database Cliff',
          visual: (
            <CodeWalkthrough
              title="N+1 Lazy Load vs Batch IN Fetch"
              filename="orders_query.sql"
              language="sql"
              code={`-- BAD: Lazy ORM loops 120 orders -> 121 SQL round-trips!
SELECT * FROM orders LIMIT 120;
SELECT * FROM order_items WHERE order_id = 1;
SELECT * FROM order_items WHERE order_id = 2;
-- ... repeated 118 more times (121 * 1.2ms RTT = ~145ms)!

-- GOOD: Batch IN / ANY fetch -> EXACTLY 2 SQL round-trips!
SELECT * FROM orders LIMIT 120;
SELECT * FROM order_items WHERE order_id = ANY($1::bigint[]);`}
              steps={[
                {
                  title: '1. Lazy OOP property access hides network I/O',
                  lines: [2, 3, 4, 5],
                  explanation:
                    'Writing for o in orders: print(o.items) looks O(N) in memory, yet fires N extra SQL queries across the network!',
                },
                {
                  title: '2. Batch IN / ANY cuts 121 round-trips down to 2',
                  lines: [8, 9],
                  explanation:
                    'Even better than huge multi-collection JOINs: fetching two collections via two batched queries avoids N×M Cartesian row duplication.',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                ORMs try to make database rows look like ordinary OOP objects. That illusion breaks hard under two
                failure modes:
              </p>
              <ul>
                <li>
                  <strong>N+1 Query Cliff:</strong> Works in dev with 3 seed orders (4 queries, 2 ms). Hits production
                  with 500 orders (501 queries, 600+ ms) and exhausts the connection pool.
                </li>
                <li>
                  <strong>Cartesian Explosion:</strong> Fixing N+1 with eager <code>LEFT JOIN</code> across two
                  has-many tables (say 20 items &times; 10 tags) multiplies every parent row by <strong>200&times;</strong>!
                  Prefer <strong>batch <code>IN</code> loading</strong> (<code>selectinload</code> in SQLAlchemy,{' '}
                  <code>@BatchSize</code> / split queries in Hibernate/EF Core) for multiple collections.
                </li>
              </ul>
            </div>
          ),
        },
        {
          id: 'nplus1-metric-chart',
          title: 'Production Latency Impact at N = 120 Parent Orders (RTT = 1.2 ms)',
          subtitle: 'Round-trip latency dominates CPU time',
          tag: 'Benchmarks',
          visual: (
            <MetricChart
              title="Endpoint Latency for Fetching 120 Orders + Items (ms)"
              defaultScale="linear"
              items={[
                { label: 'Batch IN fetch (2 queries)', sublabel: 'No Cartesian dupes', value: 8.4, displayValue: '8.4 ms', tone: 'ok' },
                { label: 'Single eager JOIN (1 query)', sublabel: 'Watch 2+ collections', value: 18.0, displayValue: '18.0 ms', tone: 'warn' },
                { label: 'Lazy ORM N+1 (121 queries)', sublabel: 'Linear cliff with N', value: 154.8, displayValue: '154.8 ms', tone: 'danger' },
              ]}
              footnote="Calculated at 1.2 ms DB RTT per query plus modest serialization cost; scales worse as RTT or N increases."
            />
          ),
          notes: (
            <div>
              <p>
                A quick CI safeguard in 2024–2026: wrap integration tests in a <strong>SQL query counter</strong>{' '}
                (e.g., asserting <code>queryCount &lt;= 3</code> when listing 50 orders). That catches N+1 regressions
                automatically before they ever hit staging.
              </p>
            </div>
          ),
        },
        {
          id: 'staff-sdk-case-studies',
          title: 'Staff Case Studies: How Stripe, AWS & OpenTelemetry Evolve Cleanly',
          subtitle: 'Real-world patterns tying Chapters 1–8 together',
          tag: 'Case Studies',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                  gap: '0.6rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Stripe API</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <strong>Date-pinned version transforms</strong> act as a server-side ACL, letting old callers keep
                    historic JSON shapes while the core model evolves freely.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">AWS SDK v2</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Immutable <strong>Builders</strong> + <strong>Middleware interceptors</strong> (Strategy/Chain)
                    for retries, signing, and observability without modifying operation classes.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">OpenTelemetry</div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Strict <strong>API vs SDK split</strong> (Ports &amp; Adapters): libraries depend only on zero-dep
                    API interfaces; apps plug in the SDK exporter at startup.
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="production" title="Connecting the Full Book">
                  Notice how great real-world systems combine <em>every</em> chapter: immutable value objects, small
                  aggregates, clean ports/APIs, non-exhaustive contracts, CI fitness rules, and explicit compatibility
                  translators at the edge.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Take a moment to appreciate how Stripe, AWS, and OpenTelemetry each solve a problem from this book:
                Stripe turns API versioning into an automated <em>Anti-Corruption Layer</em>; AWS isolates cross-cutting
                concerns behind composable <em>Strategy/Command pipelines</em>; OpenTelemetry enforces the{' '}
                <em>Hexagonal API/SDK split</em> so library authors never force conflicting telemetry dependencies on
                application teams.
              </p>
            </div>
          ),
        },
        {
          id: 'hyrum-nplus1-lab-slide',
          title: 'Interactive Lab: Hyrum’s Law Matrix & ORM N+1 Cliff',
          subtitle: 'Inspect source/binary/behavioral compatibility risks, then drag N and RTT to feel the N+1 cliff',
          tag: 'Lab',
          visual: <HyrumSeamRefactorLab />,
          notes: (
            <div>
              <p>
                Use both tabs to build concrete intuition:
              </p>
              <ol>
                <li>
                  In <strong>Hyrum&rsquo;s Law Matrix</strong>, compare changing HashMap seed (looks like a harmless
                  patch!) against adding an optional Builder field.
                </li>
                <li>
                  In <strong>ORM N+1 Cliff</strong>, drag <em>Parent Orders (N)</em> to 300 and watch Lazy ORM explode
                  to <strong>301 SQL queries</strong> while Batch <code>IN</code> stays rock-steady at{' '}
                  <strong>2 queries</strong>.
                </li>
              </ol>
            </div>
          ),
        },
        {
          id: 'seams-orm-check',
          title: 'Checkpoint: Legacy Seams & ORM Performance',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="An endpoint loading 80 orders plus two separate child collections (items and tags) suddenly jumps from 6 ms to 190 ms because of lazy ORM loads. Which fix avoids BOTH the N+1 cliff and Cartesian row explosion?"
              options={[
                { id: 'a', label: 'Add a single LEFT JOIN across orders, items, and tags all at once.' },
                { id: 'b', label: 'Use batched IN / ANY queries (1 for orders, 1 for items, 1 for tags = 3 queries total).' },
                { id: 'c', label: 'Increase HTTP timeout from 2 seconds to 30 seconds and keep lazy loading.' },
                { id: 'd', label: 'Wrap each order row in a global Singleton cache with no eviction.' },
              ]}
              correctId="b"
              explanation="Batch IN/ANY loading uses exactly 1 + K queries (3 total for orders, items, and tags), eliminating both linear N+1 round-trips and the N×M Cartesian duplication of multi-collection joins."
            />
          ),
          notes: (
            <div>
              <p>
                Congratulations on finishing Chapters 5–8 of Object-Oriented Design! You now have the full toolkit from
                core behavioral patterns and Wadler&rsquo;s Expression Problem through Tactical/Strategic DDD, Hexagonal
                Modular Monoliths with CI fitness functions, and Staff-level SDK evolution.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
