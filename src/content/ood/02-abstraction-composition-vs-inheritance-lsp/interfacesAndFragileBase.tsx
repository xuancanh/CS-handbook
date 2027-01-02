import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MetricChart,
  StateTrace,
} from '@/primitives';

function DispatchModesSvg() {
  return (
    <svg
      viewBox="0 0 780 235"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of nominal interface implementation, structural duck typing, and Rust trait dispatch"
    >
      {/* Card 1: Nominal */}
      <rect x="20" y="20" width="234" height="195" rx="10" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="137" y="46" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--accent)">
        Nominal Interface
      </text>
      <text x="137" y="64" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Java · C# · Kotlin
      </text>
      <rect x="38" y="82" width="198" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="137" y="102" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
        class SmtpMailer
      </text>
      <text x="137" y="118" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--accent)">
        implements Mailer
      </text>
      <text x="137" y="154" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">
        Must explicitly declare
      </text>
      <text x="137" y="170" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">
        the contract name
      </text>
      <text x="137" y="196" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        Single vtable pointer
      </text>

      {/* Card 2: Structural */}
      <rect x="273" y="20" width="234" height="195" rx="10" fill="var(--teal-soft)" stroke="var(--teal-border)" strokeWidth="1.5" />
      <text x="390" y="46" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--teal)">
        Structural Interface
      </text>
      <text x="390" y="64" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Go · TypeScript · Python Protocol
      </text>
      <rect x="291" y="82" width="198" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.4" />
      <text x="390" y="102" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
        type SmtpMailer struct
      </text>
      <text x="390" y="118" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--teal)">
        has Send(msg) -&gt; error
      </text>
      <text x="390" y="154" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">
        Satisfied automatically if
      </text>
      <text x="390" y="170" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">
        method shapes match
      </text>
      <text x="390" y="196" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        Go iface: (data*, itab*)
      </text>

      {/* Card 3: Traits */}
      <rect x="526" y="20" width="234" height="195" rx="10" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="643" y="46" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--purple)">
        Traits &amp; Typeclasses
      </text>
      <text x="643" y="64" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Rust · Swift · Haskell
      </text>
      <rect x="544" y="82" width="198" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.4" />
      <text x="643" y="102" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
        impl Mailer for SmtpMailer
      </text>
      <text x="643" y="118" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--purple)">
        T: Mailer or &amp;dyn Mailer
      </text>
      <text x="643" y="154" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">
        Static monomorphization OR
      </text>
      <text x="643" y="170" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">
        explicit fat-pointer dispatch
      </text>
      <text x="643" y="196" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-faint)">
        Zero-cost static default
      </text>
    </svg>
  );
}

function CompositionForwardingSvg() {
  return (
    <svg
      viewBox="0 0 780 220"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Diagram comparing inheritance white-box coupling with composition black-box forwarding"
    >
      <defs>
        <marker id="compRed" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="compOk" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: White-box Inheritance */}
      <rect x="20" y="18" width="350" height="184" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="195" y="42" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--danger)">
        Inheritance (White-Box Self-Dispatch)
      </text>
      <rect x="55" y="64" width="120" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="115" y="88" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        Base.addAll()
      </text>
      <text x="115" y="106" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        calls this.add()
      </text>

      <rect x="215" y="64" width="120" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="275" y="88" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        Sub.add()
      </text>
      <text x="275" y="106" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        count += 1 AGAIN
      </text>

      <path d="M 175 82 L 211 82" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#compRed)" />
      <path d="M 215 108 L 179 108" stroke="var(--danger)" strokeWidth="1.6" strokeDasharray="4 3" markerEnd="url(#compRed)" />
      <text x="195" y="156" textAnchor="middle" fontSize="10.5" fill="var(--danger)">
        Shared `this` loops back into subclass!
      </text>
      <text x="195" y="176" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Base refactor silently breaks subclass
      </text>

      {/* Right: Black-box Composition */}
      <rect x="410" y="18" width="350" height="184" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="585" y="42" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ok)">
        Composition (Black-Box Forwarding)
      </text>
      <rect x="440" y="64" width="132" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="506" y="88" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        Wrapper.addAll()
      </text>
      <text x="506" y="106" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        count += len(xs)
      </text>

      <rect x="610" y="64" width="126" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="673" y="88" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        inner.addAll()
      </text>
      <text x="673" y="106" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">
        calls inner.add()
      </text>

      <path d="M 572 93 L 606 93" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#compOk)" />
      <text x="585" y="156" textAnchor="middle" fontSize="10.5" fill="var(--ok)">
        One-way call boundary — zero re-entry!
      </text>
      <text x="585" y="176" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Insulated from inner implementation details
      </text>
    </svg>
  );
}

