import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment } from '@/primitives';

function HexagonalSvg() {
  return (
    <svg
      viewBox="0 0 780 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Hexagonal Ports and Adapters architecture showing driving adapters, inbound ports, pure domain core, outbound ports, and driven adapters"
    >
      <defs>
        <marker id="hxArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 9 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Driving adapters */}
      <rect x="20" y="34" width="150" height="58" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="95" y="59" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">REST / gRPC</text>
      <text x="95" y="76" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">driving adapter</text>

      <rect x="20" y="132" width="150" height="58" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="95" y="157" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">CLI / Queue</text>
      <text x="95" y="174" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">driving adapter</text>

      {/* Hexagon core */}
      <polygon
        points="275,20 505,20 568,112 505,205 275,205 212,112"
        fill="var(--ok-soft)"
        stroke="var(--ok)"
        strokeWidth="2.2"
      />
      <text x="390" y="56" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ok)">Pure Domain Core</text>
      <text x="390" y="76" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Zero SQL · Zero HTTP · Zero Clock I/O</text>

      <rect x="258" y="94" width="112" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="314" y="115" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--accent)">Inbound Port</text>
      <text x="314" y="130" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">PlaceOrder</text>

      <rect x="410" y="94" width="112" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--teal)" />
      <text x="466" y="115" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--teal)">Outbound Port</text>
      <text x="466" y="130" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">OrderStore</text>

      <text x="390" y="174" textAnchor="middle" fontSize="10.5" fontWeight="650" fill="var(--ok)">
        All arrows point INWARD (DIP)
      </text>

      {/* Driven adapters */}
      <rect x="610" y="34" width="150" height="58" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="685" y="59" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">PostgresRepo</text>
      <text x="685" y="76" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">implements OrderStore</text>

      <rect x="610" y="132" width="150" height="58" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="685" y="157" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text)">StripeClient</text>
      <text x="685" y="174" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">implements PaymentPort</text>

      {/* Arrows pointing INWARD */}
      <line x1="170" y1="68" x2="254" y2="108" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#hxArr)" />
      <line x1="170" y1="158" x2="254" y2="124" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#hxArr)" />
      <line x1="610" y1="68" x2="526" y2="108" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#hxArr)" />
      <line x1="610" y1="158" x2="526" y2="124" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#hxArr)" />
    </svg>
  );
}

