import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MetricChart,
  SequenceDiagram,
} from '@/primitives';

function CreationalBoundarySvg() {
  return (
    <svg
      viewBox="0 0 780 225"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Diagram comparing scattered `new` calls against a single composition root using Builder, Abstract Factory, and Dependency Injection"
    >
      <defs>
        <marker id="crRed" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="crOk" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Scattered new */}
      <rect x="20" y="18" width="350" height="188" rx="10" fill="var(--danger-soft)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="195" y="42" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--danger)">
        Scattered Construction (Hard-Coded `new`)
      </text>
      <rect x="44" y="68" width="128" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="108" y="94" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text)">
        OrderService
      </text>
      <rect x="218" y="68" width="128" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="282" y="94" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text)">
        new PgClient(...)
      </text>
      <path d="M 172 90 L 214 90" stroke="var(--danger)" strokeWidth="1.8" markerEnd="url(#crRed)" />
      <text x="195" y="144" textAnchor="middle" fontSize="10.5" fill="var(--danger)">
        Mixes construction with business logic!
      </text>
      <text x="195" y="164" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        Impossible to swap fake DB or reuse pool
      </text>

      {/* Right: Separated Composition Root */}
      <rect x="410" y="18" width="350" height="188" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="585" y="42" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ok)">
        Separated Wiring (Composition Root)
      </text>
      <rect x="434" y="64" width="302" height="38" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="585" y="87" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        main() Composition Root (Builder + Factory)
      </text>
      <rect x="434" y="132" width="136" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="502" y="159" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text)">
        OrderService(repo)
      </text>
      <rect x="600" y="132" width="136" height="46" rx="6" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="668" y="159" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text)">
        PgRepo / FakeRepo
      </text>
      <path d="M 502 102 L 502 128" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#crOk)" />
      <path d="M 668 102 L 668 128" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#crOk)" />
      <text x="585" y="196" textAnchor="middle" fontSize="10" fill="var(--ok)">
        Business classes only RECEIVE ready dependencies
      </text>
    </svg>
  );
}

