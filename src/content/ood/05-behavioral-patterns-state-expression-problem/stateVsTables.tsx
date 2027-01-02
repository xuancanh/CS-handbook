import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, StateTrace } from '@/primitives';
import { ExpressionProblemStateLab } from './labs/ExpressionProblemStateLab';

function StateVsTableSvg() {
  return (
    <svg
      viewBox="0 0 780 198"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of State pattern class explosion versus declarative state transition table"
    >
      {/* State pattern */}
      <rect x="18" y="18" width="356" height="162" rx="10" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.6" />
      <text x="196" y="42" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--warn)">
        GoF State Pattern (Distributed Logic)
      </text>
      <rect x="38" y="58" width="96" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="86" y="84" textAnchor="middle" fontSize="10.5" fontWeight="650" fill="var(--text)">DraftState</text>
      <rect x="148" y="58" width="96" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="196" y="84" textAnchor="middle" fontSize="10.5" fontWeight="650" fill="var(--text)">AuthState</text>
      <rect x="258" y="58" width="96" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="306" y="84" textAnchor="middle" fontSize="10.5" fontWeight="650" fill="var(--text)">PaidState</text>

      <rect x="38" y="114" width="96" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="86" y="140" textAnchor="middle" fontSize="10.5" fontWeight="650" fill="var(--text)">ShippedState</text>
      <rect x="148" y="114" width="96" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="196" y="140" textAnchor="middle" fontSize="10.5" fontWeight="650" fill="var(--text)">CancelState</text>
      <rect x="258" y="114" width="96" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="306" y="140" textAnchor="middle" fontSize="10.5" fontWeight="650" fill="var(--text)">RefundState</text>

      <text x="196" y="172" textAnchor="middle" fontSize="9.8" fill="var(--text-muted)">
        6 classes × 5 methods = 30 handlers (23 stubs)
      </text>

      {/* Transition Table */}
      <rect x="406" y="18" width="356" height="162" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="584" y="42" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ok)">
        Transition Table (Centralized Data)
      </text>
      <rect x="426" y="58" width="316" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="584" y="74" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">(From, Event, Guard) → (To, Action)</text>

      <rect x="426" y="88" width="316" height="20" rx="3" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="584" y="102" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Draft + authorize → Authorized</text>

      <rect x="426" y="112" width="316" height="20" rx="3" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="584" y="126" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Authorized + capture → Paid</text>

      <rect x="426" y="136" width="316" height="20" rx="3" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="584" y="150" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">Paid + ship → Shipped</text>

      <text x="584" y="172" textAnchor="middle" fontSize="9.8" fill="var(--ok)">
        7 valid rows · missing cell = fail closed!
      </text>
    </svg>
  );
}

