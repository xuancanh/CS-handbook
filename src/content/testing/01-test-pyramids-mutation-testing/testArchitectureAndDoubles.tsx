import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  MetricChart,
  SequenceDiagram,
} from '@/primitives';

function HermeticIsolationSvg() {
  return (
    <svg
      viewBox="0 0 820 228"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between non-hermetic tests sharing mutable databases and clocks versus hermetic tests running inside isolated ephemeral sandboxes"
    >
      {/* Left: Non-Hermetic */}
      <rect
        x="14"
        y="10"
        width="386"
        height="208"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--danger)"
        strokeWidth="1.7"
      />
      <text x="30" y="33" fontSize="12" fontWeight="700" fill="var(--danger)">
        A. Non-Hermetic Tests (Shared Mutable World)
      </text>
      <text x="30" y="50" fontSize="10" fill="var(--text-muted)">
        Tests leak state across runs and depend on network/wall-clock timing
      </text>

      {/* Test A & Test B */}
      <rect x="30" y="66" width="110" height="36" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="85" y="88" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Test A (SUT)
      </text>

      <rect x="156" y="66" width="110" height="36" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="211" y="88" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Test B (SUT)
      </text>

      <rect x="282" y="66" width="102" height="36" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="333" y="88" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        Wall Clock
      </text>

      {/* Shared external box */}
      <rect x="30" y="124" width="354" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--danger)" strokeWidth="1.4" strokeDasharray="4 3" />
      <text x="207" y="143" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        Shared Staging DB + Live HTTP + Global State
      </text>
      <text x="207" y="159" textAnchor="middle" fontSize="9.5" fill="var(--danger)">
        Order-dependent flakes, port collisions, midnight rollovers
      </text>

      <line x1="85" y1="102" x2="85" y2="124" stroke="var(--danger)" strokeWidth="1.6" />
      <line x1="211" y1="102" x2="211" y2="124" stroke="var(--danger)" strokeWidth="1.6" />
      <line x1="333" y1="102" x2="333" y2="124" stroke="var(--warn)" strokeWidth="1.6" />

      <rect x="30" y="178" width="354" height="28" rx="6" fill="var(--danger-soft)" stroke="var(--danger-border)" />
      <text x="207" y="196" textAnchor="middle" fontSize="9.1" fontWeight="700" fill="var(--danger)">
        Result: Parallel CI runners collide; builds non-reproducible
      </text>

      {/* Right: Hermetic */}
      <rect
        x="420"
        y="10"
        width="386"
        height="208"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--ok)"
        strokeWidth="1.7"
      />
      <text x="436" y="33" fontSize="12" fontWeight="700" fill="var(--ok)">
        B. Hermetic Tests (Self-Contained Sandbox)
      </text>
      <text x="436" y="50" fontSize="10" fill="var(--text-muted)">
        Zero external network I/O; fresh ephemeral state per test case
      </text>

      {/* Isolated Sandbox A */}
      <rect x="436" y="64" width="168" height="104" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="520" y="83" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Sandbox A (Own Process)
      </text>
      <rect x="448" y="92" width="144" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="520" y="107" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        SUT + Fake Clock(t₀)
      </text>
      <rect x="448" y="120" width="144" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
      <text x="520" y="135" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Ephemeral DB / TmpDir
      </text>

      {/* Isolated Sandbox B */}
      <rect x="622" y="64" width="168" height="104" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="706" y="83" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Sandbox B (Own Process)
      </text>
      <rect x="634" y="92" width="144" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="706" y="107" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        SUT + Fake Clock(t₁)
      </text>
      <rect x="634" y="120" width="144" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
      <text x="706" y="135" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        Local Loopback / Fake
      </text>

      <rect x="436" y="178" width="354" height="28" rx="6" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="613" y="196" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ok)">
        Result: Order-independent, 100% cacheable &amp; trivially parallelized
      </text>
    </svg>
  );
}