export const creationalPatternsModernTopic: Topic = {
  id: 'creational-patterns-modern',
  number: '4.1',
  title: 'Builder, Abstract Factory & Dependency Injection',
  summary:
    'Separating object construction from business execution with Builders, Abstract Factories, and compile-time or manual Dependency Injection — plus modern Go, Rust, and TS idioms.',
  status: 'ready',
  sections: [
    {
      id: 'ood-s4-1-creational-primer',
      number: '4.1.1',
      title: 'Decoupling Construction from Use',
      depth: 'concept',
      summary:
        'Why calling new ConcreteThing() deep inside business logic traps systems in rigid wiring, and which creational pattern solves each distinct problem.',
      terms: ['Builder', 'Abstract Factory', 'Dependency Injection', 'Composition Root'],
      slides: [
        {
          id: 'ood-4-1-1-primer',
          title: 'The Telescoping Constructor & Hidden-Dependency Problem',
          subtitle: 'Why building complex objects and wiring graphs belong outside business logic',
          tag: 'Motivation & Primer',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Pain Without Creational Patterns</div>
                  <pre
                    className="mono"
                    style={{
                      margin: 0,
                      padding: '0.65rem',
                      borderRadius: 'var(--radius-sm)',
                      background: 'var(--bg-code)',
                      fontSize: '0.77rem',
                      overflowX: 'auto',
                    }}
                  >
{`new HttpClient(
  "https://api.example.com",
  5000, 3, true, null, true, false
); // What do those 4 booleans mean?!`}
                  </pre>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Plain-English Vocabulary Primer</div>
                  <div className="kv-list">
                    <div>
                      <strong>Builder:</strong> constructs ONE complex object step by step with
                      named fields, defaults, and final invariant checks.
                    </div>
                    <div>
                      <strong>Abstract Factory:</strong> creates a cohesive <em>family</em> of
                      matching objects (e.g., AWS S3 + SQS + IAM vs. local mocks).
                    </div>
                    <div>
                      <strong>Dependency Injection (DI):</strong> passing ready dependencies IN
                      through constructors instead of calling <code>new</code> inside.
                    </div>
                  </div>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="invariant" title="Single Wiring Point">
                  Keep <strong>use</strong> and <strong>construction</strong> separate. Gather all{' '}
                  <code>new</code> calls for your application into one startup{' '}
                  <strong>Composition Root</strong> (typically <code>main()</code> or a single
                  bootstrap module).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Every creational pattern simply moves the decision of <em>&ldquo;which concrete class
              and which options?&rdquo;</em> to the outer edge of the system. Core business logic
              becomes clean, deterministic, and trivial to test with in-memory fakes.
            </p>
          ),
        },
        {
          id: 'ood-4-1-2-svg',
          title: 'Visualizing Construction Separation',
          subtitle: 'Moving new PgClient() out of OrderService into main()',
          tag: 'Visual Model',
          visual: <CreationalBoundarySvg />,
          notes: (
            <p>
              Notice how small the mental model really is: on the left, <code>OrderService</code>{' '}
              reaches out and constructs its own database connection (making reuse of a shared
              connection pool impossible and forcing tests to touch Postgres). On the right,{' '}
              <code>main()</code> wires the graph once and hands every service only the interfaces
              it needs.
            </p>
          ),
        },
        {
          id: 'ood-4-1-3-worked',
          title: 'Hand-Worked Decision Matrix: Builder vs. Factory vs. DI',
          subtitle: 'Choosing the lightest creational tool for each scenario',
          tag: 'Worked Example',
          visual: (
            <div className="panel-box">
              <div className="panel-box-title">Pick the Simplest Pattern That Fits</div>
              <table className="state-trace-table">
                <thead>
                  <tr>
                    <th>Symptom in Code</th>
                    <th>Right Tool</th>
                    <th>Modern Equivalent</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>8+ optional config fields with cross-field validation</td>
                    <td style={{ fontWeight: 700, color: 'var(--accent)' }}>Builder</td>
                    <td>Go functional options · Rust typestate builder · TS config object</td>
                  </tr>
                  <tr>
                    <td>Must guarantee matching pairs (LightTheme Btn + Input; Cloud vs. Local)</td>
                    <td style={{ fontWeight: 700, color: 'var(--purple)' }}>Abstract Factory</td>
                    <td>Record of constructor functions / trait provider struct</td>
                  </tr>
                  <tr>
                    <td>Service needs clock, logger, repo, and payment gateway</td>
                    <td style={{ fontWeight: 700, color: 'var(--ok)' }}>Constructor DI</td>
                    <td>Plain constructor args wired in <code>main()</code> (or Wire / Fx)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          ),
          notes: (
            <p>
              Don&apos;t reach for a heavyweight reflection-based DI container on day one! Plain
              manual constructor injection in <code>main()</code> covers small and medium services
              with zero magic, instant startup, and crystal-clear stack traces.
            </p>
          ),
        },
        {
          id: 'ood-4-1-4-check',
          title: 'Retrieval Check: Choosing the Right Creational Pattern',
          subtitle: 'Match the problem statement to Builder, Abstract Factory, or DI',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              prompt="Your app runs in two environments: AWS (needs S3Storage + SqsQueue + KmsSigner together) and Local (needs FsStorage + MemQueue + LocalSigner together). Mixing S3 with MemQueue would break consistency. Which pattern fits best?"
              options={[
                {
                  id: 'a',
                  label: 'A global Singleton holding whichever queue was initialized last.',
                  detail: 'Global mutable state risks mixing environments and breaks parallel tests.',
                },
                {
                  id: 'b',
                  label: 'Abstract Factory (CloudInfraFactory returning a matching storage + queue + signer family).',
                  detail: 'Guarantees compatible product families are created together as one unit.',
                },
                {
                  id: 'c',
                  label: 'A Flyweight pool deduplicating signer strings.',
                  detail: 'Flyweight optimizes memory sharing, not cohesive family creation.',
                },
                {
                  id: 'd',
                  label: 'Calling new S3Storage() inside every controller with an if(isLocal) branch.',
                  detail: 'Duplicates environment branching everywhere and makes mismatch bugs easy.',
                },
              ]}
              correctId="b"
              explanation="Abstract Factory excels when you must construct coordinated families of objects that belong together (AWS vs. Local) so callers can never accidentally pair incompatible implementations."
            />
          ),
          notes: (
            <p>
              That is the exact distinction between Factory Method (creates <em>one</em> product)
              and Abstract Factory (creates a <em>coherent suite</em> of related products).
            </p>
          ),
        },
      ],
    },
    {
      id: 'ood-s4-2-builder-di-internals',
      number: '4.1.2',
      title: 'Typestate Builders, DI Wiring & Service Locator Trap',
      depth: 'mechanism',
      summary:
        'Using Rust typestate to turn missing Builder fields into compile errors, tracing DI composition roots, and comparing manual vs. reflection container costs.',
      terms: ['Typestate Builder', 'Service Locator', 'Reflection DI', 'Manual Wiring'],
      slides: [
        {
          id: 'ood-4-2-1-rust-builder',
          title: 'Code Walkthrough: Rust Typestate Builder',
          subtitle: 'Making it a COMPILE ERROR to call .build() before setting required fields',
          tag: 'Code Walkthrough',
          visual: (
            <CodeWalkthrough
              title="Compile-Time Checked Typestate Builder"
              filename="client_builder.rs"
              language="rust"
              code={`pub struct NoUrl;
pub struct HasUrl(String);

pub struct ClientBuilder<U> {
    url: U,
    timeout_ms: u64,
}

impl ClientBuilder<NoUrl> {
    pub fn new() -> Self {
        Self { url: NoUrl, timeout_ms: 5_000 }
    }
    pub fn url(self, url: impl Into<String>) -> ClientBuilder<HasUrl> {
        ClientBuilder { url: HasUrl(url.into()), timeout_ms: self.timeout_ms }
    }
}

impl ClientBuilder<HasUrl> {
    pub fn build(self) -> HttpClient {
        HttpClient { url: self.url.0, timeout_ms: self.timeout_ms }
    }
}`}
              steps={[
                {
                  title: 'Marker types encode builder progress in the type',
                  lines: [1, 2, 4, 5, 6, 7],
                  explanation:
                    'NoUrl is a zero-sized type (0 bytes at runtime). ClientBuilder<NoUrl> literally cannot carry a missing URL into build().',
                  tag: 'Typestate',
                },
                {
                  title: 'url() transitions state from NoUrl -> HasUrl',
                  lines: [13, 14, 15],
                  explanation:
                    'Calling .url("https://...") consumes self and returns a brand-new type ClientBuilder<HasUrl>.',
                  tag: 'Transition',
                },
                {
                  title: 'build() exists ONLY on ClientBuilder<HasUrl>',
                  lines: [18, 19, 20, 21],
                  explanation:
                    'Forgetting .url() does not crash at runtime — it refuses to compile! Zero runtime overhead.',
                  tag: 'Safety',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Classical Java builders check required fields at runtime inside <code>build()</code>{' '}
              and throw <code>IllegalStateException</code> if one was forgotten. Rust&apos;s
              typestate builder shifts that check into the compiler with <strong>zero bytes</strong>{' '}
              of extra runtime cost — the exact same trick works via phantom generics in TypeScript
              and Scala too!
            </p>
          ),
        },
        {
          id: 'ood-4-2-2-di-sequence',
          title: 'Dependency Injection vs. the Service Locator Anti-Pattern',
          subtitle: 'Why pulling dependencies from a global container hides your class contract',
          tag: 'Sequence Trace',
          visual: (
            <SequenceDiagram
              title="Honest Constructor DI Graph Startup (Bottom-Up DAG)"
              actors={[
                { id: 'main', label: 'main() Root' },
                { id: 'repo', label: 'PgOrderRepo' },
                { id: 'svc', label: 'OrderService' },
                { id: 'http', label: 'HTTP Router' },
              ]}
              steps={[
                {
                  from: 'main',
                  to: 'repo',
                  label: 'Construct leaf adapter (with pool)',
                  detail: 'Create concrete DB repository once at startup — zero hidden globals.',
                },
                {
                  from: 'main',
                  to: 'svc',
                  label: 'Inject repo into OrderService(repo)',
                  detail: 'Constructor signature explicitly advertises every dependency it needs.',
                },
                {
                  from: 'main',
                  to: 'http',
                  label: 'Inject svc into HTTP Router(svc)',
                  detail: 'Acyclic wiring verified before port 8080 accepts a single request!',
                  kind: 'return',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Compare that against a <strong>Service Locator</strong>{' '}
              (<code>const repo = Container.get(&quot;OrderRepo&quot;)</code>). A Service Locator
              looks convenient, yet it makes a class lie about its constructor — callers only learn
              it needs <code>OrderRepo</code> when a unit test crashes at runtime with{' '}
              <code>BindingNotFound</code>!
            </p>
          ),
        },
        {
          id: 'ood-4-2-3-startup-cost',
          title: 'DI Wiring Trade-Offs: Manual vs. Compile-Time vs. Runtime Reflection',
          subtitle: 'Startup latency and failure-detection differences in production services',
          tag: 'Cost Model',
          visual: (
            <MetricChart
              title="Typical Container Initialization Overhead (100-Service Backend)"
              defaultScale="log"
              items={[
                {
                  label: 'Manual main() constructor wiring',
                  sublabel: 'Errors caught at compile time',
                  value: 0.2,
                  displayValue: '~0.2 ms',
                  tone: 'ok',
                },
                {
                  label: 'Compile-time codegen (Google Wire / Dagger)',
                  sublabel: 'Generates plain constructor calls',
                  value: 0.5,
                  displayValue: '~0.5 ms',
                  tone: 'teal',
                },
                {
                  label: 'Runtime reflection scan (classic Spring/Guice)',
                  sublabel: 'Classpath scan + proxy generation',
                  value: 1800,
                  displayValue: '~1.8 s',
                  tone: 'warn',
                },
              ]}
              footnote="In serverless / Lambda / CLI tools, reflection DI cold-start latency can dominate tail latency; AOT / compile-time wiring (Spring AOT, Quarkus, Dagger, Wire) eliminates scanning overhead."
            />
          ),
          notes: (
            <p>
              Notice how the 2024–2026 ecosystem has converged back toward compile-time wiring
              (Quarkus, Micronaut, Spring Boot AOT, Go Wire, Rust explicit constructors). You keep
              all the testability benefits of DI while catching missing or cyclic dependencies at
              compile time instead of 2 AM during a pod rollout.
            </p>
          ),
        },
        {
          id: 'ood-4-2-4-check',
          title: 'Retrieval Check: Constructor DI vs. Service Locator',
          subtitle: 'Spot why Service Locator hurts maintainability and testability',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              prompt="A class has a zero-argument constructor `new BillingService()`, yet internally calls `GlobalLocator.resolve('TaxClient')` inside charge(). Why is this considered an anti-pattern compared to constructor DI?"
              options={[
                {
                  id: 'a',
                  label: 'It uses slightly more stack memory than passing a pointer.',
                  detail: 'Memory difference is negligible.',
                },
                {
                  id: 'b',
                  label: 'It prevents creating more than one BillingService instance.',
                  detail: 'Multiple instances can still exist.',
                },
                {
                  id: 'c',
                  label: 'It hides mandatory dependencies from the type signature, turning missing bindings into silent runtime crashes during tests or deploys.',
                  detail: 'Callers cannot tell what BillingService needs without reading its implementation.',
                },
                {
                  id: 'd',
                  label: 'Service Locator cannot resolve interfaces, only concrete strings.',
                  detail: 'Even typed Service Locators still hide dependencies from constructors.',
                },
              ]}
              correctId="c"
              explanation="Constructor DI makes dependencies explicit and compiler-checked at the boundary. Service Locator hides them inside method bodies, breaking modularity and causing late runtime failures."
            />
          ),
          notes: (
            <p>
              Always remember: <strong>explicit dependencies make honest constructors</strong>. If
              a constructor grows beyond 6–7 parameters, that is actually a helpful signal that the
              class is doing too much and wants an SRP split!
            </p>
          ),
        },
      ],
    },
    {
      id: 'ood-s4-3-modern-creational-sota',
      number: '4.1.3',
      title: 'Modern Idioms: Functional Options & Config Structs',
      depth: 'sota',
      summary:
        'How Go, Rust, and TypeScript replace verbose GoF Builder hierarchies with concise language-native idioms.',
      terms: ['Functional Options', 'Struct Update Syntax', 'Config Object'],
      slides: [
        {
          id: 'ood-4-3-1-idioms',
          title: 'Same Builder Intent, Three Modern Language Idioms',
          subtitle: 'Go Functional Options vs. Rust Default Structs vs. TS Options Object',
          tag: 'Cross-Language SOTA',
          visual: (
            <div className="lab-grid-3">
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Go Functional Options</div>
                <pre
                  className="mono"
                  style={{
                    margin: 0,
                    padding: '0.55rem',
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--bg-code)',
                    fontSize: '0.73rem',
                    overflowX: 'auto',
                  }}
                >
{`srv := NewServer(
  addr,
  WithTimeout(5*time.Second),
  WithMaxConns(1024),
)`}
                </pre>
                <p style={{ margin: '0.4rem 0 0', fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                  Closures mutate private config; zero breaking changes when adding options.
                </p>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Rust Default + Update</div>
                <pre
                  className="mono"
                  style={{
                    margin: 0,
                    padding: '0.55rem',
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--bg-code)',
                    fontSize: '0.73rem',
                    overflowX: 'auto',
                  }}
                >
{`let cfg = Config {
  timeout_ms: 5000,
  ..Default::default()
};`}
                </pre>
                <p style={{ margin: '0.4rem 0 0', fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                  No boilerplate Builder class needed when fields are plain validated values.
                </p>
              </div>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">TypeScript Options Bag</div>
                <pre
                  className="mono"
                  style={{
                    margin: 0,
                    padding: '0.55rem',
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--bg-code)',
                    fontSize: '0.73rem',
                    overflowX: 'auto',
                  }}
                >
{`const client = createClient({
  baseUrl,
  timeoutMs: 5000,
  retries: 3,
});`}
                </pre>
                <p style={{ margin: '0.4rem 0 0', fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                  Named keys kill Connascence of Position without any Builder class.
                </p>
              </div>
            </div>
          ),
          notes: (
            <p>
              Notice the theme of modern OOD: <strong>keep the problem and intent, shed the
              ceremony</strong>. GoF wrote Builder in 1994 for C++ and Smalltalk without named
              arguments or default field syntax. In TypeScript or Python, a plain typed options
              object + smart constructor often replaces 80 lines of Builder boilerplate in 6 lines!
            </p>
          ),
        },
        {
          id: 'ood-4-3-2-pitfall',
          title: 'Production Pitfall: Mutable Builders Reused Across Requests',
          subtitle: 'Why a Builder object itself must never be shared across threads',
          tag: 'Production Triage',
          visual: (
            <Callout kind="pitfall" title="Shared Builder Race Condition">
              A developer cached a single <code>HttpRequestBuilder</code> as a singleton to
              &ldquo;save allocations.&rdquo; Under concurrency, Request A called{' '}
              <code>.header(&quot;Authorization&quot;, tokenA)</code>, Request B overwrote it with{' '}
              <code>tokenB</code>, and Request A leaked User B&apos;s bearer token into the upstream
              audit log! <strong>Fix:</strong> Builders are short-lived, single-thread scratchpads —
              share the immutable built product, never the mutable builder.
            </Callout>
          ),
          notes: (
            <p>
              Immutable final products (like a configured <code>HttpClient</code> or{' '}
              <code>Config</code>) are safe to share across every goroutine or thread. Mutable
              builders should be created, filled, consumed via <code>.build()</code>, and discarded
              in one local scope.
            </p>
          ),
        },
        {
          id: 'ood-4-3-3-check',
          title: 'Retrieval Check: When to Skip a Classical Builder Class',
          subtitle: 'Recognize when language-native constructs are simpler and safer',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              prompt="You are writing a TypeScript function with 2 required parameters and 4 optional settings with simple defaults. What is the cleanest idiomatic approach?"
              options={[
                {
                  id: 'a',
                  label: 'Generate a 4-class AbstractBuilderFactory hierarchy.',
                  detail: 'Massive over-engineering for a straightforward options object.',
                },
                {
                  id: 'b',
                  label: 'Pass 6 positional arguments (a, b, undefined, undefined, true, undefined).',
                  detail: 'Introduces strong Connascence of Position.',
                },
                {
                  id: 'c',
                  label: 'Store the 4 optional settings in global module variables.',
                  detail: 'Creates hidden mutable state and race conditions.',
                },
                {
                  id: 'd',
                  label: 'Accept a typed options object with default destructuring values and validate invariants at entry.',
                  detail: 'Concise, named, self-documenting, and idiomatic TypeScript.',
                },
              ]}
              correctId="d"
              explanation="Use classical Builder classes only when you need multi-step staging, immutability snapshots, or compile-time typestate ordering. Otherwise named options objects and defaults are simpler and clearer."
            />
          ),
          notes: (
            <p>
              Next up: Topic 4.2 covers the five essential structural patterns — Adapter, Decorator,
              Facade, Proxy, and Flyweight — and includes our interactive Decorator/Proxy pipeline
              ordering lab!
            </p>
          ),
        },
      ],
    },
  ],
};