export const stateVsTablesTopic: Topic = {
  id: 'state-pattern-vs-tables',
  number: '5.2',
  title: 'State Pattern vs Transition Tables',
  summary:
    'Eliminating illegal states and spaghetti boolean flags using finite state machines, explicit transition tables, guards, and Typestate.',
  status: 'ready',
  sections: [
    {
      id: 'state-machines-fundamentals',
      number: '5.2.1',
      title: 'Boolean Flag Soup, State Objects & Transition Tables',
      depth: 'mechanism',
      summary:
        'A guided arc from impossible boolean combinations to declarative transition tables and compile-time typestate.',
      terms: ['Finite State Machine', 'State Pattern', 'Transition Table', 'Guard Condition', 'Typestate'],
      slides: [
        {
          id: 'boolean-soup-primer',
          title: 'The Bug Factory: Boolean Flag Soup',
          subtitle: 'Why 5 booleans hide 26 impossible states',
          tag: 'Motivation',
          fragments: 1,
          takeaway: 'With k independent booleans, there are 2^k possible states — most of them illegal.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.7rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--danger)' }}>
                  <div className="panel-box-title">Ad-Hoc Flags (32 combos!)</div>
                  <pre style={{ margin: '0.35rem 0 0', fontSize: '0.78rem', fontFamily: 'var(--font-mono)', color: 'var(--danger)' }}>
{`isAuthorized: bool
isPaid:       bool
isShipped:    bool
isCancelled:  bool
isRefunded:   bool`}
                  </pre>
                  <p style={{ margin: '0.45rem 0 0', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    Nothing stops <code>isShipped=true &amp;&amp; isCancelled=true &amp;&amp; isPaid=false</code>!
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0, borderColor: 'var(--ok)' }}>
                  <div className="panel-box-title">Explicit FSM (6 legal states)</div>
                  <pre style={{ margin: '0.35rem 0 0', fontSize: '0.78rem', fontFamily: 'var(--font-mono)', color: 'var(--ok)' }}>
{`enum OrderState {
  Draft, Authorized, Paid,
  Shipped, Cancelled, Refunded
}`}
                  </pre>
                  <p style={{ margin: '0.45rem 0 0', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    Illegal combinations become literally <em>unrepresentable</em>.
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="invariant" title="Three Parts of Every Finite State Machine">
                  A deterministic FSM is defined by <strong>States (S)</strong>, <strong>Events (E)</strong>, and a
                  transition function <code>δ(s, e) &rarr; (s&prime;, actions)</code>. An optional <strong>guard</strong>{' '}
                  predicate (e.g., <code>hasStock &amp;&amp; paymentOk</code>) gates whether the edge may fire.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Count the state space by hand: 5 boolean flags allow <code>2^5 = 32</code> combinations, yet an order
                only has <strong>6 valid lifecycle states</strong>. That means 26 combinations are silent data
                corruption waiting to happen during a race condition or partial rollback.
              </p>
              <p>
                Replacing flag soup with a single explicit state enum immediately cuts 26 impossible states out of
                existence. Next, we compare two classic ways to implement the transition function <code>δ(s, e)</code>:
                the GoF State Pattern versus a Transition Table.
              </p>
            </div>
          ),
        },
        {
          id: 'state-vs-table-diagram',
          title: 'State Pattern Classes vs Declarative Transition Table',
          subtitle: 'Choose tables when you want to read every legal transition at one glance',
          tag: 'Comparison',
          visual: <StateVsTableSvg />,
          notes: (
            <div>
              <p>
                Look at the trade-off visually:
              </p>
              <ul>
                <li>
                  <strong>GoF State Pattern (left):</strong> Each state is a class implementing all 5 event methods. It
                  shines when each state carries <em>rich private data and complex multi-step behavior</em> (e.g., a
                  TCP connection state with different congestion-control timers or a media player codec pipeline). Its
                  downside is readability: to answer &ldquo;what can reach <code>Refunded</code>?&rdquo; you must open
                  all 6 class files.
                </li>
                <li>
                  <strong>Transition Table (right):</strong> Every legal <code>(From, Event, Guard) &rarr; (To, Action)</code>{' '}
                  rule lives in one scannable table. Unlisted pairs <strong>fail closed</strong> automatically. You can
                  even auto-generate Mermaid diagrams, audit docs, and exhaustive tests straight from the table!
                </li>
              </ul>
            </div>
          ),
        },
        {
          id: 'fsm-worked-trace',
          title: 'Worked Trace: Guarded Order Lifecycle',
          subtitle: 'Stepping through valid transitions, a failed guard, and an illegal event',
          tag: 'Trace',
          visual: (
            <StateTrace
              title="Order Transition Table Execution"
              columns={['Field', 'Value', 'Change']}
              steps={[
                {
                  label: '1. Initial',
                  summary: 'Order created as Draft; paymentOk=true, hasStock=false.',
                  status: 'normal',
                  state: { state: 'Draft', event: '(none)', guard: 'n/a', action: 'init()' },
                },
                {
                  label: '2. authorize (blocked)',
                  summary: 'Guard hasStock failed — state remains Draft, no side effect runs.',
                  status: 'fault',
                  state: { state: 'Draft', event: 'authorize', guard: 'FAIL (hasStock=false)', action: 'none (rejected)' },
                },
                {
                  label: '3. authorize (ok)',
                  summary: 'Stock replenished; guard passes and order advances to Authorized.',
                  status: 'ok',
                  state: { state: 'Authorized', event: 'authorize', guard: 'PASS', action: 'reserveInventory()' },
                },
                {
                  label: '4. ship (illegal)',
                  summary: 'No row for (Authorized, ship) — cannot ship before capture!',
                  status: 'fault',
                  state: { state: 'Authorized', event: 'ship', guard: 'NO ROW', action: 'IllegalTransitionError' },
                },
                {
                  label: '5. capture (ok)',
                  summary: 'Funds captured atomically; emits OrderPaid event.',
                  status: 'ok',
                  state: { state: 'Paid', event: 'capture', guard: 'PASS', action: 'captureFunds() + emit OrderPaid' },
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Notice how cleanly a transition table separates <strong>two kinds of refusal</strong>:
              </p>
              <ul>
                <li>
                  <strong>Step 2 (Guard failure):</strong> <code>authorize</code> <em>is</em> allowed from{' '}
                  <code>Draft</code>, but the business condition (<code>hasStock</code>) returned false. Return a
                  domain rejection (e.g., 409 OutOfStock) without corrupting state.
                </li>
                <li>
                  <strong>Step 4 (Illegal transition):</strong> There is <em>no edge</em> from <code>Authorized</code>{' '}
                  on event <code>ship</code>. That is a workflow bug or stale concurrent request — fail closed and log
                  the exact <code>(state, event)</code> pair.
                </li>
              </ul>
            </div>
          ),
        },
        {
          id: 'typestate-rust-code',
          title: 'Internals: Compile-Time Typestate (Zero Runtime Checks)',
          subtitle: 'Encoding legal transitions directly in the type system',
          tag: 'Internals',
          visual: (
            <CodeWalkthrough
              title="Rust Typestate Pattern for Order Workflow"
              filename="order_typestate.rs"
              language="rust"
              code={`struct Draft;
struct Paid;
struct Shipped;

struct Order<S> { id: u64, _state: PhantomData<S> }

impl Order<Draft> {
    fn pay(self) -> Order<Paid> {
        Order { id: self.id, _state: PhantomData }
    }
}

impl Order<Paid> {
    fn ship(self) -> Order<Shipped> {
        Order { id: self.id, _state: PhantomData }
    }
}

// order_draft.ship() -> COMPILE ERROR! No method ship() on Order<Draft>.`}
              steps={[
                {
                  title: '1. Zero-sized state marker types',
                  lines: [1, 2, 3, 5],
                  explanation:
                    'PhantomData<S> consumes 0 bytes at runtime. The state exists purely for the type checker.',
                },
                {
                  title: '2. Move semantics consume the old state',
                  lines: [7, 8, 9, 10],
                  explanation:
                    'Taking self by value destroys Order<Draft> so callers cannot accidentally call pay() twice!',
                },
                {
                  title: '3. Invalid transitions fail at compile time',
                  lines: [13, 14, 15, 16, 19],
                  explanation:
                    'Calling ship() on a Draft order never compiles — zero runtime branches or illegal-state exceptions.',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                When you control the call sites in code (builders, network handshakes, file handles), <strong>Typestate</strong>{' '}
                pushes the FSM into the compiler itself. Because <code>pay(self)</code> consumes the old{' '}
                <code>Order&lt;Draft&gt;</code>, you cannot even keep a stale handle to double-charge it.
              </p>
              <p>
                <strong>Trade-off:</strong> When states are loaded dynamically from a database row or JSON event stream,
                you still need a runtime tagged enum + transition table to parse the stored state tag. Typestate and
                runtime tables are complementary.
              </p>
            </div>
          ),
        },
        {
          id: 'expr-state-lab-slide',
          title: 'Interactive Lab: Expression Problem & State Table Sandbox',
          subtitle: 'Switch to "State vs Table" to fire guarded events and watch rejected transitions, or test the Expression Problem matrix',
          tag: 'Lab',
          visual: <ExpressionProblemStateLab />,
          notes: (
            <div>
              <p>
                Experiment with <strong>both tabs</strong> in this lab:
              </p>
              <ol>
                <li>
                  In <strong>State vs Table</strong>, uncheck <code>hasStock</code> and click <code>authorize()</code>{' '}
                  to see a guard failure. Then click <code>ship()</code> from <code>Draft</code> to see a fail-closed
                  illegal-transition rejection.
                </li>
                <li>
                  In <strong>Expression Problem</strong>, switch between OOP Subtyping, Visitor Pattern, Closed ADT, and
                  Object Algebras, then click <code>+ Mul</code> and <code>+ countNodes()</code> to watch which cells
                  force reopening old files!
                </li>
              </ol>
            </div>
          ),
        },
        {
          id: 'state-check',
          title: 'Checkpoint: Transition Tables vs State Pattern',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="Your payments team frequently reviews an order workflow with compliance auditors who ask: 'List every event that can move an order into Refunded.' Which design answers this fastest and fails closed on missing edges?"
              options={[
                { id: 'a', label: 'A declarative transition table mapping (From, Event, Guard) → (To, Action).' },
                { id: 'b', label: 'Eight boolean flags checked inside nested if/else statements across controllers.' },
                { id: 'c', label: 'Deep inheritance overriding a base handleEvent() hook in 12 subclasses.' },
                { id: 'd', label: 'An untyped Pub-Sub event bus with loosely documented string names.' },
              ]}
              correctId="a"
              explanation="A transition table centralizes every legal transition in one inspectable data structure, makes auditing trivial, and rejects any unlisted (state, event) pair by default."
            />
          ),
          notes: (
            <div>
              <p>
                Auditability and fail-closed safety are why mature workflow engines (XState, Temporal, Stripe payment
                intents) model lifecycles declaratively rather than scattering booleans across services.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
