import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Derivation,
  Fragment,
} from '@/primitives';
import { DecoratorProxyDiLab } from './labs/DecoratorProxyDiLab';

function FiveStructuralPatternsSvg() {
  return (
    <svg
      viewBox="0 0 780 235"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 780, margin: '0 auto' }}
      role="img"
      aria-label="Visual side-by-side comparison of Adapter, Decorator, Facade, Proxy, and Flyweight intent and interfaces"
    >
      {/* 5 crisp cards */}
      <rect x="14" y="20" width="142" height="195" rx="9" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
      <text x="85" y="46" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">
        Adapter
      </text>
      <text x="85" y="70" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        A -&gt; B
      </text>
      <text x="85" y="102" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
        Changes interface
      </text>
      <text x="85" y="118" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
        to match caller
      </text>
      <text x="85" y="160" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        e.g. Stripe SDK
      </text>
      <text x="85" y="175" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        to PaymentPort
      </text>

      <rect x="166" y="20" width="142" height="195" rx="9" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="237" y="46" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ok)">
        Decorator
      </text>
      <text x="237" y="70" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        A -&gt; A (+behavior)
      </text>
      <text x="237" y="102" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
        Same interface;
      </text>
      <text x="237" y="118" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
        stacks features
      </text>
      <text x="237" y="160" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        e.g. Retry, Cache,
      </text>
      <text x="237" y="175" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        Metrics wrappers
      </text>

      <rect x="318" y="20" width="142" height="195" rx="9" fill="var(--teal-soft)" stroke="var(--teal-border)" strokeWidth="1.5" />
      <text x="389" y="46" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--teal)">
        Facade
      </text>
      <text x="389" y="70" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        {'{X,Y,Z}'} -&gt; simple
      </text>
      <text x="389" y="102" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
        New simple API
      </text>
      <text x="389" y="118" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
        over subsystem
      </text>
      <text x="389" y="160" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        e.g. checkout()
      </text>
      <text x="389" y="175" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        over 4 services
      </text>

      <rect x="470" y="20" width="142" height="195" rx="9" fill="var(--purple-soft)" stroke="var(--purple-border)" strokeWidth="1.5" />
      <text x="541" y="46" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--purple)">
        Proxy
      </text>
      <text x="541" y="70" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        A -&gt; A (controls)
      </text>
      <text x="541" y="102" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
        Same interface;
      </text>
      <text x="541" y="118" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
        gates access/cost
      </text>
      <text x="541" y="160" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        e.g. Auth check,
      </text>
      <text x="541" y="175" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        lazy load, RPC stub
      </text>

      <rect x="622" y="20" width="144" height="195" rx="9" fill="var(--warn-soft)" stroke="var(--warn-border)" strokeWidth="1.5" />
      <text x="694" y="46" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--warn)">
        Flyweight
      </text>
      <text x="694" y="70" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        share intrinsic
      </text>
      <text x="694" y="102" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
        Pools immutable
      </text>
      <text x="694" y="118" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
        state to save RAM
      </text>
      <text x="694" y="160" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        e.g. Font glyphs,
      </text>
      <text x="694" y="175" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
        string interning
      </text>
    </svg>
  );
}

