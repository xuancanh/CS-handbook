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
                Named by Martin Fowler after Australian strangler fig vines that grow around a host tree before
                eventually replacing it, the <strong>Strangler Fig pattern</strong> avoids the catastrophic{' '}
                <em>&quot;Big-Bang Rewrite&quot;</em> failure mode.
              </p>
              <p>
                Key operational guardrails for shadow traffic:
              </p>
              <ul>
                <li>
                  <strong>Never shadow mutating requests blindly:</strong> Mirroring a <code>POST /charge</code> or{' '}
                  <code>POST /send-email</code> directly onto v2 will double-charge customers or spam users! Isolate
                  writes in a sandboxed shadow ledger or validate writes via deterministic replay against isolated DB
                  snapshots.
                </li>
                <li>
                  <strong>Backpressure isolation:</strong> Shadow forks MUST be asynchronous, queue-bounded, and fail
                  silently if v2 saturates—so a v2 bug never degrades v1&apos;s P99 latency.
                </li>
              </ul>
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
            </>
          ),
        },
      ],
    },
  ],
};
