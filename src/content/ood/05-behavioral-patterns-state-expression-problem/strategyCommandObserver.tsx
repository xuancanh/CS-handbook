import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, SequenceDiagram } from '@/primitives';

function BehavioralTrioSvg() {
  return (
    <svg
      viewBox="0 0 780 215"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Strategy, Command, and Observer behavioral decoupling patterns"
    >
      {/* Strategy */}
      <rect x="16" y="20" width="234" height="175" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="133" y="44" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--accent)">Strategy</text>
      <text x="133" y="63" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">Swap HOW a task runs</text>
      <rect x="34" y="80" width="198" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
      <text x="133" y="102" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text)">Checkout.charge(policy)</text>
      <rect x="34" y="128" width="94" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="81" y="155" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text)">Stripe</text>
      <rect x="138" y="128" width="94" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="185" y="155" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text)">Adyen</text>

      {/* Command */}
      <rect x="273" y="20" width="234" height="175" rx="10" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.6" />
      <text x="390" y="44" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--teal)">Command</text>
      <text x="390" y="63" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">Reify an action as data</text>
      <rect x="291" y="80" width="198" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--teal)" />
      <text x="390" y="102" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text)">MoveCmd(x, y, id)</text>
      <rect x="291" y="128" width="198" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="390" y="148" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text)">Queue · Retry · Undo</text>
      <text x="390" y="164" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">execute() / compensate()</text>

      {/* Observer */}
      <rect x="530" y="20" width="234" height="175" rx="10" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="647" y="44" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--purple)">Observer / Pub-Sub</text>
      <text x="647" y="63" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">Broadcast WHEN state changes</text>
      <rect x="548" y="80" width="198" height="36" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" />
      <text x="647" y="102" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--text)">Subject.emit(event)</text>
      <rect x="548" y="128" width="94" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="595" y="155" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text)">Metrics</text>
      <rect x="652" y="128" width="94" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="699" y="155" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--text)">Emailer</text>
    </svg>
  );
}

function LapsedListenerSvg() {
  return (
    <svg
      viewBox="0 0 760 190"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 760, margin: '0 auto' }}
      role="img"
      aria-label="Lapsed listener memory leak where a long-lived EventBus retains strong references to closed UI views"
    >
      <defs>
        <marker id="leakArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 9 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="safeArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 9 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="20" y="34" width="180" height="120" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="110" y="64" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">GC Root: EventBus</text>
      <text x="110" y="86" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">App lifetime (hours)</text>
      <rect x="38" y="102" width="144" height="36" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
      <text x="110" y="124" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">listeners: Vec&lt;Fn&gt;</text>

      {/* Leak path */}
      <line x1="200" y1="68" x2="296" y2="68" stroke="var(--danger)" strokeWidth="2.4" markerEnd="url(#leakArrow)" />
      <text x="248" y="58" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">strong ref!</text>
      <rect x="300" y="26" width="210" height="62" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="405" y="52" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--danger)">Closed OrderView #412</text>
      <text x="405" y="70" textAnchor="middle" fontSize="10" fill="var(--text-muted)">+ 12 MB cached DOM / buffer</text>

      <rect x="538" y="26" width="202" height="62" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.4" />
      <text x="639" y="52" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">Never Collected</text>
      <text x="639" y="70" textAnchor="middle" fontSize="10" fill="var(--text-muted)">OOM after ~200 nav cycles</text>

      {/* Fixed path */}
      <line x1="200" y1="128" x2="296" y2="128" stroke="var(--ok)" strokeWidth="2.2" strokeDasharray="5 3" markerEnd="url(#safeArrow)" />
      <text x="248" y="148" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ok)">Abort / Drop</text>
      <rect x="300" y="106" width="210" height="62" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="405" y="132" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ok)">Subscription Handle</text>
      <text x="405" y="150" textAnchor="middle" fontSize="10" fill="var(--text-muted)">unsubscribe() on unmount</text>

      <rect x="538" y="106" width="202" height="62" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.4" />
      <text x="639" y="132" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">O(1) Live Listeners</text>
      <text x="639" y="150" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Flat heap across 10k cycles</text>
    </svg>
  );
}