export const structuralPatternsModernTopic: Topic = {
  id: 'structural-patterns-modern',
  number: '4.2',
  title: 'Adapter, Decorator, Facade, Proxy & Flyweight',
  summary:
    'Distinguishing the five structural wrappers by intent rather than diagram shape, computing Flyweight memory savings, testing middleware ordering live, and contrasting classical OOP with Rust/Go/TS.',
  status: 'ready',
  sections: [
    {
      id: 'ood-s4-4-five-structural',
      number: '4.2.1',
      title: 'Five Structural Patterns: Same Wrapper Shape, Distinct Intent',
      depth: 'concept',
      summary:
        'Adapter, Decorator, Facade, and Proxy all look like "one box wrapping another" — learn the crisp one-sentence difference that separates every single one.',
      terms: ['Adapter', 'Decorator', 'Facade', 'Proxy', 'Flyweight'],
      slides: [
        {
          id: 'ood-4-4-1-primer',
          title: 'Why All Structural Wrappers Look Identical on a Whiteboard',
          subtitle: 'Learning to tell them apart by INTENT and INTERFACE SHAPE instead of UML boxes',
          tag: 'Motivation & Primer',
          fragments: 1,
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="lab-grid-2">
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">The Confusion</div>
                  <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    Students often memorize UML diagrams for Adapter, Decorator, and Proxy — then
                    realize all three draw <em>one object forwarding calls to another</em>! The
                    difference is not the arrow; it is <strong>why</strong> you wrapped it and
                    whether the interface changes.
                  </p>
                </div>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Plain-English Quick Key</div>
                  <div className="kv-list">
                    <div>
                      <strong>Adapter:</strong> translates an incompatible interface into the one
                      your caller expects.
                    </div>
                    <div>
                      <strong>Decorator:</strong> keeps the SAME interface and layers optional
                      behavior (retry, logging, caching).
                    </div>
                    <div>
                      <strong>Proxy:</strong> keeps the SAME interface and controls access
                      (auth, lazy loading, remote RPC).
                    </div>
                    <div>
                      <strong>Facade:</strong> invents a simpler coarse API over a messy subsystem.
                    </div>
                    <div>
                      <strong>Flyweight:</strong> shares immutable intrinsic state across millions
                      of instances to slash RAM.
                    </div>
                  </div>
                </div>
              </div>
              <Fragment index={1}>
                <Callout kind="invariant" title="Real-World Anchor: HTTP Middleware">
                  Modern web middleware (Express, Tower in Rust, Go <code>http.Handler</code>) is
                  literally a stack of <strong>Decorators</strong> and <strong>Proxies</strong>:
                  every layer takes a request, runs logic before/after, and forwards to the next
                  handler implementing the exact same interface!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <p>
              Don&apos;t get hung up arguing whether a rate-limiter is a Decorator or a Proxy in an
              interview — explain the <em>intent</em> cleanly: Decorator adds composable
              responsibilities (chosen by the caller), while Proxy stands in for a resource and
              controls access or lifecycle transparently.
            </p>
          ),
        },
        {
          id: 'ood-4-4-2-svg',
          title: 'Visual Map: All Five Structural Patterns Side by Side',
          subtitle: 'Interface transformation vs. transparent wrapping vs. memory sharing',
          tag: 'Visual Model',
          visual: <FiveStructuralPatternsSvg />,
          notes: (
            <p>
              Notice the three groups: <strong>Adapter</strong> and <strong>Facade</strong> change
              the interface (Adapter matches an existing target interface; Facade creates a simpler
              new one). <strong>Decorator</strong> and <strong>Proxy</strong> preserve the exact
              same interface so layers can be stacked invisibly. <strong>Flyweight</strong> flips
              focus to memory layout by splitting shared intrinsic data from per-call extrinsic
              coordinates.
            </p>
          ),
        },
        {
          id: 'ood-4-4-3-worked',
          title: 'Hand-Worked Example: Payment Gateway Pipeline',
          subtitle: 'Combining Facade, Adapter, Decorator, and Proxy without a single subclass',
          tag: 'Worked Example',
          visual: (
            <div className="panel-box">
              <div className="panel-box-title">Tracing checkout.pay(order) From Controller to Stripe</div>
              <div className="kv-list" style={{ fontSize: '0.84rem' }}>
                <div>
                  <strong>1. CheckoutFacade:</strong> single call <code>placeOrder(cart)</code>{' '}
                  coordinates inventory, pricing, payment, and receipt email.
                </div>
                <div>
                  <strong>2. AuthProxy (PaymentPort):</strong> rejects unauthorized tenants before
                  any cache or upstream call runs.
                </div>
                <div>
                  <strong>3. RetryDecorator (PaymentPort):</strong> retries idempotent charge calls
                  on transient HTTP 503 with exponential backoff.
                </div>
                <div>
                  <strong>4. StripeAdapter (PaymentPort):</strong> translates our clean{' '}
                  <code>charge(orderId, Money)</code> into Stripe&apos;s REST SDK payload.
                </div>
              </div>
            </div>
          ),
          notes: (
            <p>
              Every single layer is small, focused (SRP!), independently unit-testable, and glued
              together purely through one <code>PaymentPort</code> contract. Need to add metrics?
              Drop a <code>MetricsDecorator</code> into the stack in <code>main()</code> — zero
              edits to any existing class (OCP!).
            </p>
          ),
        },
        {
          id: 'ood-4-4-4-check',
          title: 'Retrieval Check: Adapter vs. Facade vs. Decorator',
          subtitle: 'Classify a wrapper based on its interface and intent',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              prompt="You inherit a clunky legacy library with 12 classes (AudioDecoder, SubtitleSync, Demuxer, CodecInit...). You write a single MediaPlayer.playFile(path) class that coordinates them behind one simple method. Which pattern is this?"
              options={[
                {
                  id: 'a',
                  label: 'Facade — it introduces a simpler high-level interface over a complex multi-class subsystem.',
                  detail: 'Callers no longer need to know about Demuxer or CodecInit ordering.',
                },
                {
                  id: 'b',
                  label: 'Flyweight — it interns audio buffers.',
                  detail: 'No memory pooling of intrinsic state is happening.',
                },
                {
                  id: 'c',
                  label: 'Decorator — it keeps the exact same interface as CodecInit.',
                  detail: 'Decorator preserves an existing interface rather than unifying 12 classes.',
                },
                {
                  id: 'd',
                  label: 'Singleton — it guarantees only one video plays.',
                  detail: 'Unrelated to restricting instance count.',
                },
              ]}
              correctId="a"
              explanation="Facade defines a fresh, simplified entry point over a complex subsystem. Contrast with Adapter (converts one interface to another expected interface) and Decorator (wraps the same interface to layer behavior)."
            />
          ),
          notes: (
            <p>
              Bonus tip: you can always combine patterns! It is very common for a Facade to call
              several Adapters underneath it while exposing one clean domain API above.
            </p>
          ),
        },
      ],
    },
    {
      id: 'ood-s4-5-flyweight-decorators-lab',
      number: '4.2.2',
      title: 'Flyweight Memory Math, Decorator Pipelines & Live Lab',
      depth: 'mechanism',
      summary:
        'Deriving exact Flyweight RAM savings with intrinsic vs. extrinsic state, building composable Decorator stacks, and debugging a live Cache-outside-Auth security bug.',
      terms: ['Intrinsic State', 'Extrinsic State', 'Decorator Ordering', 'Security Proxy'],
      slides: [
        {
          id: 'ood-4-5-1-flyweight-math',
          title: 'Flyweight Memory Derivation: Text Editor With 1,000,000 Characters',
          subtitle: 'Separating shared immutable glyph meshes (intrinsic) from unique position (extrinsic)',
          tag: 'Formal Bound',
          visual: (
            <Derivation
              title="Flyweight RAM Reduction (N = 1,000,000 Characters, K = 128 Unique Glyphs)"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Naive Memory (Copy Glyph Mesh Per Character)',
                  tex: 'M_{\\text{naive}} = N \\cdot (S_{\\text{int}} + S_{\\text{ext}})',
                  note: 'Where N = 1,000,000 chars, S_int = 1,024 B (font bitmap/bezier outline, shared!), S_ext = 16 B (x, y, color, unique per character).',
                },
                {
                  label: 'Compute Naive Footprint',
                  tex: 'M_{\\text{naive}} = 10^6 \\cdot (1024 + 16)\\text{ B} = 1{,}040\\text{ MB}',
                  note: 'Over 1 GB of RAM just to render a single novel!',
                },
                {
                  label: 'Flyweight Memory (Pool K Shared Immutable Glyphs)',
                  tex: 'M_{\\text{fly}} = K \\cdot S_{\\text{int}} + N \\cdot (S_{\\text{ext}} + S_{\\text{ref}})',
                  note: 'Where K = 128 unique glyphs stored once, and S_ref = 8 B pointer (or 2 B index) per character.',
                },
                {
                  label: 'Compute Flyweight Footprint & Savings',
                  tex: 'M_{\\text{fly}} = 128\\cdot 1024 + 10^6\\cdot 24 \\approx 24.1\\text{ MB} \\quad (\\mathbf{43\\times\\text{ smaller!}})',
                  note: 'Invariant: shared intrinsic state MUST be immutable — otherwise changing one bold glyph mutates every letter on the page!',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Look closely at that final invariant: Flyweight only works when the pooled intrinsic
              data is <strong>immutable</strong> (connecting right back to Chapter 1 Value
              Objects!). You see Flyweight everywhere in systems programming: JVM{' '}
              <code>Integer.valueOf(-128..127)</code>, browser font glyph caches, game-engine
              foliage meshes, and database string dictionaries.
            </p>
          ),
        },
        {
          id: 'ood-4-5-2-decorator-code',
          title: 'Code Walkthrough: Composable Retry + Metrics Decorators',
          subtitle: 'Replacing a combinatorial subclass explosion with 2 tiny stackable wrappers',
          tag: 'Code Walkthrough',
          visual: (
            <CodeWalkthrough
              title="Stackable Decorator Pipeline (No Subclass Explosion)"
              filename="decorators.py"
              language="python"
              code={`from typing import Protocol
import time

class Fetcher(Protocol):
    def fetch(self, key: str) -> str: ...

class RetryDecorator:
    def __init__(self, inner: Fetcher, attempts: int = 2) -> None:
        self._inner = inner
        self._attempts = attempts

    def fetch(self, key: str) -> str:
        for i in range(self._attempts):
            try:
                return self._inner.fetch(key)
            except TimeoutError:
                if i == self._attempts - 1:
                    raise
        raise RuntimeError("unreachable")

class TimingDecorator:
    def __init__(self, inner: Fetcher) -> None:
        self._inner = inner

    def fetch(self, key: str) -> str:
        t0 = time.perf_counter()
        try:
            return self._inner.fetch(key)
        finally:
            ms = (time.perf_counter() - t0) * 1000
            print(f"fetch({key}) took {ms:.1f} ms")`}
              steps={[
                {
                  title: 'Shared 1-method protocol enables arbitrary stacking',
                  lines: [4, 5],
                  explanation:
                    'Both decorators accept and implement Fetcher. Without decorators, combining Cache x Retry x Timing x Auth would need 2^4 = 16 subclasses!',
                  tag: 'Composition',
                },
                {
                  title: 'RetryDecorator adds resilience around any inner Fetcher',
                  lines: [7, 8, 9, 10, 12, 13, 14, 15, 16, 17, 18],
                  explanation:
                    'Retries transient TimeoutError cleanly while forwarding unchanged successful responses.',
                  tag: 'Decorator',
                },
                {
                  title: 'Order changes semantics!',
                  lines: [21, 25, 26, 27, 28, 29, 30, 31],
                  explanation:
                    'Timing(Retry(client)) reports total user latency including retries. Retry(Timing(client)) reports per-attempt upstream latency!',
                  tag: 'Ordering',
                },
              ]}
            />
          ),
          notes: (
            <p>
              Decorator ordering is a superpower <em>and</em> a sharp edge. Notice how flipping{' '}
              <code>Timing(Retry(x))</code> vs. <code>Retry(Timing(x))</code> changes the exact
              meaning of your p99 dashboard metric! Now test an even scarier ordering bug in our
              interactive lab.
            </p>
          ),
        },
        {
          id: 'ood-4-5-3-lab',
          title: 'Interactive Lab: DI Pipeline, AuthProxy & CacheDecorator Ordering',
          subtitle: 'Reproduce a real CVE-class cache-bypass bug by flipping two wrapper lines',
          tag: 'Interactive Lab',
          visual: <DecoratorProxyDiLab />,
          notes: (
            <p>
              Leave <strong>Caller has valid auth token</strong> unchecked and{' '}
              <strong>Cache warm</strong> checked. Click <strong>Dispatch Request</strong> with{' '}
              <strong>AuthProxy -&gt; CacheDecorator</strong> (safe: 403 returned in 2 ms). Now flip
              to <strong>CacheDecorator -&gt; AuthProxy</strong> and click Dispatch again — watch
              the warm cache leak tenant data right around the authorization proxy!
            </p>
          ),
        },
        {
          id: 'ood-4-5-4-check',
          title: 'Retrieval Check: Flyweight & Immutability',
          subtitle: 'Identify the requirement that keeps shared Flyweight state safe',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              prompt="Which property is strictly REQUIRED for the intrinsic (shared) state stored inside a Flyweight pool?"
              options={[
                {
                  id: 'a',
                  label: 'It must be stored in a relational database table.',
                  detail: 'Flyweights typically live in process memory for fast sharing.',
                },
                {
                  id: 'b',
                  label: 'It must be immutable so one caller modifying it cannot silently corrupt thousands of other objects sharing the same reference.',
                  detail: 'Aliasing mutable intrinsic state breaks every sharer simultaneously.',
                },
                {
                  id: 'c',
                  label: 'It must inherit from a single abstract base class.',
                  detail: 'Structural or plain immutable structs work equally well.',
                },
                {
                  id: 'd',
                  label: 'It must never exceed 8 bytes.',
                  detail: 'Shared payloads are often kilobytes (textures, font bitmaps, AST nodes).',
                },
              ]}
              correctId="b"
              explanation="Because Flyweight deliberately aliases the same intrinsic object across thousands or millions of logical instances, immutability is mandatory to prevent silent cross-instance corruption."
            />
          ),
          notes: (
            <p>
              Flyweight is the clearest example of how Chapter 1&apos;s immutability rules power
              high-scale Chapter 4 architectures.
            </p>
          ),
        },
      ],
    },
    {
      id: 'ood-s4-6-classical-vs-modern-sota',
      number: '4.2.3',
      title: 'Classical GoF vs. Rust Traits, Go Interfaces & TS Types',
      depth: 'sota',
      summary:
        'A side-by-side translation table showing how classical OOP design patterns compress into first-class idioms across Rust, Go, and TypeScript.',
      terms: ['Tower Service', 'http.Handler', 'Higher-Order Function', 'Newtype Adapter'],
      slides: [
        {
          id: 'ood-4-6-1-matrix',
          title: '2024–2026 Translation Matrix: Classical OOP vs. Modern Languages',
          subtitle: 'Recognizing familiar GoF patterns disguised inside idiomatic Rust, Go, and TS',
          tag: 'Modern SOTA',
          visual: (
            <div className="panel-box">
              <div className="panel-box-title">Same Pattern, Lighter Syntax</div>
              <table className="state-trace-table">
                <thead>
                  <tr>
                    <th>Pattern</th>
                    <th>Classical Java / C++</th>
                    <th>Rust Traits</th>
                    <th>Go Interfaces</th>
                    <th>TS Structural / FP</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{ fontWeight: 700 }}>Adapter</td>
                    <td>Wrapper class implementing target interface</td>
                    <td>Newtype <code>struct Wrap(Foreign)</code> + <code>impl Trait</code></td>
                    <td>Thin struct satisfying consumer interface</td>
                    <td>Pure mapper fn or object literal</td>
                  </tr>
                  <tr>
                    <td style={{ fontWeight: 700 }}>Decorator</td>
                    <td>Nested subclass/wrapper classes</td>
                    <td><code>tower::Layer</code> / generic <code>Retry&lt;S&gt;</code></td>
                    <td><code>func(http.Handler) http.Handler</code></td>
                    <td>Higher-order function <code>withRetry(fn)</code></td>
                  </tr>
                  <tr>
                    <td style={{ fontWeight: 700 }}>Proxy</td>
                    <td>Dynamic Proxy / subclass stub</td>
                    <td><code>Arc&lt;T&gt;</code> / <code>LazyLock&lt;T&gt;</code> / auth layer</td>
                    <td>Struct holding client + guard</td>
                    <td>ES <code>Proxy</code> or typed middleware fn</td>
                  </tr>
                  <tr>
                    <td style={{ fontWeight: 700 }}>Flyweight</td>
                    <td>Static cache map + private ctor</td>
                    <td><code>Arc&lt;str&gt;</code> / interner crate</td>
                    <td><code>unique.Handle[T]</code> (Go 1.23+!)</td>
                    <td>Canonicalized <code>Map&lt;Key, Readonly&gt;</code></td>
                  </tr>
                </tbody>
              </table>
            </div>
          ),
          notes: (
            <p>
              Look at that Go 1.23+ entry: Go literally added the standard-library{' '}
              <code>unique.Handle[T]</code> package to canonicalize immutable values into shared
              memory handles — Flyweight baked directly into the runtime! And in TypeScript,
              first-class functions turn a 30-line Decorator class into a 5-line higher-order
              function.
            </p>
          ),
        },
        {
          id: 'ood-4-6-2-triage',
          title: 'Staff Production Triage: Wrapper Ordering Checklist',
          subtitle: 'The canonical outer-to-inner order for RPC and HTTP middleware stacks',
          tag: 'Production Triage',
          visual: (
            <Callout kind="production" title="Canonical Middleware Order (Outer -> Inner)">
              <strong>1. Telemetry / Request ID / Panic Recovery</strong> (always runs, even on auth
              failures).
              <br />
              <strong>2. Rate Limit / Timeout / Load Shedding</strong> (protects CPU before heavy
              work).
              <br />
              <strong>3. AuthN &amp; AuthZ Proxy</strong> (MUST execute before reading tenant
              caches!).
              <br />
              <strong>4. Cache Decorator</strong> (keyed by tenant + principal scope).
              <br />
              <strong>5. Retry &amp; Circuit Breaker Decorator</strong> (wraps only idempotent
              upstream calls).
              <br />
              <strong>6. Real Client / Adapter</strong> (translates cleanly to vendor SDK or SQL).
            </Callout>
          ),
          notes: (
            <p>
              Keep this 6-step stack in your back pocket for system design interviews and
              production PR reviews. Putting Rate Limit inside Cache protects the DB while still
              allowing cheap hits; putting Auth outside Cache prevents cross-tenant data leaks;
              putting Retry inside Timeout prevents runaway retry storms!
            </p>
          ),
        },
        {
          id: 'ood-4-6-3-check',
          title: 'Retrieval Check: Security Ordering of Wrappers',
          subtitle: 'Verify the exact failure mode of misordered Proxy and Decorator layers',
          tag: 'Check Understanding',
          visual: (
            <CheckQuestion
              prompt="You stack four wrappers around a BillingClient: AuthProxy, CacheDecorator, RetryDecorator, and TelemetryDecorator. Which ordering choice guarantees zero unauthorized cache leaks AND measures full end-to-end latency?"
              options={[
                {
                  id: 'a',
                  label: 'CacheDecorator -> AuthProxy -> TelemetryDecorator -> RetryDecorator -> BillingClient',
                  detail: 'Warm cache bypasses AuthProxy and leaks private billing data.',
                },
                {
                  id: 'b',
                  label: 'RetryDecorator -> BillingClient -> CacheDecorator -> AuthProxy',
                  detail: 'Retrying before auth wastes upstream quota on unauthorized requests.',
                },
                {
                  id: 'c',
                  label: 'TelemetryDecorator -> AuthProxy -> CacheDecorator -> RetryDecorator -> BillingClient',
                  detail: 'Logs every call, verifies auth BEFORE cache lookup, and retries only upstream failures.',
                },
                {
                  id: 'd',
                  label: 'AuthProxy -> RetryDecorator -> CacheDecorator -> TelemetryDecorator -> BillingClient',
                  detail: 'Retrying outside cache repeats cache lookups unnecessarily, and telemetry misses 403 rejections.',
                },
              ]}
              correctId="c"
              explanation="Telemetry outermost observes every request including 403s; AuthProxy immediately guards access before CacheDecorator can serve tenant data; RetryDecorator wraps the flaky upstream BillingClient closest to the network."
            />
          ),
          notes: (
            <p>
              Congratulations — Chapters 1 through 4 of Book #46 Object-Oriented Design are complete!
              You can now protect invariants, distinguish Values from Entities, favor composition
              and LSP contracts, quantify coupling with Connascence and DAG metrics, and compose
              creational and structural patterns fluently across modern languages.
            </p>
          ),
        },
      ],
    },
  ],
};