function PyramidVsTrophySvg() {
  return (
    <svg
      viewBox="0 0 820 232"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison of Cohn's Test Pyramid versus Dodds' Testing Trophy showing proportion of Static, Unit, Integration, and End-to-End tests"
    >
      {/* Left: Test Pyramid */}
      <rect x="14" y="10" width="386" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="30" y="33" fontSize="12" fontWeight="700" fill="var(--accent)">
        A. Classic Test Pyramid (Cohn, 2009)
      </text>
      <text x="30" y="49" fontSize="10" fill="var(--text-muted)">
        Backends, compilers &amp; algorithmic libraries with pure domain cores
      </text>

      {/* Pyramid layers */}
      <polygon points="207,64 166,104 248,104" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="207" y="96" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">
        E2E (5%)
      </text>

      <polygon points="160,110 254,110 296,150 118,150" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="207" y="135" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--warn)">
        Integration (20%)
      </text>

      <polygon points="112,156 302,156 348,200 66,200" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
      <text x="207" y="183" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        Hermetic Unit Tests (75%)
      </text>

      {/* Right: Testing Trophy */}
      <rect x="420" y="10" width="386" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.6" />
      <text x="436" y="33" fontSize="12" fontWeight="700" fill="var(--purple)">
        B. Testing Trophy (Dodds, 2018)
      </text>
      <text x="613" y="49" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
        <tspan x="436" textAnchor="start">
          UI / Create-Read-Update-Delete (CRUD) apps &amp; API boundaries
        </tspan>
      </text>

      {/* Trophy layers */}
      <polygon points="613,62 574,90 652,90" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
      <text x="613" y="83" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--danger)">
        E2E (10%)
      </text>

      {/* Fat Integration middle */}
      <rect x="486" y="95" width="254" height="44" rx="10" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="613" y="114" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        Integration Tests (55%)
      </text>
      <text x="613" y="129" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
        Real Document Object Model (DOM) + DB harness
      </text>

      {/* Narrower Unit stem */}
      <rect x="536" y="144" width="154" height="26" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="613" y="161" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">
        Unit Tests (20%)
      </text>

      {/* Wide Static base */}
      <rect x="468" y="176" width="290" height="28" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="613" y="194" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--purple)">
        Static Types &amp; Linters (15% base)
      </text>
    </svg>
  );
}

function TestDoublesTaxonomySvg() {
  return (
    <svg
      viewBox="0 0 820 218"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Taxonomy of Test Doubles substituting a Depended-On Component: Stub, Spy, Mock, and Fake across State versus Interaction verification"
    >
      {/* SUT Box on left */}
      <rect x="14" y="64" width="144" height="90" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="86" y="96" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">
        SUT
      </text>
      <text x="86" y="114" textAnchor="middle" fontSize="9.6" fill="var(--text-secondary)">
        System Under Test
      </text>
      <text x="86" y="132" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        calls DOC interface
      </text>

      {/* Arrows to 4 double cards */}
      <line x1="158" y1="84" x2="210" y2="44" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="158" y1="98" x2="210" y2="92" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="158" y1="118" x2="210" y2="140" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="158" y1="134" x2="210" y2="188" stroke="var(--border-strong)" strokeWidth="1.5" />

      {/* 1. Stub */}
      <rect x="214" y="14" width="386" height="42" rx="7" fill="var(--bg-elevated)" stroke="var(--teal)" strokeWidth="1.5" />
      <rect x="224" y="23" width="66" height="24" rx="5" fill="var(--teal-soft)" stroke="var(--teal)" />
      <text x="257" y="39" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
        STUB
      </text>
      <text x="302" y="33" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Returns canned answers to indirect inputs
      </text>
      <text x="302" y="48" fontSize="9.2" fill="var(--text-muted)">
        e.g. clock.now() -&gt; 2026-01-01; does not fail test on its own
      </text>

      {/* 2. Spy */}
      <rect x="214" y="64" width="386" height="42" rx="7" fill="var(--bg-elevated)" stroke="var(--purple)" strokeWidth="1.5" />
      <rect x="224" y="73" width="66" height="24" rx="5" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="257" y="89" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        SPY
      </text>
      <text x="302" y="83" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Stub + records outbound calls for post-hoc assert
      </text>
      <text x="302" y="98" fontSize="9.2" fill="var(--text-muted)">
        e.g. mailer.sent_emails.length == 1 (indirect output capture)
      </text>

      {/* 3. Mock */}
      <rect x="214" y="114" width="386" height="42" rx="7" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.5" />
      <rect x="224" y="123" width="66" height="24" rx="5" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="257" y="139" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        MOCK
      </text>
      <text x="302" y="133" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Pre-programmed call expectations &amp; verify()
      </text>
      <text x="302" y="148" fontSize="9.2" fill="var(--text-muted)">
        Asserts exact method, args, and call count (interaction check)
      </text>

      {/* 4. Fake */}
      <rect x="214" y="164" width="386" height="42" rx="7" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.5" />
      <rect x="224" y="173" width="66" height="24" rx="5" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="257" y="189" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        FAKE
      </text>
      <text x="302" y="183" fontSize="10.2" fontWeight="700" fill="var(--text)">
        Working lightweight implementation (shortcut)
      </text>
      <text x="302" y="198" fontSize="9.2" fill="var(--text-muted)">
        e.g. In-memory Key-Value store or SQLite instead of Prod Postgres
      </text>

      {/* Right Verification Mode Axis */}
      <rect x="616" y="14" width="190" height="92" rx="8" fill="var(--warn-soft)" stroke="var(--warn-border)" />
      <text x="711" y="38" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">
        Interaction Verification
      </text>
      <text x="711" y="56" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Checks HOW SUT talks to DOC
      </text>
      <text x="711" y="72" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        (Mocks &amp; Spies)
      </text>
      <text x="711" y="92" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--danger)">
        High refactor coupling risk
      </text>

      <rect x="616" y="114" width="190" height="92" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" />
      <text x="711" y="138" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        State Verification
      </text>
      <text x="711" y="156" textAnchor="middle" fontSize="9.2" fill="var(--text-secondary)">
        Checks WHAT state / value holds
      </text>
      <text x="711" y="172" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
        (Fakes &amp; Stubs)
      </text>
      <text x="711" y="192" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ok)">
        Survives internal refactoring
      </text>
    </svg>
  );
}

