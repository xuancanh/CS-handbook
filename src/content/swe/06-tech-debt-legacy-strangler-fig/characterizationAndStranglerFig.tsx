import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import { CheckQuestion, CodeWalkthrough, Fragment, SequenceDiagram } from '@/primitives';

const CHARACTERIZATION_TEST_CODE = `def test_legacy_invoice_characterization_golden_master():
    """Pins ACTUAL legacy behavior (including weird quirks!) before refactoring."""
    fixed_clock = lambda: datetime(2026, 3, 15, 12, 0, tzinfo=timezone.utc)
    # Break global time/DB seams via parameter injection without altering logic
    engine = LegacyInvoiceEngine(clock=fixed_clock, tax_table=PROD_SNAPSHOT)

    cases = [
        {"subtotal": 1005, "tier": "EU_VAT", "coupon": None},
        {"subtotal": 1005, "tier": "US_CA", "coupon": "SAVE10"},
        {"subtotal": 0,    "tier": "US_CA", "coupon": "VIP_FREE"},  # Edge quirk!
    ]
    # Recorded from real legacy production output (NOT idealized math!)
    expected_golden = [
        {"total": 1206, "tax": 201, "status": "BILLED"},
        {"total": 984,  "tax": 79,  "status": "BILLED"},
        {"total": -50,  "tax": 0,   "status": "CREDIT_NOTE"},  # Hyrum's Law quirk!
    ]
    actual = [engine.compute(c) for c in cases]
    assert actual == expected_golden`;

