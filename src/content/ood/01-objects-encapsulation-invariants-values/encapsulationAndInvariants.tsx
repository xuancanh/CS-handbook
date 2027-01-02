import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
  StateTrace,
} from '@/primitives';

function EncapsulationBoundarySvg() {
  return (
    <svg
      viewBox="0 0 780 265"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Diagram comparing an exposed struct allowing invalid states versus an encapsulated object with a guarded invariant boundary"
    >
      <defs>
        <marker id="encArrowRed" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="encArrowOk" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Exposed data bag */}
      <rect x="20" y="20" width="340" height="225" rx="12" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="190" y="46" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--danger)">
        Anemic Struct (No Boundary)
      </text>

      <rect x="52" y="72" width="276" height="106" rx="8" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.5" strokeDasharray="5 3" />
      <text x="190" y="96" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
        BankAccount (public fields)
      </text>
      <text x="190" y="122" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--danger)">
        balance = -500  // overdraft leak!
      </text>
      <text x="190" y="144" textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill="var(--danger)">
        currency = &quot;&quot;   // empty code!
      </text>
      <text x="190" y="164" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">
        Every caller can mutate directly
      </text>

      <path d="M 90 212 L 130 181" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#encArrowRed)" />
      <path d="M 290 212 L 250 181" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#encArrowRed)" />
      <text x="190" y="228" textAnchor="middle" fontSize="11" fill="var(--danger)">
        12 callers scatter duplicate if-checks
      </text>

      {/* Right: Encapsulated object */}
      <rect x="420" y="20" width="340" height="225" rx="12" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="590" y="46" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ok)">
        Encapsulated Object (Guarded Boundary)
      </text>

      <rect x="452" y="68" width="276" height="120" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="2.2" />
      <rect x="478" y="88" width="224" height="58" rx="6" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.4" />
      <text x="590" y="111" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Private State (_balance, _currency)
      </text>
      <text x="590" y="131" textAnchor="middle" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Invariant: balance &gt;= 0 &amp;&amp; len == 3
      </text>

      <text x="590" y="170" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--ok)">
        Public Gate: open() · deposit() · withdraw()
      </text>

      <path d="M 590 218 L 590 192" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#encArrowOk)" />
      <text x="590" y="233" textAnchor="middle" fontSize="11" fill="var(--ok)">
        Single trusted checkpoint enforces invariant
      </text>
    </svg>
  );
}

function AliasingLeakSvg() {
  return (
    <svg
      viewBox="0 0 780 230"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Diagram showing how returning a raw reference to a private mutable list breaks encapsulation via aliasing"
    >
      <defs>
        <marker id="aliasArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="copyArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Representation Exposure */}
      <rect x="20" y="18" width="350" height="194" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="195" y="42" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--danger)">
        Representation Exposure (Shared Alias)
      </text>

      <rect x="42" y="64" width="128" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="106" y="88" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        Order object
      </text>
      <text x="106" y="106" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        _items -&gt; 0xA4
      </text>

      <rect x="218" y="64" width="132" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="284" y="88" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--danger)">
        Heap List @ 0xA4
      </text>
      <text x="284" y="106" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        [item1, item2]
      </text>

      <path d="M 170 93 L 214 93" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#aliasArrow)" />

      <rect x="42" y="146" width="308" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.4" strokeDasharray="4 3" />
      <text x="196" y="165" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--danger)">
        Caller holds ref to 0xA4: items.clear()
      </text>
      <text x="196" y="180" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Bypasses Order.addItem() &amp; leaves totalPrice stale!
      </text>
      <path d="M 284 146 L 284 126" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#aliasArrow)" />

      {/* Right: Defensive Copy / Read-Only View */}
      <rect x="410" y="18" width="350" height="194" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="585" y="42" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ok)">
        Defensive Copy (Disjoint Memory)
      </text>

      <rect x="432" y="64" width="128" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="496" y="88" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        Order object
      </text>
      <text x="496" y="106" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        _items -&gt; 0xA4
      </text>

      <rect x="606" y="64" width="134" height="58" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="673" y="88" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ok)">
        Private @ 0xA4
      </text>
      <text x="673" y="106" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text)">
        [item1, item2]
      </text>

      <path d="M 560 93 L 602 93" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#copyArrow)" />

      <rect x="432" y="146" width="308" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="586" y="165" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--ok)">
        Caller gets tuple / clone @ 0xF9
      </text>
      <text x="586" y="180" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Mutations on 0xF9 cannot corrupt private @ 0xA4
      </text>
    </svg>
  );
}