export const strategyCommandObserverTopic: Topic = {
  id: 'strategy-command-observer',
  number: '5.1',
  title: 'Strategy, Command & Observer Patterns',
  summary:
    'Decoupling algorithms, reified actions, and event broadcasts — and eliminating lapsed-listener memory leaks and re-entrant notification bugs.',
  status: 'ready',
  sections: [
    {
      id: 'strategy-and-command',
      number: '5.1.1',
      title: 'Strategy vs Command: Swapping Algorithms & Reifying Actions',
      depth: 'concept',
      summary:
        'Why behavioral patterns replace rigid inheritance trees with composable runtime objects, and when a function pointer beats a class.',
      terms: ['Strategy', 'Command', 'First-Class Function', 'Idempotency Key', 'Compensation'],
      slides: [
        {
          id: 'behavioral-problem-primer',
          title: 'Why Behavioral Patterns Exist (Vocabulary Primer)',
          subtitle: 'Moving change out of giant if/else blocks and rigid subclasses',
          tag: 'Motivation',
          fragments: 2,
          takeaway: 'Behavioral patterns turn verbs (algorithms, actions, notifications) into replaceable values.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Callout kind="pitfall" title="The Symptom: Branching Rot">
                Every time a team adds a new discount rule, retry policy, or notification channel, a 400-line{' '}
                <code>CheckoutService.process()</code> grows another <code>else if</code> branch and risks breaking
                unrelated checkout paths.
              </Callout>
              <Fragment index={1}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.65rem',
                  }}
                >
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Strategy</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                      An interchangeable algorithm behind a tiny interface (one verb). You pass <em>how</em> to compute.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Command</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                      A request packaged as a data object so it can be logged, queued, retried, or undone later.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Observer</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                      Direct one-to-many push: the producer keeps a list of subscribers and notifies them on state change.
                    </p>
                  </div>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Pub-Sub Broker</div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                      Indirect broadcast through a topic/bus so publishers and subscribers never hold references to each other.
                    </p>
                  </div>
                </div>
              </Fragment>
              <Fragment index={2}>
                <div className="panel-box" style={{ fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                  <strong>Rule of thumb:</strong> In modern languages with closures (Rust, Python, TypeScript, Java lambdas),
                  a single-method Strategy is simply a <em>function argument</em>. Create a named class or struct only when
                  the behavior needs configuration fields, serialization, or multiple coupled methods (like{' '}
                  <code>execute</code> + <code>undo</code>).
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                <strong>Welcome to Chapter 5!</strong> Chapters 1–4 focused on structuring data and classes. Behavioral
                patterns focus on <em>communication and runtime responsibility</em>: how objects collaborate without
                hard-coding each other.
              </p>
              <p>
                Start by noticing the four plain-English words on the canvas. <strong>Strategy</strong> answers
                &ldquo;which algorithm should I run right now?&rdquo; <strong>Command</strong> answers &ldquo;how do I
                turn a method call into a value I can save in a queue or undo stack?&rdquo; <strong>Observer</strong>{' '}
                and <strong>Pub-Sub</strong> answer &ldquo;how do I tell interested listeners that something happened
                without importing all of them?&rdquo;
              </p>
              <p>
                A common trap is over-engineering: if your Strategy has no state and just one method, pass a plain
                function or lambda instead of creating <code>IFooStrategy</code> plus <code>FooStrategyImpl</code>.
              </p>
            </div>
          ),
        },
        {
          id: 'behavioral-trio-diagram',
          title: 'Visual Mental Model: Three Axes of Decoupling',
          subtitle: 'Strategy swaps HOW, Command reifies WHAT, Observer broadcasts WHEN',
          tag: 'Diagram',
          visual: <BehavioralTrioSvg />,
          notes: (
            <div>
              <p>
                Look at the three boxes side by side — each isolates a different reason code changes:
              </p>
              <ul>
                <li>
                  <strong>Left (Strategy):</strong> <code>Checkout</code> owns the workflow (validate cart, record
                  audit log, commit order) and delegates only the payment calculation/provider step to{' '}
                  <code>policy</code>. Adding Adyen never touches Stripe or Checkout.
                </li>
                <li>
                  <strong>Middle (Command):</strong> Instead of calling <code>canvas.move(10, 20)</code> immediately,
                  you construct <code>MoveCmd(10, 20, id)</code>. Because it is plain data, you can serialize it to
                  disk for crash recovery, deduplicate it by <code>id</code> (idempotency key), or push it onto an undo
                  stack.
                </li>
                <li>
                  <strong>Right (Observer / Pub-Sub):</strong> <code>Subject</code> knows nothing about metrics or
                  email formatting. It simply emits an immutable event and lets independent subscribers react.
                </li>
              </ul>
            </div>
          ),
        },
        {
          id: 'command-worked-example',
          title: 'Worked Example: Command Undo Stack & Idempotency',
          subtitle: 'Hand-tracing a 3-step ledger transfer with execute, retry, and compensate',
          tag: 'Worked Example',
          visual: (
            <CodeWalkthrough
              title="Reified Command with Idempotency & Undo"
              filename="commands.py"
              language="python"
              code={`class TransferCommand:
    def __init__(self, cmd_id: str, src: dict, dst: dict, amount: int):
        self.cmd_id = cmd_id
        self.src, self.dst, self.amount = src, dst, amount

    def execute(self, applied: set[str]) -> bool:
        if self.cmd_id in applied:
            return False          # duplicate retry safely ignored
        self.src["bal"] -= self.amount
        self.dst["bal"] += self.amount
        applied.add(self.cmd_id)
        return True

    def undo(self, applied: set[str]) -> None:
        if self.cmd_id not in applied:
            return
        self.src["bal"] += self.amount
        self.dst["bal"] -= self.amount
        applied.remove(self.cmd_id)`}
              steps={[
                {
                  title: '1. Package arguments + idempotency key',
                  lines: [1, 2, 3, 4],
                  explanation:
                    'Suppose A has $100 and B has $50. Creating TransferCommand("t1", A, B, 30) performs ZERO mutation yet.',
                },
                {
                  title: '2. First execute("t1")',
                  lines: [6, 9, 10, 11, 12],
                  explanation:
                    '"t1" is not in applied. Balances become A=$70, B=$80, and applied = {"t1"}. Total stays $150.',
                },
                {
                  title: '3. Network retry replays execute("t1")',
                  lines: [7, 8],
                  explanation:
                    'Because cmd_id is already in applied, execute returns False immediately. A is NOT double-debited!',
                },
                {
                  title: '4. Compensate via undo()',
                  lines: [14, 15, 16, 17, 18, 19],
                  explanation:
                    'Popping "t1" from the undo stack restores A=$100, B=$50 and removes "t1" from applied.',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Walk through the numbers by hand to feel why Command beats a bare method call in distributed and
                interactive systems:
              </p>
              <p>
                Initial state: <code>A = $100</code>, <code>B = $50</code>, <code>applied = empty</code>. Run{' '}
                <code>cmd.execute(applied)</code> once &rarr; <code>A = $70, B = $80</code>. Now imagine the HTTP
                response drops and the client retries the exact same command: <code>cmd_id = "t1"</code> hits the guard
                on line 7 and leaves balances untouched. Without reifying the request with an ID, a retry would silently
                drain another $30 from A.
              </p>
              <p>
                In production payment systems, <code>undo()</code> is usually a <strong>compensating command</strong>{' '}
                (like issuing a refund entry in an append-only ledger) rather than erasing history, so auditors can see
                both the original debit and the reversal.
              </p>
            </div>
          ),
        },
        {
          id: 'strategy-command-check',
          title: 'Checkpoint: Choosing Strategy vs Command',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="You need to support user actions that can be serialized to a background queue, retried safely after a crash, and reversed in LIFO order. Which pattern fits best?"
              options={[
                { id: 'a', label: 'Strategy', detail: 'Pass a different algorithm function to each worker call.' },
                { id: 'b', label: 'Command', detail: 'Reify each action with its payload, idempotency ID, execute(), and undo().' },
                { id: 'c', label: 'Observer', detail: 'Broadcast every keystroke to all registered UI views.' },
                { id: 'd', label: 'Singleton', detail: 'Keep one global service object that mutates shared state.' },
              ]}
              correctId="b"
              explanation="Command turns each request into a first-class data object. That makes queuing, serialization, idempotent retries, and LIFO undo stacks straightforward."
            />
          ),
          notes: (
            <div>
              <p>
                Remember the crisp test: if you only need to <em>swap an algorithm synchronously</em>, use Strategy (or a
                function). The moment you need to <em>store, queue, replay, audit, or undo</em> an invocation over time,
                promote it to a Command.
              </p>
            </div>
          ),
        },
      ],
    },
    {
      id: 'observer-pubsub-leaks',
      number: '5.1.2',
      title: 'Observer & Pub-Sub: Listener Leaks & Re-entrancy',
      depth: 'internals',
      summary:
        'Diagnosing the lapsed-listener memory leak, snapshot iteration during dispatch, and modern RAII/AbortController subscription lifetimes.',
      terms: ['Lapsed Listener Problem', 'WeakReference', 'AbortSignal', 'Re-entrancy', 'Snapshot Dispatch'],
      slides: [
        {
          id: 'lapsed-listener-diagram',
          title: 'Internals: The Lapsed Listener Memory Leak',
          subtitle: 'Why closing a view does not free its memory when a global EventBus holds a callback',
          tag: 'Memory Leak',
          visual: <LapsedListenerSvg />,
          notes: (
            <div>
              <p>
                In garbage-collected languages (Java, JS/TS, C#, Python), the #1 production bug caused by Observer is
                the <strong>Lapsed Listener Problem</strong>. Look at the red path on top:
              </p>
              <p>
                The <code>EventBus</code> lives for the entire lifetime of the process, so it is reachable from a GC
                root. When a short-lived <code>OrderView</code> registers <code>bus.on("price", this.render)</code>,
                the closure captures a <strong>strong reference</strong> to <code>this</code>. When the user closes the
                tab/view, your UI tree drops its pointer — <em>but the EventBus still holds one!</em> Every navigation
                leaks another 12 MB until the process crashes with OOM.
              </p>
              <p>
                The green path shows the fix: bind every subscription to a <strong>lifetime token</strong> (a React{' '}
                <code>useEffect</code> cleanup, an <code>AbortController.signal</code>, or a Rust RAII guard that
                unregisters on <code>Drop</code>).
              </p>
            </div>
          ),
        },
        {
          id: 'observer-reentrancy-seq',
          title: 'Worked Trace: Re-entrancy & Unsubscribe During Emit',
          subtitle: 'Why mutating the listener array mid-loop skips subscribers or crashes',
          tag: 'Mechanism',
          visual: (
            <SequenceDiagram
              title="Safe Snapshot Dispatch vs Mutating In-Place"
              actors={[
                { id: 'bus', label: 'EventBus', sublabel: 'listeners = [A, B, C]' },
                { id: 'a', label: 'Listener A', sublabel: 'one-shot handler' },
                { id: 'b', label: 'Listener B', sublabel: 'audit logger' },
                { id: 'c', label: 'Listener C', sublabel: 'metrics' },
              ]}
              steps={[
                {
                  from: 'bus',
                  to: 'bus',
                  label: 'snapshot = [...listeners]',
                  detail: 'Take a cheap copy (or copy-on-write array) before iterating so mid-emit add/remove never corrupts indices.',
                },
                {
                  from: 'bus',
                  to: 'a',
                  label: 'onEvent(ev)',
                  detail: 'A runs and immediately calls bus.off(A) to unsubscribe itself.',
                },
                {
                  from: 'a',
                  to: 'bus',
                  label: 'off(A)',
                  detail: 'Without snapshot, removing index 0 shifts B to index 0; next loop step i=1 jumps straight to C and silently skips B!',
                  kind: 'fault',
                },
                {
                  from: 'bus',
                  to: 'b',
                  label: 'onEvent(ev)',
                  detail: 'With snapshot dispatch, B still receives the event reliably even though A unsubscribed.',
                  kind: 'return',
                },
                {
                  from: 'bus',
                  to: 'c',
                  label: 'onEvent(ev)',
                  detail: 'C runs last; future emits see only [B, C].',
                  kind: 'return',
                },
              ]}
            />
          ),
          notes: (
            <div>
              <p>
                Two subtle bugs haunt home-grown EventBuses:
              </p>
              <ol>
                <li>
                  <strong>Skipping a neighbor on unsubscribe:</strong> If you loop <code>for (i = 0; i &lt; list.length; i++)</code>{' '}
                  and listener <code>A</code> removes itself at index 0, listener <code>B</code> shifts into slot 0 and
                  gets skipped when <code>i</code> increments to 1! Fix it with <strong>copy-on-write snapshot
                  dispatch</strong> (just like Java&rsquo;s <code>CopyOnWriteArrayList</code> or Node/Browser{' '}
                  <code>EventTarget</code>).
                </li>
                <li>
                  <strong>Infinite re-entrancy / out-of-order delivery:</strong> If listener A mutates the subject and
                  synchronously triggers a second <code>emit(E2)</code> while <code>E1</code> is still halfway through,
                  listener C can observe <code>E2</code> <em>before</em> <code>E1</code>. Queue nested events in a FIFO
                  drain loop to preserve causal ordering.
                </li>
              </ol>
            </div>
          ),
        },
        {
          id: 'observer-leak-quant',
          title: 'Modern Lifetime Fixes & Leak Prevention',
          subtitle: 'Comparing manual unsubscribe, WeakReference, AbortSignal, and reactive Signals',
          tag: 'SOTA 2024–2026',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.65rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">WeakReference Listeners</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <strong>Trap:</strong> Anonymous lambdas have no other owner, so GC collects them immediately and
                    events vanish silently. Good only when caller holds a strong field reference.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">AbortSignal (Web / Node 20+)</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Pass <code>{'{ signal }'}</code> to <code>addEventListener</code>. One{' '}
                    <code>controller.abort()</code> tears down dozens of listeners atomically with zero closure identity
                    tracking.
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="research" title="2024–2026 Trend: Fine-Grained Signals & Structured Concurrency">
                  TC39 Signals, Solid, Angular, Vue, and Svelte 5 runes replace manual string-keyed Observer plumbing
                  with automatic dependency tracking and scope-bound teardown. On the backend, bounded async channels
                  (<code>tokio::sync::broadcast</code>, Go contexts) add backpressure so one slow subscriber cannot
                  OOM the publisher.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice how modern runtimes evolved away from &ldquo;remember to call <code>removeListener</code> with the
                exact same function reference&rdquo;:
              </p>
              <ul>
                <li>
                  <strong>Why WeakReference alone disappoints:</strong> Teams try weak listeners to avoid leaks, only
                  to see callbacks stop firing randomly after a GC cycle because nothing else held a strong reference to
                  the lambda.
                </li>
                <li>
                  <strong>Structured lifetime tokens:</strong> Web/Node&rsquo;s <code>AbortSignal</code> lets a whole
                  request or view share one cancellation handle.
                </li>
                <li>
                  <strong>Backpressure:</strong> In-process EventBuses rarely bound queue growth. For high-throughput
                  streams, prefer a bounded channel with an explicit policy (drop oldest, drop newest, or block).
                </li>
              </ul>
            </div>
          ),
        },
        {
          id: 'observer-check',
          title: 'Checkpoint: Diagnosing a Silent Leak & Skipped Listener',
          tag: 'Check',
          visual: (
            <CheckQuestion
              prompt="A dashboard view opens and closes repeatedly; heap memory climbs by ~8 MB per navigation even though the view is detached from the DOM. Which root cause explains this classic Observer failure?"
              options={[
                { id: 'a', label: 'Virtual dispatch vtable entries are never freed by the runtime.' },
                { id: 'b', label: 'Closing a view creates a new EventBus class on every mount.' },
                { id: 'c', label: 'A long-lived EventBus retains a strong reference to the view callback closure (lapsed listener).' },
                { id: 'd', label: 'Snapshot dispatch copies the view state onto the stack permanently.' },
              ]}
              correctId="c"
              explanation="The GC cannot collect a closed view while a long-lived EventBus (reachable from a GC root) keeps a strong reference to its subscribed listener closure. Pair every subscribe with an explicit unsubscribe or AbortSignal."
            />
          ),
          notes: (
            <div>
              <p>
                When debugging heap snapshots, sort by <em>retained size</em> and trace the retainer path back to a GC
                root. Seeing a global <code>EventEmitter</code>, <code>Subject</code>, or <code>window</code> listener
                array holding your view is the signature of a lapsed listener.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