export const characterizationAndStranglerFigTopic: Topic = {
  id: 'characterization-and-strangler-fig',
  number: '6.2',
  title: 'Characterization Tests & the Strangler Fig Architecture',
  summary:
    'Michael Feathers’s characterization harnesses pinning undocumented legacy quirks before editing, L7 Strangler Fig routing, asynchronous shadow-traffic diffing, and progressive cutovers.',
  status: 'ready',
  sections: [
    {
      id: 'characterization-tests-and-seams',
      number: '6.2.1',
      title: 'Characterization Tests: Pinning Legacy Behavior Before Touching Code',
      depth: 'mechanism',
      summary:
        'A characterization test records what undocumented legacy code actually outputs—including weird bugs that downstream systems depend on via Hyrum’s Law.',
      terms: ['Characterization Test', 'Golden Master', 'Seam', 'Hyrum’s Law'],
      slides: [
        {
          id: 'characterization-and-seams-primer',
          title: 'Legacy Code, Characterization Tests & Seams',
          subtitle: 'Pin what undocumented code actually does today using seams before changing a single line of logic.',
          tag: 'First Principles',
          fragments: 2,
          takeaway: 'Never refactor blind: inject a seam to make legacy code runnable, record a Golden Master of its real output, then refactor safely.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">What Is Legacy Code? (Michael Feathers, 2004)</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  In <em>Working Effectively with Legacy Code</em>, Michael Feathers defines <strong>legacy code</strong>{' '}
                  simply as <strong>code without tests</strong>—regardless of whether it is 10 years old or written last
                  week. Without an automated safety net, &quot;reading carefully&quot; misses hidden side effects and
                  implicit downstream contracts.
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Characterization Test vs. Unit Test &amp; Golden Master</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <strong>Unit Test:</strong> Asks <em>&quot;Does the code match the ideal spec?&quot;</em>
                      <br />
                      <strong>Characterization Test:</strong> Asks <em>&quot;What does the code ACTUALLY do today?&quot;</em>{' '}
                      (including strange quirks downstream callers rely on via Hyrum&apos;s Law).
                      <br />
                      <strong>Golden Master:</strong> Recorded snapshot of real inputs and observed legacy outputs used to
                      verify 100% parity during refactoring.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Seam: Altering Behavior Without Editing Core Logic</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      A <strong>seam</strong> is a boundary where you can swap an external dependency—such as a system
                      clock, random seed, or live database snapshot—from your test harness <em>without</em> rewriting the
                      tangled core algorithm first. Injecting <code>clock=fixed_clock</code> and{' '}
                      <code>tax_table=PROD_SNAPSHOT</code> makes legacy code deterministic in seconds.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Before refactoring a fragile 2,000-line function, you face a catch-22: you need tests to refactor safely,
                yet the code is too tightly coupled to test! Seams and characterization tests break that deadlock:
              </p>
              <ol>
                <li>
                  <strong>Identify a seam</strong> (e.g., constructor parameter, environment wrapper, or link-time stub) to
                  isolate non-deterministic clocks, network calls, or DB queries.
                </li>
                <li>
                  <strong>Run the existing code</strong> on a broad matrix of boundary inputs and capture its exact
                  observed outputs as a <strong>Golden Master</strong>.
                </li>
                <li>
                  <strong>Refactor structure only</strong> while keeping the characterization suite green; handle any
                  intentional bug fixes in a separate, explicitly reviewed follow-up PR.
                </li>
              </ol>
            </>
          ),
          references: [
            { label: 'Working Effectively with Legacy Code', authors: 'Michael C. Feathers', venue: 'Prentice Hall', year: 2004 },
          ],
        },
        {
          id: 'characterization-walkthrough',
          title: 'Building a Golden-Master Characterization Harness',
          subtitle: 'Never "fix" legacy quirks silently while extracting modules—pin exact behavior first.',
          tag: 'Legacy Safety',
          visual: (
            <CodeWalkthrough
              title="Characterization Test Pinning Undocumented Legacy Edge Cases"
              filename="test_invoice_characterization.py"
              language="python"
              code={CHARACTERIZATION_TEST_CODE}
              steps={[
                {
                  title: 'Break non-deterministic seams minimally',
                  lines: [3, 4, 5],
                  tag: 'Seam Extraction',
                  explanation: 'Michael Feathers defines a seam as a place you can alter behavior (e.g., clock or DB table) without editing the core calculation logic. Inject clock/RNG deterministically.',
                },
                {
                  title: 'Feed broad combinatorial boundary inputs',
                  lines: [7, 8, 9, 10, 11],
                  tag: 'Input Matrix',
                  explanation: 'Sweep zero amounts, negative discounts, timezone boundaries, and rounding edges—the exact corners where undocumented legacy branches hide.',
                },
                {
                  title: 'Pin ACTUAL observed output, quirks included',
                  lines: [13, 14, 15, 16, 17, 19],
                  tag: 'Golden Master',
                  explanation: 'Notice subtotal=0 with VIP_FREE produces total=-50 CREDIT_NOTE! Downstream accounting reconcilers may rely on this quirk (Hyrum’s Law). Pin it first; negotiate behavioral fixes separately later.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Michael Feathers&apos;s rule in <em>Working Effectively with Legacy Code</em> (2004):{' '}
                <strong>legacy code is simply code without tests</strong>. Trying to refactor untested 2,000-line
                functions by &quot;reading carefully&quot; fails because subtle side effects and implicit contracts hide
                in nested branches.
              </p>
              <p>
                Crucially, a <strong>characterization test</strong> differs from a traditional unit test:
              </p>
              <ul>
                <li>
                  A normal test asks: <em>&quot;Does the code match the spec?&quot;</em>
                </li>
                <li>
                  A characterization test asks: <em>&quot;What does the code ACTUALLY do today?&quot;</em> Run the legacy
                  function, observe its exact output, and assert that output as a regression safety net before touching
                  a single line of domain logic.
                </li>
              </ul>
              <Callout kind="invariant" title="Never Mix Refactoring With Behavior Fixes">
                Separating <strong>structural refactor</strong> (identical outputs, verified by characterization tests)
                from <strong>bug/spec changes</strong> (explicitly reviewed with product/downstream owners) prevents
                catastrophic surprise regressions in billing, tax, and compliance pipelines.
              </Callout>
            </>
          ),
          references: [
            { label: 'Working Effectively with Legacy Code', authors: 'Michael C. Feathers', venue: 'Prentice Hall', year: 2004 },
          ],
        },
        {
          id: 'characterization-check',
          title: 'Retrieval Check: Handling a Weird Legacy Quirk',
          subtitle: 'Decide what to do when a characterization harness uncovers unexpected negative output.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="While writing characterization tests for a 7-year-old Python billing module prior to extracting it into a clean service, you discover that passing `discount > subtotal` returns a negative balance that triggers an internal `CREDIT_NOTE` ledger entry."
              prompt="What should you do BEFORE starting the structural refactor?"
              options={[
                {
                  id: 'a',
                  label: 'Pin the exact `CREDIT_NOTE` behavior in your characterization test so refactoring preserves parity, and log a separate ticket to verify with Finance whether changing it later is desired',
                  detail: 'Separates structural refactoring safety from behavioral product changes.',
                },
                { id: 'b', label: 'Silently clamp the total to 0 inside your refactor PR so the new service is "cleaner"' },
                { id: 'c', label: 'Exclude `discount > subtotal` from the test suite because it looks like a bug' },
                { id: 'd', label: 'Wait 6 months to refactor until Finance writes a full formal spec for every historical edge case' },
              ]}
              correctId="a"
              explanation="Downstream reconciliation jobs or customer support workflows may rely on that exact CREDIT_NOTE side effect (Hyrum’s Law). Pin actual behavior first, refactor safely with 100% parity, and evaluate intentional behavior changes in a separate, explicit PR."
            />
          ),
          notes: (
            <>
              <p>
                Every production outage during a &quot;clean rewrite&quot; happens because someone silently fixed an
                ugly legacy quirk like option B without realizing another system depended on it!
              </p>
              <ul>
                <li>
                  <strong>Why Option A wins:</strong> Pinning <code>CREDIT_NOTE</code> first guarantees 100% behavioral
                  parity while you extract the service cleanly, then moves the spec question to an explicit Finance ticket.
                </li>
                <li>
                  <strong>Why Option C fails:</strong> Skipping the weird input leaves the riskiest production branch
                  untested during extraction.
                </li>
                <li>
                  <strong>Why Option D fails:</strong> Waiting for a complete retroactive spec stalls modernization for
                  months when the code itself already tells you what it does today.
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
    {
      id: 'strangler-fig-shadow-cutover',
      number: '6.2.2',
      title: 'Strangler Fig Routing, Shadow-Traffic Diffing & Cutovers',
      depth: 'internals',
      summary:
        'Incrementally replacing a monolith behind an L7 routing seam using asynchronous dark/shadow traffic comparison, CDC data sync, and progressive canary cutover.',
      terms: ['Strangler Fig', 'Shadow Traffic', 'Semantic Diff', 'CDC Dual-Write', 'Progressive Cutover'],
      slides: [
        {
          id: 'strangler-fig-primer',
          title: 'Strangler Fig Pattern: L7 Seams, Shadow Traffic & CDC',
          subtitle: 'Replace a monolith route by route behind an edge proxy—never via a high-risk Big-Bang rewrite.',
          tag: 'First Principles',
          fragments: 2,
          takeaway: 'Shadow idempotent reads freely with bounded timeouts; isolate side-effecting writes behind dry-run stubs and CDC sync.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box">
                <div className="panel-box-title">Big-Bang Rewrite vs. Strangler Fig Pattern</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  A <strong>Big-Bang Rewrite</strong> freezes product features for 12–24 months and flips 100% of users on
                  day 1—where undocumented edge cases trigger catastrophic outages. Named after Australian strangler fig
                  vines that grow around a host tree before replacing it, the <strong>Strangler Fig Pattern</strong>{' '}
                  inserts an <strong>L7 Routing Seam</strong> (HTTP/gRPC edge proxy) in front of the monolith and replaces
                  one route at a time under live production telemetry.
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Core Strangler Primitives</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <strong>L7 Routing Seam:</strong> Proxy steering traffic by path/header with zero client changes.
                      <br />
                      <strong>Shadow / Dark Traffic:</strong> Async mirror of live requests to v2 while v1 serves users.
                      <br />
                      <strong>Semantic Diff:</strong> Compares v1 vs. v2 JSON payloads, ignoring timestamps/UUIDs.
                      <br />
                      <strong>CDC (Change Data Capture):</strong> Streams v1 DB writes (Debezium/outbox) to keep v2&apos;s DB fresh.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Reads vs. Side-Effecting Writes</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <strong>Idempotent Reads (<code>GET /invoices</code>):</strong> Safe to shadow directly to v2 via
                      fire-and-forget async forks with strict timeouts so v2 never slows v1.
                      <br />
                      <strong>Side-Effecting Writes (<code>POST /charge</code>):</strong> NEVER mirror live! v2 would
                      double-charge cards or send duplicate emails—writes require <strong>dry-run / stubbed
                      gateways</strong> or isolated replay.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice how Strangler Fig turns a terrifying multi-year bet into a series of reversible, low-blast-radius
                steps:
              </p>
              <ul>
                <li>
                  <strong>Why L7 Routing Seams matter:</strong> Clients keep calling the exact same hostname and URL; the
                  edge proxy (Envoy, NGINX, or API Gateway) decouples external contracts from internal service split-ups.
                </li>
                <li>
                  <strong>Why Semantic Diffs beat byte-for-byte diffs:</strong> Two services rarely emit identical map key
                  ordering, request IDs, or server timestamps. A semantic diff normalizes benign fields and alerts only on
                  domain mismatches (such as a 1-cent tax rounding difference).
                </li>
                <li>
                  <strong>Why CDC comes before cutover:</strong> Shadow reads to v2 are meaningless if v2 reads stale data;
                  CDC continuously replicates v1&apos;s committed mutations into v2&apos;s store until write ownership flips.
                </li>
              </ul>
            </>
          ),
          references: [
            { label: 'StranglerFigApplication', authors: 'Martin Fowler', venue: 'martinfowler.com', year: 2004 },
          ],
        },
        {
          id: 'strangler-shadow-seq',
          title: 'Strangler Fig Edge Router & Shadow-Traffic Diff Gate',
          subtitle: 'Verify 100% behavioral parity under live production load before serving a single user response from v2.',
          tag: 'Migration Architecture',
          fragments: 2,
          takeaway: 'Never do a Big-Bang cutover: intercept at an L7 seam, mirror shadow reads first, diff semantics, then ramp writes via CDC.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SequenceDiagram
                title="Strangler Fig Shadow-Traffic Mirroring & Parity Verification"
                actors={[
                  { id: 'client', label: 'Client', sublabel: 'External Caller' },
                  { id: 'edge', label: 'Strangler Proxy', sublabel: 'L7 Route Seam' },
                  { id: 'v1', label: 'Legacy Monolith', sublabel: 'Source of Truth' },
                  { id: 'v2', label: 'New Service v2', sublabel: 'Shadow Target' },
                ]}
                steps={[
                  {
                    from: 'client',
                    to: 'edge',
                    label: 'GET /v1/invoices/8842',
                    detail: 'Client sends normal live production request to stable API endpoint.',
                  },
                  {
                    from: 'edge',
                    to: 'v1',
                    label: 'Forward synchronously to Legacy Monolith',
                    detail: 'Legacy serves authoritative response to client with zero added latency.',
                  },
                  {
                    from: 'edge',
                    to: 'v2',
                    label: 'Fork async shadow copy (fire-and-forget, timeout-bounded)',
                    detail: 'Proxy clones read request asynchronously (stripped of side effects) to New Service v2.',
                  },
                  {
                    from: 'v2',
                    to: 'edge',
                    label: 'Async semantic diff: tax=80 vs v1 tax=81 → MISMATCH logged!',
                    detail: 'Parity engine ignores non-deterministic timestamps/UUIDs and alerts on field diffs without harming client.',
                    kind: 'fault',
                    cost: '0 user impact',
                  },
                ]}
              />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                <Fragment index={1}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Phase 1–2: Read Shadowing &amp; CDC Sync</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Stream legacy DB mutations to v2&apos;s store via <strong>Change Data Capture (CDC)</strong>{' '}
                      (e.g., Debezium/outbox) so v2 holds fresh state. Shadow reads until diff mismatch rate hits{' '}
                      <code>&lt; 0.001%</code>.
                    </div>
                  </div>
                </Fragment>
                <Fragment index={2}>
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Phase 3–4: Progressive Cutover &amp; Rollback</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Ramp live reads (1% → 10% → 50% → 100%), then flip write authority with reverse-sync enabled for
                      instant rollback before retiring legacy.
                    </div>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Step through the sequence diagram from top to bottom to see how live verification achieves zero user risk:
              </p>
              <ol>
                <li>
                  <strong>Step 1 (Client → Strangler Proxy):</strong> External caller sends{' '}
                  <code>GET /v1/invoices/8842</code> to the existing public endpoint—unaware any migration exists.
                </li>
                <li>
                  <strong>Step 2 (Strangler Proxy → Legacy Monolith):</strong> Proxy forwards the request synchronously to
                  v1, which returns the authoritative production response with zero added user latency.
                </li>
                <li>
                  <strong>Step 3 (Strangler Proxy → New Service v2):</strong> Proxy asynchronously forks a shadow copy to
                  v2 in a bounded queue with a strict timeout. If v2 stalls or crashes, v1&apos;s P99 latency stays untouched.
                </li>
                <li>
                  <strong>Step 4 (Async Semantic Diff):</strong> Parity engine strips non-deterministic fields and catches
                  <code>tax=80</code> vs. v1&apos;s <code>tax=81</code>—logging a mismatch alert with{' '}
                  <strong>0 user impact</strong>!
                </li>
              </ol>
              <p>
                Operational guardrails: never shadow mutating writes (<code>POST /charge</code>,{' '}
                <code>POST /send-email</code>) unless v2&apos;s external gateways are dry-run stubbed, and keep
                backpressure isolation enabled so v2 saturation fails silently.
              </p>
            </>
          ),
          references: [
            { label: 'StranglerFigApplication', authors: 'Martin Fowler', venue: 'martinfowler.com', year: 2004 },
          ],
        },
        {
          id: 'strangler-check',
          title: 'Retrieval Check: Safe Shadow-Traffic Guardrails',
          subtitle: 'Spot the catastrophic mistake when enabling dark/shadow traffic on a checkout API.',
          tag: 'Check',
          visual: (
            <CheckQuestion
              scenario="An engineer configures an Envoy proxy to mirror 100% of production traffic on `/api/v1/checkout` (POST requests that charge credit cards and send confirmation emails) directly to the new Strangler v2 service."
              prompt="Why must this configuration be blocked immediately before deploy?"
              options={[
                { id: 'a', label: 'Envoy cannot mirror HTTP POST payloads' },
                { id: 'b', label: 'Shadow traffic increases DNS lookup latency by 200 ms' },
                { id: 'c', label: 'Strangler Fig only works for GraphQL endpoints, not REST' },
                {
                  id: 'd',
                  label: 'Mirroring live mutating POST requests to v2 executes real external side effects (double credit-card charges & duplicate emails) unless v2’s payment/email adapters are stubbed or dry-run gated',
                  detail: 'Shadowing is safe by default only for idempotent reads; writes require dry-run side-effect isolation.',
                },
              ]}
              correctId="d"
              explanation="Shadow mirroring duplicates incoming HTTP traffic to v2. For mutating endpoints with external side effects (payments, webhooks, emails), v2 must run in dry-run mode with stubbed external gateways or write only to an isolated comparison store."
            />
          ),
          notes: (
            <>
              <p>
                Always classify endpoints into <strong>idempotent reads</strong> (safe to shadow directly with bounded
                timeouts) vs. <strong>side-effecting writes</strong> (require dry-run/stubbed external sinks or CDC
                state comparison).
              </p>
              <ul>
                <li>
                  <strong>Why Option D is critical:</strong> Envoy happily mirrors <code>POST</code> payloads (ruling out
                  A), DNS resolution is cached (ruling out B), and Strangler Fig works for REST, gRPC, and GraphQL alike
                  (ruling out C). The real danger is executing real credit-card charges and emails twice!
                </li>
              </ul>
            </>
          ),
        },
      ],
    },
  ],
};