export const hexagonalAndFunctionalCoreTopic: Topic = {
  id: 'hexagonal-and-functional-core',
  number: '7.1',
  title: 'Ports & Adapters and Functional Core / Imperative Shell',
  summary:
    'Inverting framework dependencies so business rules stay fast to test, readable, and independent of HTTP, SQL, and cloud SDKs — while avoiding anemic domain models.',
  status: 'ready',
  sections: [
    {
      id: 'ports-adapters-functional-core',
      number: '7.1.1',
      title: 'Hexagonal Architecture, Functional Core & Rich Domain Models',
      depth: 'mechanism',
      summary:
        'A guided arc separating deterministic decision logic from messy side effects.',
      terms: ['Ports & Adapters', 'Hexagonal Architecture', 'Functional Core', 'Imperative Shell', 'Anemic Domain Model'],
      slides: [
        {
          id: 'hexagonal-primer',
          title: 'Why Frameworks Rot Business Logic (Vocabulary Primer)',
          subtitle: 'Separating what your app DECIDES from how it talks to the outside world',
          tag: 'Primer',
          fragments: 2,
          takeaway: 'Keep decisions pure and testable (Functional Core); push I/O to the thin edges (Imperative Shell).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.65rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Port (Interface)</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    A technology-free contract defined <em>by the core</em> (e.g., <code>OrderStore.save(order)</code> or{' '}
                    <code>Clock.now()</code>).
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Adapter (Glue)</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Translates between an external protocol (REST, Kafka, Postgres, Stripe) and a Port. Easily swapped
                    in tests or migrations.
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="pitfall" title="The Anemic Domain Model Anti-Pattern">
                  Martin Fowler warned about &ldquo;bag-of-getters-and-setters&rdquo; entities where every business rule
                  leaks into giant <code>OrderService</code> classes. You pay all the boilerplate of OOP classes with
                  none of the encapsulation or invariant safety!
                </Callout>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box" style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  <strong>Rule of thumb:</strong> Rich domain classes (or pure Functional Core functions) own invariants
                  and decisions; thin Imperative Shell / Application Services only fetch inputs, call the core, and
                  persist outputs.
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Alistair Cockburn introduced <strong>Hexagonal Architecture (Ports &amp; Adapters)</strong> in 2005 with
                one simple goal: allow an application to be driven equally by users, scripts, automated tests, or batch
                jobs — and developed in isolation from its database or message broker.
              </p>
              <p>
                Gary Bernhardt&rsquo;s <strong>Functional Core / Imperative Shell</strong> sharpens that idea further:
                instead of mocking 6 repository interfaces in every unit test, pass <em>plain immutable data</em> into
                a pure decision function and assert on the returned result + domain events. Reserve I/O strictly for
                the thin outer shell.
              </p>
            </div>
          ),
        },
        {
          id: 'hexagonal-diagram',
          title: 'Visualizing the Hexagon: Every Dependency Arrow Points Inward',
          subtitle: 'Notice that PostgresRepo depends on OrderStore — never the reverse',
          tag: 'Diagram',
          visual: <HexagonalSvg />,
          notes: (
            <div>
              <p>
                Check the direction of <strong>every single arrow</strong> in the diagram:
              </p>
              <ul>
                <li>
                  <strong>Left (Driving Adapters):</strong> REST, gRPC, CLI, or SQS listeners call <em>into</em> an
                  Inbound Port. They never reach around the port to mutate tables.
                </li>
                <li>
                  <strong>Right (Driven Adapters):</strong> <code>PostgresRepo</code> and <code>StripeClient</code>{' '}
                  <em>implement</em> Outbound Ports owned by the core. Because the arrow points <strong>inward</strong>,
                  the core compiles without importing Postgres, Express, Spring, or Stripe!
                </li>
              </ul>
              <p>
                That single reversal (Dependency Inversion Principle at the module boundary) is why you can run 2,000
                domain unit tests in under a second with zero Docker containers.
              </p>
            </div>
          ),
        },
        {
          id: 'functional-core-code',
          title: 'Worked Example: Functional Core vs Imperative Shell',
          subtitle: 'No mocks needed — test pricing, fraud rules, and events in pure memory',
          tag: 'Worked Example',
          visual: (
            <CodeWalkthrough
              title="Pure Decision Core + Thin I/O Shell"
              filename="checkout_core.py"
              language="python"
              code={`# --- FUNCTIONAL CORE (0 I/O, deterministic, instant tests) ---
def decide_approval(order_cents: int, risk_score: float, now_iso: str) -> tuple[str, list[dict]]:
    if order_cents <= 0:
        return ("REJECTED", [{"type": "OrderRejected", "reason": "empty", "at": now_iso}])
    if risk_score >= 0.85:
        return ("MANUAL_REVIEW", [{"type": "ReviewRequested", "at": now_iso}])
    return ("APPROVED", [{"type": "OrderApproved", "at": now_iso}])

# --- IMPERATIVE SHELL (thin orchestration, all I/O lives here) ---
def handle_approve_http(order_id: str, repo, fraud_api, clock) -> str:
    order = repo.load(order_id)                  # I/O read
    risk = fraud_api.score(order.customer_id)    # I/O read
    status, events = decide_approval(order.cents, risk, clock.now_iso())
    repo.save_with_outbox(order_id, status, events)  # atomic I/O write
    return status`}
              steps={[
                {
                  title: '1. Pure core takes values (even time!) as arguments',
                  lines: [2, 3, 4, 5, 6, 7],
                  explanation:
                    'Passing now_iso instead of calling datetime.now() makes tests 100% deterministic — zero flaky clock bugs.',
                },
                {
                  title: '2. Shell performs read → decide → atomic write',
                  lines: [10, 11, 12, 13, 14, 15],
                  explanation:
                    'Notice there is zero branching logic inside handle_approve_http. Complex edge cases live strictly in decide_approval.',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Notice how liberating this split is: you can exhaustively unit-test <code>decide_approval</code> with
                plain inputs in 0.1 ms, and write just <strong>1 or 2 real integration tests</strong> (e.g., via
                Testcontainers Postgres) to verify the SQL queries inside the Imperative Shell. No brittle mock chains
                that assert &ldquo;mockRepo.save was called exactly once with matcher X&rdquo;!
              </p>
            </div>
          ),
        },
        {
          id: 'hex-core-check',
          title: 'Checkpoint: Functional Core & Hexagonal Boundaries',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Which refactoring best converts a flaky, slow 40-mock OrderService unit test into a fast, rock-solid test suite?"
              options={[
                { id: 'a', label: 'Add sleep(200ms) between mock assertions to stabilize timing.' },
                { id: 'b', label: 'Extract pure decision logic taking plain data + timestamp, leaving I/O in a thin shell.' },
                { id: 'c', label: 'Move all SQL queries directly into static methods on the Order class.' },
                { id: 'd', label: 'Share one live staging Postgres database across all CI test runners.' },
              ]}
              correctId="b"
              explanation="Extracting a pure Functional Core eliminates I/O and non-determinism (like system clock) from business rules, yielding sub-millisecond deterministic tests while keeping thin shell integration tests realistic."
            />
          ),
          notes: (
            <div>
              <p>
                A classic rule from staff engineers: <strong>do not mock what you can make pure</strong>. Pure
                functions need inputs and assertions — never mocks.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