export const encapsulationAndInvariantsTopic: Topic = {
  id: 'encapsulation-and-invariants',
  number: '1.1',
  title: 'Encapsulation, Class Invariants & Smart Constructors',
  summary:
    'Why objects hide state behind invariant-preserving gates, how constructors and smart factories make illegal states unrepresentable, and how aliasing breaks private fields at runtime.',
  status: 'ready',
  sections: [
    {
      id: 'ood-s1-1-encapsulation-invariants',
      number: '1.1.1',
      title: 'Protecting State & Defining Class Invariants',
      depth: 'concept',
      summary:
        'Encapsulation is not getters and setters — it is a protective boundary around a class invariant that holds before and after every public method call.',
      terms: ['Encapsulation', 'Class Invariant', 'Information Hiding', 'Representation Invariant'],
      slides: [
        {
          id: 'ood-1-1-1-problem',
          title: 'The Bug That Started Object-Oriented Design',
          subtitle: 'Why dumping raw fields into public structs lets invalid state spread across an entire codebase',
          tag: 'Motivation & Primer',
          fragments: 1,
          takeaway: 'Encapsulation exists to shrink the blast radius of state rules from the whole program down to one class.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Production Incident: Negative Booking Window</div>
                  <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    A hotel reservation service passes a plain dictionary{' '}
                    <code>{'{ checkIn: "2027-05-10", checkOut: "2027-05-07" }'}</code> between
                    twelve functions. Checkout runs before check-in, billing multiplies by{' '}
                    <strong>-3 nights</strong>, and the system refunds the customer instead of
                    charging them.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Plain-English Vocabulary Primer</div>
                  <div className="kv-list">
                    <div>
                      <strong>State:</strong> the data stored inside an object right now (e.g.,{' '}
                      <code>balance = 100</code>).
                    </div>
                    <div>
                      <strong>Class Invariant:</strong> a rule about an object&apos;s state that
                      must ALWAYS be true once it is built (e.g., <code>checkOut &gt; checkIn</code>).
                    </div>
                    <div>
                      <strong>Encapsulation:</strong> bundling private state with the only public
                      operations allowed to read or change it.
                    </div>
                  </div>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="invariant" title="Zero-Assumption Rule">
                  If any caller anywhere in your repo can write <code>booking.checkOut = earlier</code>{' '}
                  directly, then every function receiving a booking has to defensively re-check the
                  date order forever. One forgotten check creates a production bug.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Beginners are often told that encapsulation simply means &ldquo;make fields private
                and add getters and setters.&rdquo; That advice misses the entire point: a public
                <code>setBalance(x)</code> with zero validation gives you the exact same exposure as
                a public field, just with extra typing.
              </p>
              <p>
                In this chapter, treat every object as a tiny fortress guarding one or more{' '}
                <strong>class invariants</strong> — mathematical promises that callers may rely on
                without re-checking them. When you hold a valid <code>DateRange</code> object, you
                should already know <code>start &lt; end</code> without writing another{' '}
                <code>if</code> statement.
              </p>
            </>
          ),
        },
        {
          id: 'ood-1-1-2-boundary-diagram',
          title: 'Visualizing the Encapsulation Boundary',
          subtitle: 'Moving validation from twelve scattered callers into a single trusted gate',
          tag: 'Visual Model',
          visual: <EncapsulationBoundarySvg />,
          notes: (
            <>
              <p>
                Look at the left panel first. The dashed border means <em>nothing prevents direct
                writes</em>. Caller A might check <code>balance &gt;= 0</code>, while Caller B
                forgets during a hotfix and stores <code>-500</code>. Now downstream reporting,
                fraud detection, and ledger sync all disagree on what a negative balance means.
              </p>
              <p>
                Now trace the right panel. The solid green border hides <code>_balance</code> and{' '}
                <code>_currency</code>. The <strong>only</strong> arrows entering the object pass
                through three named domain operations: <code>open()</code>, <code>deposit()</code>,
                and <code>withdraw()</code>. Because no caller can jump over the fence, you only
                have three places to verify instead of hundreds across the entire repository.
              </p>
            </>
          ),
        },
        {
          id: 'ood-1-1-3-worked-example',
          title: 'Hand-Worked Example: BankAccount Invariant Trace',
          subtitle: 'Stepping through four operations on an account starting with balance = 100 USD',
          tag: 'Worked Example',
          fragments: 2,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Invariant Statement</div>
                <div className="mono" style={{ fontSize: '0.85rem', color: 'var(--ok)' }}>
                  I(acct) := (acct._balance &gt;= 0) AND (acct._balance is integer cents) AND (len(acct._currency) == 3)
                </div>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Step 1 &amp; 2 — Valid Transitions</div>
                    <div className="kv-list" style={{ fontSize: '0.82rem' }}>
                      <div>
                        <strong>1. open(10000, &quot;USD&quot;):</strong> check <code>10000 &gt;= 0</code>{' '}
                        (pass), len 3 (pass). State = <strong>$100.00</strong>. Invariant holds.
                      </div>
                      <div>
                        <strong>2. deposit(2550):</strong> check <code>2550 &gt; 0</code> (pass).
                        New balance = <code>10000 + 2550 = 12550</code> ($125.50). Invariant holds.
                      </div>
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Step 3 &amp; 4 — Rejected vs. Boundary</div>
                    <div className="kv-list" style={{ fontSize: '0.82rem' }}>
                      <div>
                        <strong>3. withdraw(20000):</strong> check <code>20000 &lt;= 12550</code>{' '}
                        (FAIL). Throws <code>InsufficientFunds</code>; state stays <strong>$125.50</strong>.
                      </div>
                      <div>
                        <strong>4. withdraw(12550):</strong> check <code>12550 &lt;= 12550</code>{' '}
                        (pass). New balance = <strong>0</strong> ($0.00). Invariant still holds!
                      </div>
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how we store money as integer cents (<code>10000</code> for $100.00) rather
                than binary floating-point numbers like <code>100.0</code>. That prevents silent
                rounding errors like <code>0.1 + 0.2 = 0.30000000000000004</code>.
              </p>
              <p>
                Also pay attention to Step 3: when <code>withdraw(20000)</code> fails, it does not
                partially subtract funds or leave a dirty flag behind. A failed method must leave
                the object in its exact previous valid state — a property known as the{' '}
                <strong>strong exception guarantee</strong>.
              </p>
            </>
          ),
        },
        {
          id: 'ood-1-1-4-check',
          title: 'Retrieval Check: True Encapsulation vs. Ceremony',
          subtitle: 'Verify when hiding fields actually protects a class invariant',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              scenario="class Account { private balance: number; public setBalance(b: number) { this.balance = b; } }"
              prompt="A teammate says this class is properly encapsulated because balance is marked private. What is the best engineering critique?"
              options={[
                {
                  id: 'a',
                  label: 'It still violates encapsulation because setBalance accepts any number, including negatives.',
                  detail: 'No invariant is guarded at the boundary — private syntax alone protects nothing.',
                },
                {
                  id: 'b',
                  label: 'It is properly encapsulated as long as balance is named with a leading underscore.',
                  detail: 'Naming conventions do not enforce invariants at runtime.',
                },
                {
                  id: 'c',
                  label: 'Private fields only matter in C++ and Rust, not in garbage-collected languages.',
                  detail: 'Domain invariants are broken in every language when arbitrary writes are allowed.',
                },
                {
                  id: 'd',
                  label: 'Adding a getter getBalance() will fix the encapsulation problem.',
                  detail: 'Adding a read method does not restrict the unrestricted mutator.',
                },
              ]}
              correctId="a"
              explanation="An unrestricted public setter is semantically identical to a public field. True encapsulation replaces raw field setters with intent-revealing domain methods (deposit, withdraw) that enforce class invariants on every transition."
            />
          ),
          notes: (
            <p>
              Whenever you review a pull request and see <code>getX()</code> paired blindly with an
              unchecked <code>setX(x)</code>, ask yourself: <em>what rule about X would break if
              someone passed 0, -1, NaN, or null?</em> That rule belongs inside the object&apos;s
              public operations.
            </p>
          ),
        },
      ],
    },
    {
      id: 'ood-s1-2-constructors-smart-factories',
      number: '1.1.2',
      title: 'Constructor Guarantees & Smart Constructors',
      depth: 'mechanism',
      summary:
        'How to make half-built or invalid objects impossible to construct using private constructors, factory Result types, and avoiding leaking self during initialization.',
      terms: ['Smart Constructor', 'Factory Method', 'Parse Dont Validate', 'Leaking this'],
      slides: [
        {
          id: 'ood-1-2-1-parse-dont-validate',
          title: 'Two-Phase Init vs. Atomic Construction',
          subtitle: 'Why init() methods breed zombie objects and how smart constructors eliminate them',
          tag: 'Concept Bridge',
          visual: (
            <div className="lab-grid-2">
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                  Anti-Pattern: Two-Phase Construction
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
{`const conn = new DbClient();
// ZOMBIE STATE: socket is null!
// Every method must check:
//   if (!this.initialized) throw ...
conn.init(dsn);`}
                </pre>
                <p style={{ margin: '0.55rem 0 0', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  Callers can forget <code>init()</code> or call it twice, forcing defensive null
                  checks in every method for the rest of the object&apos;s life.
                </p>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                  Pattern: Parse, Don&apos;t Validate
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
{`// Async/fallible factory validates FIRST
const conn = await DbClient.connect(dsn);
// If we hold a DbClient reference,
// its socket is GUARANTEED connected.
await conn.query("SELECT 1");`}
                </pre>
                <p style={{ margin: '0.55rem 0 0', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  The constructor stays private. Invalid inputs fail at the boundary before any
                  instance is ever returned to callers.
                </p>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                &ldquo;Parse, don&apos;t validate&rdquo; (popularized by Alexis King) is one of the
                highest-leverage design rules in modern software engineering. Validation checks a
                raw string and throws away the proof (returning <code>boolean</code>). Parsing
                checks the raw string and returns a <strong>stronger type</strong> (like{' '}
                <code>VerifiedEmail</code> or <code>DbClient</code>) that carries proof in its type.
              </p>
              <p>
                Once you parse at your HTTP or CLI boundary, downstream business logic never needs
                to re-validate again.
              </p>
            </>
          ),
        },
        {
          id: 'ood-1-2-2-rust-newtype',
          title: 'Smart Constructor Walkthrough in Rust',
          subtitle: 'Zero-overhead compile-time guarantee via private tuple fields and Result',
          tag: 'Code Walkthrough',
          visual: (
            <CodeWalkthrough
              title="Rust Newtype Smart Constructor (EmailAddress)"
              filename="email.rs"
              language="rust"
              code={`pub struct EmailAddress(String);

impl EmailAddress {
    pub fn parse(raw: &str) -> Result<Self, &'static str> {
        let trimmed = raw.trim();
        let (local, domain) = trimmed
            .split_once('@')
            .ok_or("missing @ separator")?;
        if local.is_empty() || !domain.contains('.') {
            return Err("invalid email format");
        }
        Ok(Self(trimmed.to_ascii_lowercase()))
    }

    pub fn as_str(&self) -> &str {
        &self.0
    }
}`}
              steps={[
                {
                  title: 'Private inner field locks construction',
                  lines: [1],
                  explanation:
                    'Because the inner String in pub struct EmailAddress(String) has no pub keyword, no external module can write EmailAddress("garbage".into()).',
                  tag: 'Encapsulation',
                },
                {
                  title: 'Explicit fallible factory (parse)',
                  lines: [4, 5, 6, 7, 8],
                  explanation:
                    'parse() returns Result<Self, &str>. Normalizing whitespace and checking for a single @ separator happens exactly once at the system edge.',
                  tag: 'Boundary',
                },
                {
                  title: 'Canonical normalization before wrapping',
                  lines: [9, 10, 11, 12],
                  explanation:
                    'Lowercasing before constructing Self guarantees that "Alice@Example.com" and "alice@example.com" produce identical canonical values.',
                  tag: 'Invariant',
                },
                {
                  title: 'Read-only borrow prevents post-init corruption',
                  lines: [15, 16, 17],
                  explanation:
                    'as_str(&self) returns an immutable &str slice — callers can read or hash the email without ever mutating the underlying bytes.',
                  tag: 'Safety',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Rust&apos;s newtype pattern compiles away completely: at runtime an{' '}
              <code>EmailAddress</code> has the exact same memory layout as a plain{' '}
              <code>String</code> — zero extra heap pointer, zero wrapper object overhead. Yet the
              compiler guarantees no unvalidated string can slip into any function asking for{' '}
              <code>EmailAddress</code>.
            </p>
          ),
        },
        {
          id: 'ood-1-2-3-leaking-this',
          title: 'Subtle Trap: Leaking this Inside a Constructor',
          subtitle: 'Tracing what happens when a constructor registers itself before fields finish initializing',
          tag: 'State Trace',
          visual: (
            <StateTrace
              title="Constructor Escaping Reference Race"
              columns={['Field / Registry', 'Observed Value', 'Transition']}
              steps={[
                {
                  label: 'Enter ctor',
                  summary: 'Memory allocated with default zeroed fields before constructor body starts.',
                  state: {
                    'this.id': '0 (default)',
                    'this.rateLimit': '0 (default)',
                    'globalRegistry': '[]',
                  },
                },
                {
                  label: 'Publish this early',
                  summary: 'Constructor passes this to eventBus.subscribe(this) before setting rateLimit!',
                  status: 'fault',
                  state: {
                    'this.id': '"svc-pay"',
                    'this.rateLimit': '0 (UNINITIALIZED)',
                    'globalRegistry': '[this (partial!)]',
                  },
                },
                {
                  label: 'Worker thread reads',
                  summary: 'Concurrent event triggers handler, sees rateLimit == 0, divides by zero and crashes!',
                  status: 'fault',
                  state: {
                    'this.id': '"svc-pay"',
                    'this.rateLimit': '0 -> ZeroDivisionError',
                    'globalRegistry': '[this (partial!)]',
                  },
                },
                {
                  label: 'Fix: Factory registers after return',
                  summary: 'Build immutable object completely FIRST, then register the finished instance externally.',
                  status: 'ok',
                  state: {
                    'this.id': '"svc-pay"',
                    'this.rateLimit': '500 (valid)',
                    'globalRegistry': '[complete instance]',
                  },
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Step 2 is a classic Java/C++/TypeScript bug called <strong>publishing <code>this</code>{' '}
                during construction</strong>. Because the object is registered on a listener list or
                global cache before the final line of the constructor runs, another thread (or even
                an overridden subclass method!) can observe half-baked fields.
              </p>
              <p>
                Rule of thumb: constructors should only validate and assign their own fields. Wire
                subscriptions, background threads, and cache registrations inside a factory method
                <em>after</em> construction finishes.
              </p>
            </>
          ),
        },
        {
          id: 'ood-1-2-4-check',
          title: 'Retrieval Check: Constructor Failure Modes',
          subtitle: 'Spot the safest design when initialization can fail or register callbacks',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              prompt="You are building a RateLimiter class that must subscribe to a shared ConfigBus. Where should ConfigBus.subscribe(limiter) happen?"
              options={[
                {
                  id: 'a',
                  label: 'On the very first line of the constructor so no config updates are missed.',
                  detail: 'Leaks a partially constructed `this` reference to other threads immediately.',
                },
                {
                  id: 'b',
                  label: 'Inside a static factory method right after the constructor finishes initializing all fields.',
                  detail: 'Guarantees every subscriber sees a completely valid, invariant-preserving object.',
                },
                {
                  id: 'c',
                  label: 'Inside the destructor/finalizer after the limiter is garbage collected.',
                  detail: 'Too late — the limiter needs config while alive.',
                },
                {
                  id: 'd',
                  label: 'Inside an optional lazyInit() method that callers remember to invoke manually.',
                  detail: 'Re-introduces two-phase initialization and zombie states.',
                },
              ]}
              correctId="b"
              explanation="Constructing all fields first and subscribing inside a static factory method prevents leaking `this` during construction while keeping initialization atomic for callers."
            />
          ),
          notes: (
            <p>
              Notice how a static factory method gives you the best of both worlds: callers get a
              single atomic call (no forgotten <code>init()</code>), and the ConfigBus never sees an
              uninitialized object.
            </p>
          ),
        },
      ],
    },
    {
      id: 'ood-s1-3-aliasing-rep-invariants',
      number: '1.1.3',
      title: 'Representation Invariants & Defensive Copying',
      depth: 'internals',
      summary:
        'Proving invariants by induction, stopping representation exposure caused by mutable heap aliases, and comparing defensive copying with Rust ownership.',
      terms: ['Aliasing', 'Representation Exposure', 'Defensive Copy', 'Structural Induction'],
      slides: [
        {
          id: 'ood-1-3-1-aliasing-svg',
          title: 'How Mutable Aliasing Breaks Private Fields',
          subtitle: 'Why marking a field private is defeated if you leak a reference to its heap buffer',
          tag: 'Memory Internals',
          visual: <AliasingLeakSvg />,
          notes: (
            <>
              <p>
                Marking <code>private _items: Item[]</code> only hides the <em>pointer variable</em>{' '}
                inside the object — it does not lock the heap array sitting at address{' '}
                <code>0xA4</code>!
              </p>
              <p>
                If your getter returns <code>this._items</code> directly, any caller can run{' '}
                <code>order.getItems().clear()</code> and wipe the array silently while{' '}
                <code>order._totalPrice</code> still claims $140.00. Always return an immutable
                snapshot, a read-only copy, or a safe view (such as Python&apos;s <code>tuple</code>{' '}
                or Java&apos;s <code>List.copyOf()</code>).
              </p>
            </>
          ),
        },
        {
          id: 'ood-1-3-2-induction-proof',
          title: 'Formal Proof: Invariant Preservation by Induction',
          subtitle: 'The three proof obligations that guarantee an object can never enter an illegal state',
          tag: 'Formal Proof',
          visual: (
            <Derivation
              title="Representation Invariant Induction"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Base Case (Constructors & Factories)',
                  tex: '\\forall\\, x \\in \\text{Args}:\\; P_{\\text{ctor}}(x) \\implies I(\\text{new } C(x))',
                  note: 'Where P_ctor(x) is the constructor precondition on raw inputs x, and I(o) is the class invariant predicate on object o.',
                },
                {
                  label: 'Inductive Step (Every Public Mutator m)',
                  tex: '\\forall\\, o, y:\\; \\big(I(o) \\land P_m(o, y)\\big) \\implies I(o.m(y))',
                  note: 'Assuming invariant I(o) holds before method m runs and input y satisfies m precondition P_m, invariant I still holds after m finishes (even on error rollback).',
                },
                {
                  label: 'Non-Exposure Condition (Aliasing Safety)',
                  tex: '\\text{reachable}(o_{\\text{mut}}) \\cap \\text{callerAliases} = \\emptyset',
                  note: 'No mutable internal sub-object o_mut inside o is reachable via any reference held outside o — preventing unguarded side-door mutations.',
                },
                {
                  label: 'Conclusion (Unreachable Invalid States)',
                  tex: '\\forall\\, \\text{trace } t = [m_1, m_2, \\dots, m_k]:\\; I(o_k) = \\text{true}',
                  note: 'By induction over any finite sequence of k public method calls, the object remains valid for its entire lifetime.',
                },
              ]}
            />
          ),
          notes: (
            <p>
              This tiny three-part checklist explains <em>every</em> encapsulation bug in production.
              Bug in constructors? Step 1 failed. Bug in a mutator leaving partial state after an
              exception? Step 2 failed. Bug because a caller mutated a returned <code>Date</code> or{' '}
              <code>List</code>? Step 3 failed.
            </p>
          ),
        },
        {
          id: 'ood-1-3-3-sota-ownership',
          title: 'Production Triage & Modern Language Defenses',
          subtitle: 'From defensive copying overhead in Java/Python to compile-time borrow checking in Rust',
          tag: 'SOTA & Triage',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-grid-3">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Java / Kotlin</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <code>List.copyOf(items)</code> in compact record constructors performs a
                    shallow defensive copy (O(n) on build, O(1) read). Note: copyOf still shares
                    mutable elements unless elements themselves are immutable.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Rust (Ownership)</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Enforces Step 3 at compile time: either many shared immutable borrows{' '}
                    <code>&amp;T</code> OR one exclusive mutable borrow <code>&amp;mut T</code>. Zero
                    runtime copy cost!
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Python / TypeScript</div>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Use <code>@dataclass(frozen=True)</code> + <code>tuple</code> in Python. In TS,
                    <code>ReadonlyArray&lt;T&gt;</code> checks at compile time only — still clone at
                    untrusted runtime boundaries.
                  </p>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="pitfall" title="Staff Triage: The Classic java.util.Date Leak">
                  Legacy payment systems often stored a caller&apos;s mutable <code>Date</code>{' '}
                  directly in an <code>Invoice</code> field. After creation, the caller reused that
                  same <code>Date</code> object for the next line item, silently rewriting the first
                  invoice&apos;s due date! Fix: replace mutable date objects with immutable{' '}
                  <code>Instant</code> / <code>LocalDate</code> values.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Defensive copying is a lifesaver in GC languages, but deep-copying large graphs on
              every getter can burn CPU and memory. That is why modern engineering favors{' '}
              <strong>immutability by default</strong> (like Java Records, Python frozen tuples, and
              persistent data structures) — immutable values can be safely shared across threads and
              callers with zero copying.
            </p>
          ),
        },
      ],
    },
  ],
};