export const testArchitectureAndDoublesTopic: Topic = {
  id: 'test-architecture-and-doubles',
  number: '2.1',
  title: 'Test Architecture, Hermetic Isolation & Test Doubles',
  summary:
    'Start from why non-hermetic tests flake in Continuous Integration: build hermetic isolation boundaries, weigh the Test Pyramid against the Testing Trophy, master Meszaros’s Test Doubles taxonomy, and avoid Mock-vs-Reality contract drift.',
  status: 'ready',
  sections: [
    {
      id: 'hermetic-isolation-and-pyramid',
      number: '2.1.1',
      title: 'Hermetic Isolation & The Test Pyramid vs. Testing Trophy',
      depth: 'concept',
      summary:
        'Define what makes a test hermetic, diagnose shared-state flakiness, and compare Cohn’s Test Pyramid with Dodds’ Testing Trophy across latency, fidelity, and maintenance cost.',
      prerequisites: ['Chapter 1 (testing-04-foundations-bva: EP, BVA & Clean AAA Unit Anatomy)'],
      terms: [
        'Hermetic Test',
        'System Under Test (SUT)',
        'Test Pyramid',
        'Testing Trophy',
        'Test Flakiness',
      ],
      slides: [
        {
          id: 'why-hermetic-testing',
          title: 'What Makes a Test Hermetic? Isolating the System Under Test',
          subtitle:
            'Eliminating Continuous Integration (CI) flakes caused by shared Databases (DB), live Hypertext Transfer Protocol (HTTP) calls, wall-clock time, and disk Input/Output (I/O)',
          tag: 'Concept · Isolation Invariant',
          fragments: 2,
          takeaway:
            'A hermetic test owns every dependency it touches—starting clean, making zero external network I/O, and producing the same deterministic verdict regardless of run order or host clock.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <HermeticIsolationSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Four Hidden Coupling Channels
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Tests silently couple through: (a) a shared staging Database (DB) row identifier, (b) hardcoded
                      Transmission Control Protocol (TCP) ports or temp paths, (c) wall-clock <code>now()</code> crossing
                      midnight/Daylight Saving Time, and (d) global singletons mutated without cleanup.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. The Hermetic Contract (Google Testing)
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Every test case allocates its own ephemeral data (in-memory store, per-test schema, or unique
                      temp dir), injects a controllable clock/pseudorandom seed, and keeps all network I/O inside local
                      loopback or in-process fakes—enabling safe parallel CI sharding and build-cache hits.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A test suite that passes 99% of the time and fails randomly 1% of the time on a 50-commit-per-day
                repository breaks developer trust: engineers start blindly clicking "Re-run CI" instead of investigating
                real regressions.
              </p>
              <p>
                In <em>Software Engineering at Google</em>, Winters, Manshreck, and Wright formalize{' '}
                <strong>Hermeticity</strong>: a test should contain all setup, execution, verification, and teardown
                within itself, requiring zero external services, fixed ports, or shared mutable fixtures.
              </p>
              <ul>
                <li>
                  <strong>Order-independence:</strong> Running tests in reverse or shuffled order (e.g.,{' '}
                  <code>pytest-randomly</code>) immediately exposes hidden shared-state leaks between test cases.
                </li>
                <li>
                  <strong>Hermetic ≠ "Unit only":</strong> Even an integration test spinning up an ephemeral local
                  PostgreSQL container on an OS-assigned port (<code>:0</code>) with a fresh schema per test can be
                  hermetic, provided no external internet traffic or cross-test rows leak.
                </li>
              </ul>
              <Callout kind="pitfall" title="The Shared Staging Database Trap">
                Pointing Continuous Integration (CI) tests at a shared staging database creates race conditions whenever
                two pull requests run simultaneously. If PR #101 deletes a seeded user while PR #102 asserts its count,
                PR #102 fails on a perfectly valid change—classic non-hermetic flakiness.
              </Callout>
            </>
          ),
          terms: ['Hermetic Test', 'System Under Test (SUT)', 'Test Flakiness'],
          references: [
            {
              label: 'Software Engineering at Google — Ch. 11 Testing Overview & Ch. 12 Unit Testing',
              authors: 'Winters, T., Manshreck, T., & Wright, H.',
              venue: "O'Reilly Media",
              year: 2020,
            },
          ],
        },
        {
          id: 'hermetic-sandbox-worked-trace',
          title: 'Worked Trace: Turning an Order-Dependent Flake Into a Hermetic Test',
          subtitle: 'Hand-tracing how global caches and system clocks break parallel runs—and fixing both in 6 lines',
          tag: 'Concept · Worked Example',
          fragments: 0,
          takeaway:
            'Eliminating shared module globals and reading time from an injected parameter makes test order completely irrelevant.',
          visual: (
            <CodeWalkthrough
              title="Non-Hermetic Order-Dependent Suite vs. Hermetic Per-Test Isolation"
              filename="coupon_cache_test.py"
              language="python"
              code={`# NON-HERMETIC: shared global dict leaks state between tests!
COUPON_CACHE = {}

def test_apply_vip_coupon():
    COUPON_CACHE["VIP"] = 20          # Mutates global state!
    assert discount("VIP") == 20

def test_expired_coupon_rejected():
    # Passes ONLY if run BEFORE test_apply_vip_coupon!
    assert discount("VIP") == 0

# HERMETIC FIX: fresh store + explicit timestamp per test
def test_expired_coupon_hermetic():
    store = InMemoryCouponStore()     # Fresh isolated sandbox
    assert discount("VIP", store, now_ts=1_700_000_000) == 0`}
              steps={[
                {
                  title: '1. Shared Global State Leaks Across Tests',
                  lines: [2, 5, 6],
                  tag: 'Pollution Source',
                  explanation:
                    'test_apply_vip_coupon writes "VIP" into the shared module-level COUPON_CACHE and never cleans up.',
                },
                {
                  title: '2. Order-Dependent Failure',
                  lines: [8, 9, 10],
                  tag: 'Hidden Flake',
                  explanation:
                    'When pytest runs [test_expired, test_apply], both pass. When CI shards or shuffles to [test_apply, test_expired], test_expired fails with 20 != 0!',
                },
                {
                  title: '3. Hermetic Per-Test Store + Injected Clock',
                  lines: [13, 14, 15],
                  tag: 'Hermetic Fix',
                  explanation:
                    'Constructing a fresh InMemoryCouponStore inside each test and passing now_ts explicitly makes every test safe under parallel sharding and randomized execution order.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Step through lines 1–15 to see why shared state is the #1 enemy of fast Continuous Integration (CI). In a
                1,000-test suite, running tests in file order hides the bug for months until a developer renames a file or
                enables parallel workers (<code>pytest -n auto</code>). Giving every test its own fresh{' '}
                <code>InMemoryCouponStore</code> and explicit timestamp guarantees identical results in any order.
              </p>
            </>
          ),
        },
        {
          id: 'pyramid-vs-trophy',
          title: 'Test Pyramid vs. Testing Trophy: Speed, Fidelity & Cost',
          subtitle:
            'Balancing fast hermetic Unit tests against Integration boundaries and expensive End-to-End (E2E) User Interface (UI) suites',
          tag: 'Concept · Portfolio Economics',
          fragments: 2,
          takeaway:
            'Choose the Test Pyramid when core business invariants live in pure domain logic, and lean toward the Testing Trophy when risk lives in Database queries, HTTP serialization, and UI integration.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <PyramidVsTrophySvg />
              <MetricChart
                title="Typical Per-Test Latency & Maintenance Cost Across Tiers (Order-of-Magnitude Budget)"
                defaultScale="log"
                items={[
                  {
                    label: 'Static Analysis & Types',
                    sublabel: 'tsc / mypy / clippy (whole-module pass)',
                    value: 0.5,
                    displayValue: '~0.5 ms / fn',
                    tone: 'purple',
                  },
                  {
                    label: 'Hermetic Unit Test',
                    sublabel: 'In-process, zero disk/network I/O',
                    value: 2,
                    displayValue: '1 – 5 ms',
                    tone: 'ok',
                  },
                  {
                    label: 'Integration Test (Local)',
                    sublabel: 'Ephemeral SQLite/Docker DB + HTTP handler',
                    value: 120,
                    displayValue: '50 – 300 ms',
                    tone: 'accent',
                  },
                  {
                    label: 'Browser / Multi-Service E2E',
                    sublabel: 'Headless browser + real cluster + async waits',
                    value: 4500,
                    displayValue: '2 – 15 s',
                    tone: 'danger',
                  },
                ]}
                footnote="Note: E2E tests execute ~1,000× slower than hermetic unit tests and suffer multiplicative flakiness across UI selectors, network timeouts, and cold caches."
              />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. When the Test Pyramid Dominates</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      Compilers, pricing engines, parsers, and state machines have dense combinatorial edge cases
                      (<code>O(100+)</code> branches) inside pure functions. Testing those via slow End-to-End (E2E)
                      browser journeys is prohibitively slow and opaque on failure.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. When the Testing Trophy Dominates
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      In Application Programming Interface (API) gateways and User Interface (UI) apps, bugs hide in
                      serialization, permissions, and Structured Query Language (SQL) joins—not pure arithmetic.
                      Over-mocked unit tests miss integration wiring, whereas Testing Trophy integration tests catch
                      real boundary bugs.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Mike Cohn’s <strong>Test Pyramid</strong> (2009) warns against the "Ice Cream Cone" anti-pattern—teams
                writing hundreds of brittle Selenium UI scripts and manual QA checklists while neglecting fast unit
                suites.
              </p>
              <p>
                Kent C. Dodds’ <strong>Testing Trophy</strong> (2018) adapts that economics for modern statically typed
                web applications: compilers (TypeScript/Rust) already eliminate whole classes of typo/type bugs cheaply at
                the base, while heavy mocking inside Unit tests can accidentally verify mocks rather than real
                component collaboration.
              </p>
              <Callout kind="invariant" title="Confidence Per Millisecond Is the True Objective">
                Neither shape is dogma. Ask: <em>"At the cheapest tier that faithfully exercises the real failure mode,
                how many milliseconds does one regression signal cost?"</em> Keep the E2E tip strictly focused on
                critical revenue/auth smoke paths, and push edge-case combinatorics down to fast hermetic tiers.
              </Callout>
            </>
          ),
          terms: ['Test Pyramid', 'Testing Trophy'],
          references: [
            {
              label: 'Succeeding with Agile: Software Development Using Scrum',
              authors: 'Cohn, M.',
              venue: 'Addison-Wesley',
              year: 2009,
            },
            {
              label: 'The Testing Trophy and Testing Classifications',
              authors: 'Dodds, K. C.',
              venue: 'TestingJavaScript / kentcdodds.com',
              year: 2018,
            },
          ],
        },
        {
          id: 'check-hermetic-pyramid',
          title: 'Diagnostic Check: Hermetic Isolation & Pyramid Trade-Offs',
          subtitle: 'Predict -> Observe -> Explain',
          tag: 'Retrieval Check · Section 2.1.1',
          takeaway:
            'Moving combinatorics into hermetic unit/integration tests and replacing shared staging state with isolated ephemeral resources eliminates CI order-dependence without sacrificing bug detection.',
          visual: (
            <CheckQuestion
              scenario="A team's Continuous Integration (CI) suite has 400 End-to-End (E2E) browser tests pointing at a shared staging Database (DB). Builds take 42 minutes and fail randomly ~12% of the time when two Pull Requests (PRs) run concurrently."
              prompt="Which architectural change addresses BOTH the 12% cross-PR flakiness AND the 42-minute feedback latency most effectively?"
              options={[
                {
                  id: 'a',
                  label: 'Add automatic 3× retries to every E2E test in CI and run them serially',
                  detail: 'Retrying masks intermittent failures while making feedback even slower.',
                },
                {
                  id: 'b',
                  label: 'Push edge-case logic to hermetic unit/integration tests and give each integration test an ephemeral DB/sandbox',
                  detail: 'Removes shared mutable state and shifts combinatorial checks to fast milliseconds-scale tiers.',
                },
                {
                  id: 'c',
                  label: 'Mock every internal function call inside unit tests and delete all integration and E2E tests',
                  detail: 'Leaves API serialization, SQL queries, and auth middleware completely unverified.',
                },
                {
                  id: 'd',
                  label: 'Keep the shared staging DB, but sleep(2s) before assertions so concurrent writes settle',
                  detail: 'Arbitrary sleeps waste CI minutes and still race under heavy load.',
                },
              ]}
              correctId="b"
              explanation="The 12% flakiness stems from non-hermetic shared mutable state (the staging DB), and the 42-minute latency stems from testing combinatorial logic at the E2E browser tier (an Ice Cream Cone). Shifting edge cases down to hermetic unit/local-integration tiers with ephemeral per-test schemas/sandboxes fixes both root causes simultaneously."
            />
          ),
          notes: (
            <p>
              Notice why Option A (retries) is dangerous in production engineering: automatic retries turn deterministic
              concurrency/isolation bugs into ignored background noise until they reach users in production.
            </p>
          ),
        },
      ],
    },
    {
      id: 'test-doubles-and-contract-drift',
      number: '2.1.2',
      title: 'Test Doubles Taxonomy & Contract Drift Hazards',
      depth: 'mechanism',
      summary:
        'Classify Dummy, Stub, Spy, Mock, and Fake by state vs. interaction verification, trace how Mock-vs-Reality contract drift produces green builds over broken code, and apply Fake-first design rules.',
      prerequisites: ['Section 2.1.1 (Hermetic Isolation & Pyramid vs. Trophy)'],
      terms: [
        'Test Double',
        'Fake',
        'Stub',
        'Mock',
        'Spy',
        'Contract Drift',
      ],
      slides: [
        {
          id: 'test-doubles-taxonomy',
          title: 'Test Doubles Taxonomy: Stub, Spy, Mock & Fake',
          subtitle:
            'How the System Under Test (SUT) replaces a Depended-On Component (DOC) using Gerard Meszaros’s taxonomy',
          tag: 'Mechanism · Test Doubles',
          fragments: 2,
          takeaway:
            'Fakes and Stubs support State Verification (surviving internal refactors), whereas Mocks and Spies assert Interaction Verification (coupling tests to exact call sequences).',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <TestDoublesTaxonomySvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Indirect Inputs vs. Indirect Outputs</div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A <strong>Dummy</strong> merely satisfies a parameter signature (never read). A{' '}
                      <strong>Stub</strong> supplies canned <em>indirect inputs</em> (e.g., returning{' '}
                      <code>rate = 1.08</code>). A <strong>Spy</strong> records <em>indirect outputs</em> (sent
                      emails, emitted metrics) for post-test assertions.
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Why Google Prefers Real &gt; Fake &gt; Stub &gt; Mock
                    </div>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      A <strong>Fake</strong> (such as an in-memory key-value map or SQLite) implements real stateful
                      semantics cheaply. Because tests assert observable final state rather than private method calls,
                      refactoring the SUT’s internals without changing behavior keeps every Fake-based test green.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Developers casually call every stand-in a "mock", blurring a crucial engineering distinction formalized
                by Gerard Meszaros (<em>xUnit Test Patterns</em>) and popularized by Martin Fowler (<em>Mocks Aren’t
                Stubs</em>):
              </p>
              <ul>
                <li>
                  <strong>State Verification (Classicist / Fake + Stub):</strong> Run the SUT with a Fake/Stub DOC and
                  assert the returned value or post-condition in the Fake (e.g., <code>assert db.get(order_id).status == "PAID"</code>).
                </li>
                <li>
                  <strong>Interaction Verification (Mockist / Mock + Spy):</strong> Assert <em>how</em> the SUT invoked
                  its collaborator (e.g., <code>mock_db.execute.assert_called_once_with(...)</code>).
                </li>
              </ul>
              <Callout kind="production" title="When Interaction Verification Is Actually Right">
                Use a <strong>Spy</strong> or <strong>Mock</strong> deliberately when the collaboration itself <em>is</em>{' '}
                the public contract—for example, verifying that a cache hit avoids calling an expensive upstream billing
                API (<code>assert billing_spy.calls == 0</code>), or that an audit logger emits an event on failure.
              </Callout>
            </>
          ),
          terms: ['Test Double', 'Fake', 'Stub', 'Mock', 'Spy'],
          references: [
            {
              label: 'xUnit Test Patterns: Refactoring Test Code',
              authors: 'Meszaros, G.',
              venue: 'Addison-Wesley',
              year: 2007,
            },
            {
              label: "Mocks Aren't Stubs",
              authors: 'Fowler, M.',
              venue: 'martinfowler.com',
              year: 2007,
            },
          ],
        },
        {
          id: 'test-doubles-worked-code',
          title: 'Worked Code: Comparing Stub, Spy, Mock & Fake on One Tiny Service',
          subtitle: 'Seeing exact Python implementations of all four doubles on an alert-notification boundary',
          tag: 'Mechanism · Worked Example',
          fragments: 0,
          takeaway:
            'Stubs feed indirect inputs, Spies record indirect outputs for later state checks, Mocks enforce pre-programmed call expectations, and Fakes implement real working in-memory behavior.',
          visual: (
            <CodeWalkthrough
              title="Four Test Doubles on AlertService(clock, notifier)"
              filename="test_doubles_compare.py"
              language="python"
              code={`# 1. STUB: supplies a canned indirect input (current hour = 23)
class StubClock:
    def hour(self) -> int: return 23

# 2. SPY / FAKE: records outbound alerts in memory for State Verification
class FakeNotifier:
    def __init__(self): self.sent = []
    def send(self, msg: str): self.sent.append(msg)

def test_quiet_hours_with_stub_and_fake():
    notifier = FakeNotifier()
    AlertService(clock=StubClock(), notifier=notifier).on_error("DB_DOWN")
    assert notifier.sent == []       # State check: zero alerts sent at 23:00

# 3. MOCK: verifies interaction signature directly (couples to method name!)
def test_alert_with_mock(mocker):
    notifier = mocker.Mock()
    AlertService(clock=StubClock(), notifier=notifier).on_error("DB_DOWN")
    notifier.send.assert_not_called()`}
              steps={[
                {
                  title: '1. Stub Supplies Canned Indirect Input',
                  lines: [2, 3],
                  tag: 'Stub',
                  explanation:
                    'StubClock returns 23 whenever AlertService asks for the time. It never fails the test itself—it merely steers execution into the quiet-hours branch.',
                },
                {
                  title: '2. Fake / Spy Captures State Cleanly',
                  lines: [6, 7, 8, 10, 11, 12, 13],
                  tag: 'Fake / Spy',
                  explanation:
                    'FakeNotifier stores sent messages in a plain Python list so the test asserts observable state (`notifier.sent == []`). Even if AlertService switches internally from `send()` to `send_batch()`, the Fake stays compatible.',
                },
                {
                  title: '3. Mock Verifies Specific Method Calls',
                  lines: [16, 17, 18, 19],
                  tag: 'Mock',
                  explanation:
                    'mocker.Mock() asserts that `.send` was never invoked. Use Mocks sparingly when preventing an expensive call is itself the public contract, because renaming internal methods breaks mock assertions.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Compare lines 10–13 against lines 16–19 carefully: both tests verify the quiet-hours rule on{' '}
                <code>AlertService</code>, yet the Fake/Stub version checks <em>observable outcome</em> (no message was
                queued in <code>notifier.sent</code>), whereas the Mock version checks <em>exact method interaction</em> (
                <code>notifier.send</code> was not called). Prefer Fakes and Stubs by default so internal refactors never
                trigger false test failures.
              </p>
            </>
          ),
        },
        {
          id: 'mock-vs-reality-contract-drift',
          title: 'Mock-vs-Reality Contract Drift & Overspecified Tests',
          subtitle:
            'Why unit suites with 100% mocked Application Programming Interface (API) & Structured Query Language (SQL) dependencies pass in CI while production fails',
          tag: 'Mechanism · Failure Mode',
          fragments: 0,
          takeaway:
            'Mocks freeze your past assumptions about a dependency; whenever real dependencies evolve without shared contract tests, mocked tests stay green while production breaks.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <SequenceDiagram
                title="How Mock-vs-Reality Contract Drift Causes False-Green Builds"
                actors={[
                  { id: 'test', label: 'Unit Test Suite', sublabel: 'Mocks PaymentAPI' },
                  { id: 'sut', label: 'CheckoutService', sublabel: 'SUT' },
                  { id: 'mock', label: 'MockGateway', sublabel: 'Stale Assumption' },
                  { id: 'real', label: 'Real PaymentAPI', sublabel: 'v2 Deployed' },
                ]}
                steps={[
                  {
                    from: 'test',
                    to: 'mock',
                    label: 'stub charge() -> {"ok": true}',
                    detail: 'Test author programs the mock from v1 docs: return {"ok": true} on card decline/success.',
                  },
                  {
                    from: 'test',
                    to: 'sut',
                    label: 'checkout(cart)',
                    detail: 'CheckoutService runs with MockGateway injected.',
                  },
                  {
                    from: 'sut',
                    to: 'mock',
                    label: 'charge(amount=5000)',
                    detail: 'Mock returns {"ok": true}; unit test PASSES and CI merges.',
                    kind: 'return',
                  },
                  {
                    from: 'sut',
                    to: 'real',
                    label: 'PROD: charge(amount=5000)',
                    detail: 'Real PaymentAPI v2 upgraded: returns {"status": "SUCCEEDED"} or raises CardDeclinedError instead of {"ok": false}!',
                    kind: 'fault',
                  },
                  {
                    from: 'real',
                    to: 'sut',
                    label: 'KeyError("ok") / Unhandled Exception!',
                    detail: 'Contract Drift: CheckoutService crashes in production while mocked unit tests remain 100% green.',
                    kind: 'fault',
                  },
                ]}
              />

              <CodeWalkthrough
                title="Brittle Interaction Mock vs. Contract-Verified Fake"
                filename="order_service_test.py"
                language="python"
                code={`# 1. BRITTLE: couples test to exact internal SQL/save call sequence
def test_place_order_brittle(mocker):
    repo = mocker.Mock()
    svc = OrderService(repo)
    svc.place_order(user_id=7, cents=1999)
    repo.save.assert_called_once_with(user_id=7, cents=1999, status="NEW")

# 2. RESILIENT: Fake repository enforces schema & state invariants
class FakeOrderRepo:
    def __init__(self): self.rows = {}
    def save(self, order: Order): self.rows[order.id] = order
    def get(self, oid: str) -> Order: return self.rows[oid]

def test_place_order_resilient():
    repo = FakeOrderRepo()  # Also verified by shared RepoContractSuite!
    oid = OrderService(repo).place_order(user_id=7, cents=1999)
    assert repo.get(oid).status == "NEW"`}
                steps={[
                  {
                    title: '1. Overspecified Interaction Assertion',
                    lines: [2, 3, 4, 5, 6],
                    tag: 'Refactor Hazard',
                    explanation:
                      'If OrderService refactors repo.save(...) into repo.upsert(...) or batches two writes, this test fails even though observable behavior is 100% intact.',
                  },
                  {
                    title: '2. Fake Implements Real Semantics',
                    lines: [9, 10, 11, 12],
                    tag: 'State Verification',
                    explanation:
                      'FakeOrderRepo maintains actual in-memory state. To prevent drift, run the exact same RepoContractSuite against both FakeOrderRepo and PostgresOrderRepo.',
                  },
                  {
                    title: '3. Assert Observable Outcome',
                    lines: [14, 15, 16, 17],
                    tag: 'Decoupled Oracle',
                    explanation:
                      'The test verifies the business invariant (an order exists in status NEW) regardless of how OrderService internally talks to storage.',
                  },
                ]}
              />
            </div>
          ),
          notes: (
            <>
              <p>
                <strong>Contract Drift</strong> occurs whenever the mental model baked into a Mock or Fake diverges from
                the real production Depended-On Component (DOC). There are two primary antidotes:
              </p>
              <ol>
                <li>
                  <strong>Shared Contract Test Suites:</strong> Write one parameterized test suite verifying the
                  interface’s edge cases (idempotency keys, null handling, exception types, pagination ordering) and run
                  it against <em>both</em> the real implementation (e.g., PostgreSQL / Stripe sandbox) and the Fake.
                </li>
                <li>
                  <strong>Prefer Real Implementations When Fast &amp; Hermetic:</strong> Never mock a pure helper, an
                  in-memory parser, or a local SQLite/TempDir if running the real dependency takes &lt; 5 ms!
                </li>
              </ol>
              <Callout kind="invariant" title="Don't Mock Types You Don't Own">
                Mocking third-party SDK internals (HTTP clients, ORMs, cloud SDKs) is the #1 source of contract drift.
                Wrap external vendors behind a thin application-owned adapter, test the adapter against the real vendor
                sandbox or recorded contract fixtures, and use a contract-verified Fake inside core domain tests.
              </Callout>
            </>
          ),
          terms: ['Contract Drift', 'Fake', 'Mock'],
          references: [
            {
              label: 'Software Engineering at Google — Ch. 13 Test Doubles',
              authors: 'Winters, T., Manshreck, T., & Wright, H.',
              venue: "O'Reilly Media",
              year: 2020,
            },
          ],
        },
        {
          id: 'check-test-doubles',
          title: 'Diagnostic Check: Choosing Doubles & Avoiding Contract Drift',
          subtitle: 'Predict -> Observe -> Explain',
          tag: 'Retrieval Check · Section 2.1.2',
          takeaway:
            'A Fake backed by a shared contract suite provides realistic stateful semantics for fast hermetic tests without locking callers to private method sequences or drifting silently from production.',
          visual: (
            <CheckQuestion
              scenario="An engineer writes unit tests for InvoiceService using mock_billing.charge.assert_called_once_with(cents=500, currency='USD'). Months later, BillingGateway switches from raising TimeoutError to returning ChargeResult(status='RETRY'), and InvoiceService is refactored to call charge_with_idempotency()."
              prompt="Which failure pattern explains why the original mock-based tests gave BOTH false negatives on refactor AND false positives on the BillingGateway change?"
              options={[
                {
                  id: 'a',
                  label: 'The tests used a Dummy instead of a Stub, skipping all return-value checks',
                  detail: 'Dummies only fill unused arguments and do not assert exact method signatures.',
                },
                {
                  id: 'b',
                  label: 'State verification always fails when idempotency keys are added to an API',
                  detail: 'State verification checks final balances/records rather than method names.',
                },
                {
                  id: 'c',
                  label: 'Fakes cannot represent error codes or retry statuses in memory',
                  detail: 'In-memory Fakes routinely simulate error states and idempotency tables.',
                },
                {
                  id: 'd',
                  label: 'Interaction verification coupled tests to private call syntax (false red on refactor) while mock expectations drifted from BillingGateway (false green on v2 contract)',
                  detail: 'Mocking exact calls enforces stale assumptions and breaks whenever collaborators are renamed.',
                },
              ]}
              correctId="d"
              explanation="Interaction-verified Mocks suffer from a two-sided trap: (1) renaming or batching collaborator calls breaks the test even when behavior is identical (refactor fragility), and (2) because the Mock is hand-configured with v1 assumptions (raising TimeoutError), it never notices when the real BillingGateway changes its contract to ChargeResult(status='RETRY'). A Fake validated by a shared contract suite eliminates both hazards."
            />
          ),
          notes: (
            <p>
              Think of a Fake + Contract Suite as a double lock: the Fake keeps unit tests sub-millisecond and hermetic,
              while the shared contract suite guarantees the Fake cannot silently diverge from the real production
              dependency.
            </p>
          ),
        },
      ],
    },
  ],
};