export const interfacesAndFragileBaseTopic: Topic = {
  id: 'interfaces-and-fragile-base',
  number: '2.1',
  title: 'Interfaces, Traits, Protocols & the Fragile Base Class Problem',
  summary:
    'Separating abstract behavior contracts from code reuse, diagnosing the Fragile Base Class double-dispatch trap, and favoring black-box composition over inheritance.',
  status: 'ready',
  sections: [
    {
      id: 'ood-s2-1-behavior-contracts',
      number: '2.1.1',
      title: 'Behavior Contracts: Interfaces, Traits & Protocols',
      depth: 'concept',
      summary:
        'How nominal interfaces, structural protocols, and traits let callers depend on what an object can do rather than what concrete class built it.',
      terms: ['Interface', 'Trait', 'Protocol', 'Nominal vs Structural Typing'],
      slides: [
        {
          id: 'ood-2-1-1-primer',
          title: 'Why Concrete Inheritance Locks Codebases Together',
          subtitle: 'Separating "what it promises" (contract) from "how it stores bytes" (implementation)',
          tag: 'Motivation & Primer',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">The Problem</div>
                  <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    An order service directly subclasses <code>SmtpEmailSender</code> so it can
                    call <code>send()</code>. Six months later you need SMS notifications and a
                    fake sender for unit tests — but inheritance married the service to SMTP sockets
                    at compile time.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Plain-English Vocabulary Primer</div>
                  <div className="kv-list">
                    <div>
                      <strong>Interface / Protocol / Trait:</strong> a named list of method
                      signatures (and behavior rules) with no hidden fields.
                    </div>
                    <div>
                      <strong>Polymorphism:</strong> calling the same method name on different
                      types that honor the same contract.
                    </div>
                    <div>
                      <strong>White-Box vs. Black-Box Reuse:</strong> inheritance exposes parent
                      internals (white-box); composition calls only the public contract (black-box).
                    </div>
                  </div>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="invariant" title="Two Different Jobs">
                  <strong>Inheritance</strong> mixes two separate jobs: (1) subtyping (substituting
                  one type for another) and (2) code reuse (inheriting fields and helper methods).
                  Modern OOD splits them: use <strong>interfaces/traits</strong> for subtyping and{' '}
                  <strong>composition</strong> for code reuse.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Think of a wall power outlet. Your laptop charger depends on the outlet&apos;s{' '}
              <em>interface</em> (voltage, frequency, pin shape), not on whether electricity came
              from solar, hydro, or nuclear. Software abstractions work the exact same way: depend
              on a tiny behavior contract, and swap implementations freely.
            </p>
          ),
        },
        {
          id: 'ood-2-1-2-dispatch-svg',
          title: 'Three Ways Modern Languages Express Contracts',
          subtitle: 'Nominal interfaces, Go/TS structural typing, and Rust trait dispatch compared side by side',
          tag: 'Visual Model',
          visual: <DispatchModesSvg />,
          notes: (
            <>
              <p>
                In <strong>nominal typing</strong> (Java, C#), you must write{' '}
                <code>implements Mailer</code> explicitly. That prevents accidental matches, though
                you cannot retrofit an interface onto a third-party class you don&apos;t own.
              </p>
              <p>
                In <strong>structural typing</strong> (Go interfaces, TypeScript interfaces, Python{' '}
                <code>Protocol</code>), any type with the right methods satisfies the contract
                automatically — letting the <em>caller</em> define a tiny interface right where it
                needs it. In <strong>Rust traits</strong>, you get explicit opt-in <em>plus</em> the
                ability to implement your own trait on a foreign type, with zero-cost static
                monomorphization by default.
              </p>
            </>
          ),
        },
        {
          id: 'ood-2-1-3-worked',
          title: 'Hand-Worked Example: NotificationSender Refactor',
          subtitle: 'Replacing a rigid subclass with a single-method Notifier contract',
          tag: 'Worked Example',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                  Before: Rigid Inheritance
                </div>
                <pre
                  className="mono"
                  style={{
                    margin: 0,
                    padding: '0.65rem',
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--bg-code)',
                    fontSize: '0.78rem',
                    overflowX: 'auto',
                  }}
                >
{`class OrderAlerts extends SmtpClient {
  notify(orderId: string) {
    // Married to TCP + SMTP forever!
    // Unit tests try to open port 587.
    this.sendRaw("Order " + orderId);
  }
}`}
                </pre>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                  After: Minimal Contract + Injection
                </div>
                <pre
                  className="mono"
                  style={{
                    margin: 0,
                    padding: '0.65rem',
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--bg-code)',
                    fontSize: '0.78rem',
                    overflowX: 'auto',
                  }}
                >
{`interface Notifier {
  send(msg: string): Promise<void>;
}
class OrderAlerts {
  constructor(private n: Notifier) {}
  notify(id: string) {
    return this.n.send("Order " + id);
  }
}`}
                </pre>
              </div>
            </div>
          ),
          notes: (
            <p>
              Count what we just gained from that 3-line interface: unit tests pass an in-memory{' '}
              <code>FakeNotifier</code> (0 ms, zero network flakiness); production passes{' '}
              <code>SmtpNotifier</code>, <code>SlackNotifier</code>, or a{' '}
              <code>MultiNotifier</code> fan-out wrapper — and <code>OrderAlerts</code> doesn&apos;t
              change a single line!
            </p>
          ),
        },
        {
          id: 'ood-2-1-4-check',
          title: 'Retrieval Check: Structural vs. Nominal Contracts',
          subtitle: 'Identify a practical advantage of Go / TypeScript caller-defined interfaces',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              prompt="You import a third-party PDF library whose struct already has a Write(p []byte) method, and you cannot edit its source code. How does Go's structural interface help?"
              options={[
                {
                  id: 'a',
                  label: 'It forces you to fork the third-party repo and add an implements clause.',
                  detail: 'That is only needed in strictly nominal languages without wrappers.',
                },
                {
                  id: 'b',
                  label: 'It automatically converts all private struct fields into public getters.',
                  detail: 'Interfaces never bypass encapsulation of private fields.',
                },
                {
                  id: 'c',
                  label: 'It eliminates all runtime vtable lookups via reflection.',
                  detail: 'Go interfaces still dispatch dynamically via an itab pointer.',
                },
                {
                  id: 'd',
                  label: 'You can define a tiny io.Writer-style interface in your own package, and the third-party type satisfies it automatically.',
                  detail: 'Zero modification to the upstream library is required.',
                },
              ]}
              correctId="d"
              explanation="Structural interfaces decouple the contract definition from the implementing type. Consumers define only the methods they need, and any existing type with matching signatures conforms automatically."
            />
          ),
          notes: (
            <p>
              Go proverb: &ldquo;Accept interfaces, return structs.&rdquo; Keeping interfaces small
              (1–3 methods) and owned by the caller makes mocking and decoupling almost effortless.
            </p>
          ),
        },
      ],
    },
    {
      id: 'ood-s2-2-fragile-base-class',
      number: '2.1.2',
      title: 'The Fragile Base Class Problem',
      depth: 'mechanism',
      summary:
        'How seemingly harmless edits inside a superclass break subclasses silently through dynamic self-dispatch (Effective Java Item 18).',
      terms: ['Fragile Base Class', 'Dynamic Dispatch', 'Self-Use', 'Re-entrancy'],
      slides: [
        {
          id: 'ood-2-2-1-trap',
          title: 'How a Harmless Base-Class Refactor Breaks Subclasses',
          subtitle: 'The classic InstrumentedHashSet double-counting bug',
          tag: 'Mechanism',
          visual: (
            <Callout kind="pitfall" title="The Self-Use Trap (Effective Java #18)">
              Suppose <code>BaseSet.addAll(items)</code> loops and calls <code>this.add(x)</code>{' '}
              internally. In release v1, a subclass overrides both <code>add()</code> and{' '}
              <code>addAll()</code> to count insertions. In release v1, maybe <code>BaseSet</code>{' '}
              did NOT call <code>this.add()</code> — everything passed! In release v2, the library
              author &ldquo;cleans up&rdquo; <code>BaseSet.addAll()</code> to call{' '}
              <code>this.add(x)</code>. Suddenly every subclass in the wild{' '}
              <strong>silently double-counts every bulk insert</strong> without changing a single
              line of subclass code.
            </Callout>
          ),
          notes: (
            <p>
              The Fragile Base Class problem proves that inheritance breaks encapsulation{' '}
              <em>upward and downward</em>. A subclass cannot be safely written without knowing
              every private internal call pattern of its superclass — and the superclass cannot be
              safely refactored without risking every subclass ever written against it.
            </p>
          ),
        },
        {
          id: 'ood-2-2-2-code',
          title: 'Code Walkthrough: Double-Counting via super().add_all()',
          subtitle: 'Line-by-line Python trace of dynamic dispatch routing back into the child class',
          tag: 'Code Walkthrough',
          visual: (
            <CodeWalkthrough
              title="Fragile Base Class: InstrumentedSet vs. BaseSet"
              filename="fragile_base.py"
              language="python"
              code={`class BaseSet:
    def __init__(self) -> None:
        self._data: set[str] = set()

    def add(self, item: str) -> None:
        self._data.add(item)

    def add_all(self, items: list[str]) -> None:
        for item in items:
            self.add(item)  # dynamic dispatch to SUBCLASS!

class CountingSet(BaseSet):
    def __init__(self) -> None:
        super().__init__()
        self.add_count = 0

    def add(self, item: str) -> None:
        self.add_count += 1
        super().add(item)

    def add_all(self, items: list[str]) -> None:
        self.add_count += len(items)
        super().add_all(items)  # triggers line 10 callback!`}
              steps={[
                {
                  title: 'BaseSet.add_all calls self.add(item)',
                  lines: [8, 9, 10],
                  explanation:
                    'Because self refers to the CountingSet instance at runtime, line 10 dispatches dynamically to CountingSet.add(), NOT BaseSet.add()!',
                  tag: 'Self-Use',
                },
                {
                  title: 'CountingSet.add increments add_count',
                  lines: [17, 18, 19],
                  explanation:
                    'Every single item passed through line 10 hits add_count += 1 a second time.',
                  tag: 'Re-entry',
                },
                {
                  title: 'CountingSet.add_all already counted len(items)',
                  lines: [21, 22, 23],
                  explanation:
                    'Calling add_all(["a", "b", "c"]) sets add_count = 3, calls super().add_all, and finishes with add_count = 6 while len(_data) = 3!',
                  tag: 'Bug',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Even worse: suppose you &ldquo;fix&rdquo; <code>CountingSet</code> by deleting the{' '}
              <code>add_count += len(items)</code> line in <code>add_all</code>. If{' '}
              <code>BaseSet</code> v3 later optimizes <code>add_all</code> to call a C builtin{' '}
              <code>self._data.update(items)</code> without calling <code>self.add()</code>, your
              count silently drops to <strong>0</strong>! You simply cannot win when coupled to
              superclass internals.
            </p>
          ),
        },
        {
          id: 'ood-2-2-3-trace',
          title: 'Step-by-Step Dynamic Dispatch State Trace',
          subtitle: 'Watch self bounce between child and parent frames during add_all(["a", "b", "c"])',
          tag: 'State Trace',
          visual: (
            <StateTrace
              title="Re-entrant Call Stack on CountingSet.add_all(['a', 'b', 'c'])"
              columns={['Runtime Slot', 'Value', 'Transition']}
              steps={[
                {
                  label: 'Initial',
                  summary: 'Empty CountingSet created.',
                  state: {
                    'activeMethod': '(none)',
                    'add_count': '0',
                    'len(_data)': '0',
                  },
                },
                {
                  label: 'Child add_all',
                  summary: 'CountingSet.add_all adds len(items)=3, then calls super().add_all.',
                  state: {
                    'activeMethod': 'CountingSet.add_all',
                    'add_count': '3',
                    'len(_data)': '0',
                  },
                },
                {
                  label: 'Parent self-call',
                  summary: 'BaseSet.add_all calls self.add("a") -> jumps BACK to CountingSet.add!',
                  status: 'fault',
                  state: {
                    'activeMethod': 'CountingSet.add("a")',
                    'add_count': '4 (double counted!)',
                    'len(_data)': '1',
                  },
                },
                {
                  label: 'Finish loop',
                  summary: 'After "b" and "c", set holds 3 items but add_count reports 6.',
                  status: 'fault',
                  state: {
                    'activeMethod': 'returned',
                    'add_count': '6 (WRONG: 2x)',
                    'len(_data)': '3',
                  },
                },
              ]}
            />
          ),
          notes: (
            <p>
              This exact bug happens in real-world Java, C#, Python, and TypeScript frameworks every
              year. It is why Joshua Bloch&apos;s famous advice is &ldquo;design and document for
              inheritance, or else prohibit it&rdquo; (<code>final</code> classes by default in
              Kotlin and Rust!).
            </p>
          ),
        },
        {
          id: 'ood-2-2-4-check',
          title: 'Retrieval Check: Fixing Fragile Base Class',
          subtitle: 'Choose the fix that survives ALL future versions of BaseSet',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              prompt="How do you make CountingSet immune to whether BaseSet.add_all() calls self.add() internally or not?"
              options={[
                {
                  id: 'a',
                  label: 'Stop subclassing BaseSet; wrap a private Set instance and forward calls to it (composition).',
                  detail: 'Internal self-calls inside the wrapped Set never bounce back into the wrapper.',
                },
                {
                  id: 'b',
                  label: 'Delete the count increment in add_all and assume BaseSet will always call self.add().',
                  detail: 'Breaks silently the moment BaseSet optimizes add_all to a bulk copy.',
                },
                {
                  id: 'c',
                  label: 'Add a global boolean flag inside_add_all to suppress double counting.',
                  detail: 'Fragile, non-reentrant, and breaks under concurrency/threads.',
                },
                {
                  id: 'd',
                  label: 'Copy-paste all private fields from BaseSet using reflection.',
                  detail: 'Even tighter coupling to undocumented internal field names.',
                },
              ]}
              correctId="a"
              explanation="Composition isolates the wrapper behind the public Set interface. Whether the inner Set implements add_all with a loop or a native memcpy, its self-calls stay inside inner and never corrupt CountingSet."
            />
          ),
          notes: (
            <p>
              Even better: in production code you can also extract a tiny reusable{' '}
              <code>ForwardingSet</code> base wrapper once, then stack logging, counting, or
              metrics wrappers effortlessly on top of any <code>Set</code> implementation.
            </p>
          ),
        },
      ],
    },
    {
      id: 'ood-s2-3-composition-forwarding',
      number: '2.1.3',
      title: 'Composition, Forwarding & Delegation Costs',
      depth: 'internals',
      summary:
        'Visualizing one-way forwarding, measuring memory/indirection costs honestly, and comparing Go struct embedding with explicit wrappers.',
      terms: ['Composition', 'Forwarding', 'Delegation', 'Go Struct Embedding'],
      slides: [
        {
          id: 'ood-2-3-1-forwarding-svg',
          title: 'White-Box Inheritance vs. Black-Box Forwarding',
          subtitle: 'Why breaking the bidirectional this loop restores true encapsulation',
          tag: 'Internals Diagram',
          visual: <CompositionForwardingSvg />,
          notes: (
            <p>
              Look closely at the arrows. On the left, <code>Base</code> calls back into{' '}
              <code>Sub</code> because they share a single <code>this</code> pointer. On the right,
              <code>Wrapper</code> holds a completely separate <code>inner</code> reference. Calls
              travel strictly one way — from outer wrapper to inner contract — so internal changes
              to <code>inner</code> can never hijack <code>Wrapper</code>.
            </p>
          ),
        },
        {
          id: 'ood-2-3-2-cost-chart',
          title: 'Honest Cost Check: Forwarding & Dynamic Dispatch Overhead',
          subtitle: 'Why composition is fast enough for 99.9% of code — and where hot loops notice',
          tag: 'Cost Model',
          visual: (
            <MetricChart
              title="Approximate Call Overhead per Invocation (Modern x86-64 CPU)"
              defaultScale="log"
              items={[
                {
                  label: 'Direct / Rust static generic call (inlined)',
                  sublabel: 'Compiler monomorphizes & removes call',
                  value: 0.3,
                  displayValue: '~0.3 ns',
                  tone: 'ok',
                },
                {
                  label: 'Non-virtual wrapper call (predictable)',
                  sublabel: 'Single direct branch, often inlined',
                  value: 1.2,
                  displayValue: '~1.2 ns',
                  tone: 'teal',
                },
                {
                  label: 'Interface / vtable dispatch (monomorphic)',
                  sublabel: 'CPU branch predictor hits inline cache',
                  value: 2.5,
                  displayValue: '~2.5 ns',
                  tone: 'accent',
                },
                {
                  label: 'Network / DB round-trip (context anchor)',
                  sublabel: '1,000,000 ns = 1 ms local RPC',
                  value: 1000000,
                  displayValue: '~1 ms',
                  tone: 'warn',
                },
              ]}
              footnote="Toggle Linear vs. Log10 scale: one wrapper layer (~1-3 ns) is 300,000x smaller than a single 1 ms RPC. Only tight inner loops (audio/DSP/game physics) need static dispatch."
            />
          ),
          notes: (
            <p>
              Engineers sometimes avoid interfaces and wrappers &ldquo;for performance.&rdquo;
              Looking at the numbers cures premature optimization quickly: an extra vtable lookup is
              ~2 nanoseconds, whereas a single database query or JSON parse is hundreds of thousands
              to millions of nanoseconds. Reserve static monomorphization (Rust generics, C++
              templates) for genuine hot loops measured by a profiler.
            </p>
          ),
        },
        {
          id: 'ood-2-3-3-embedding-trap',
          title: 'Language Nuance: Go Embedding Is Forwarding, Not Subtyping',
          subtitle: 'Why embedded structs never trigger the Fragile Base Class bug — and the surprise that follows',
          tag: 'Language Internals',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">How Go Struct Embedding Works</div>
                <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  Embedding <code>Base</code> inside <code>Outer</code> auto-generates forwarding
                  methods so callers can write <code>outer.Foo()</code>. Crucially, the receiver
                  passed to <code>Base.Foo()</code> is still <strong><code>*Base</code></strong>,
                  never <code>*Outer</code>!
                </p>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Kotlin &amp; Rust Ergonomics</div>
                <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  <strong>Kotlin:</strong> built-in delegation syntax{' '}
                  <code>class CountingSet(inner: MutableSet&lt;T&gt;) : MutableSet&lt;T&gt; by inner</code>{' '}
                  generates zero-boilerplate forwarding safely.
                  <br />
                  <strong>Rust:</strong> explicit forwarding or helper macros keep ownership and
                  trait bounds visible.
                </p>
              </div>
            </div>
          ),
          notes: (
            <p>
              That Go nuance trips up developers coming from Java: embedding eliminates the Fragile
              Base Class bug precisely because the inner struct never sees the outer wrapper! It is
              syntactic sugar for composition + forwarding, not classical inheritance.
            </p>
          ),
        },
      ],
    },
  ],
};
