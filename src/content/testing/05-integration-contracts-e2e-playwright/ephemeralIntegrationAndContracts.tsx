import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CodeWalkthrough,
  Derivation,
  Fragment,
  MathFormula,
  SequenceDiagram,
  CheckQuestion,
} from '@/primitives';

function MockVsPostgresSvg() {
  return (
    <svg
      viewBox="0 0 820 206"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison showing an in-memory mock repository passing silently while real PostgreSQL catches ON CONFLICT NULL return and NOT NULL constraint errors"
    >
      {/* Left: In-Memory Mock */}
      <rect x="12" y="10" width="388" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--warn)" strokeWidth="1.7" />
      <text x="28" y="33" fontSize="11.6" fontWeight="700" fill="var(--warn)">
        A. In-Memory Dict / SQLite Mock Repository
      </text>

      <rect x="28" y="46" width="356" height="38" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="40" y="62" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        1. Duplicate Idempotency Retry
      </text>
      <text x="40" y="76" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        dict[key] = row -&gt; returns existing row (never NULL)
      </text>

      <rect x="28" y="92" width="356" height="38" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="40" y="108" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        2. Missing NOT NULL Column (currency=None)
      </text>
      <text x="40" y="122" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Python dict stores None without constraint check
      </text>

      <rect x="28" y="140" width="356" height="40" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="206" y="158" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Unit Suite Result: GREEN (False Confidence!)
      </text>
      <text x="206" y="172" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Both defects pass CI and crash against prod PostgreSQL
      </text>

      {/* Right: Real Ephemeral Postgres */}
      <rect x="420" y="10" width="388" height="186" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.7" />
      <text x="436" y="33" fontSize="11.6" fontWeight="700" fill="var(--accent)">
        B. Ephemeral PostgreSQL (Testcontainers + Migrations)
      </text>

      <rect x="436" y="46" width="356" height="38" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="448" y="62" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        1. INSERT ... ON CONFLICT DO NOTHING RETURNING id
      </text>
      <text x="448" y="76" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Returns 0 rows (None) -&gt; catches TypeError on row[0]
      </text>

      <rect x="436" y="92" width="356" height="38" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="448" y="108" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        2. SQLSTATE 23502 (not_null_violation)
      </text>
      <text x="448" y="122" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Migration 004 rejects currency=NULL before commit
      </text>

      <rect x="436" y="140" width="356" height="40" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="614" y="158" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Integration Suite: CAUGHT IN ~180 ms
      </text>
      <text x="614" y="172" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Real SQL parser, constraints, and MVCC locks verified
      </text>
    </svg>
  );
}

function TestcontainersArchSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Testcontainers architecture with pytest runner talking to Docker/OCI socket, Ryuk reaper sidecar, and RAM-backed tmpfs PostgreSQL container"
    >
      <defs>
        <marker id="tc-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="tc-arr-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
        </marker>
      </defs>

      <rect x="10" y="10" width="800" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Testcontainers Ephemeral Lifecycle (Open Container Initiative (OCI) + tmpfs + Ryuk Reaper)
      </text>

      {/* Runner */}
      <rect x="26" y="52" width="186" height="118" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="119" y="75" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--accent)">
        Test Runner (pytest)
      </text>
      <text x="119" y="95" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        1. Bind host port :0
      </text>
      <text x="119" y="113" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        2. Run SQL migrations once
      </text>
      <text x="119" y="131" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text)">
        3. Per-test TX rollback
      </text>
      <text x="119" y="152" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
        Zero hardcoded ports
      </text>

      {/* Arrow Runner -> OCI Daemon */}
      <line x1="212" y1="95" x2="262" y2="95" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#tc-arr)" />
      <text x="237" y="86" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        Docker Socket
      </text>

      {/* OCI + Ryuk */}
      <rect x="268" y="52" width="212" height="54" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="374" y="73" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--text)">
        OCI Daemon / Socket
      </text>
      <text x="374" y="91" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Maps 127.0.0.1:54321 -&gt; 5432
      </text>

      <rect x="268" y="116" width="212" height="54" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.5" />
      <text x="374" y="136" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--warn)">
        Ryuk Reaper Sidecar
      </text>
      <text x="374" y="154" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        TCP heartbeat; GC on SIGKILL
      </text>

      {/* Arrow Ryuk -> Postgres */}
      <line x1="480" y1="79" x2="526" y2="79" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#tc-arr)" />
      <line x1="480" y1="143" x2="526" y2="143" stroke="var(--warn)" strokeWidth="1.8" strokeDasharray="4 2" markerEnd="url(#tc-arr-warn)" />

      {/* Postgres tmpfs Container */}
      <rect x="532" y="52" width="260" height="118" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
      <text x="662" y="75" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ok)">
        postgres:16-alpine (tmpfs)
      </text>
      <text x="662" y="95" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text)">
        PGDATA in RAM (tmpfs mount)
      </text>
      <text x="662" y="113" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text)">
        fsync=off · synchronous_commit=off
      </text>
      <text x="662" y="131" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text)">
        full_page_writes=off
      </text>
      <text x="662" y="152" textAnchor="middle" fontSize="8.8" fill="var(--text-secondary)">
        Eliminates disk WAL flush latency
      </text>
    </svg>
  );
}

function StagingVsPactSvg() {
  return (
    <svg
      viewBox="0 0 820 202"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Comparison between tangled O(M squared) shared staging environment and decoupled asynchronous Pact Broker contract verification"
    >
      <defs>
        <marker id="st-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
        </marker>
        <marker id="st-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      {/* Left: Shared Staging */}
      <rect x="12" y="10" width="380" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="28" y="32" fontSize="11.4" fontWeight="700" fill="var(--danger)">
        A. Shared Staging Bottleneck (O(M^2) Coupling)
      </text>

      <rect x="34" y="50" width="102" height="34" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="85" y="71" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        orders-web
      </text>

      <rect x="264" y="50" width="102" height="34" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="315" y="71" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        orders-api
      </text>

      <rect x="34" y="114" width="102" height="34" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="85" y="135" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--danger)">
        auth-svc (BROKEN)
      </text>

      <rect x="264" y="114" width="102" height="34" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
      <text x="315" y="135" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
        billing-svc
      </text>

      {/* Tangled lines */}
      <line x1="136" y1="67" x2="264" y2="67" stroke="var(--danger)" strokeWidth="1.4" strokeDasharray="3 2" />
      <line x1="136" y1="67" x2="264" y2="131" stroke="var(--danger)" strokeWidth="1.4" strokeDasharray="3 2" />
      <line x1="136" y1="131" x2="264" y2="67" stroke="var(--danger)" strokeWidth="1.4" strokeDasharray="3 2" />
      <line x1="85" y1="84" x2="85" y2="114" stroke="var(--danger)" strokeWidth="1.6" />

      <text x="202" y="175" textAnchor="middle" fontSize="9.1" fontWeight="700" fill="var(--danger)">
        1 broken service halts deploys across all M teams!
      </text>

      {/* Right: Decoupled Contract Testing */}
      <rect x="412" y="10" width="396" height="182" rx="10" fill="var(--bg-elevated)" stroke="var(--ok)" strokeWidth="1.6" />
      <text x="428" y="32" fontSize="11.4" fontWeight="700" fill="var(--ok)">
        B. Asynchronous Consumer-Driven Contract (Pact)
      </text>

      <rect x="428" y="54" width="110" height="58" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="483" y="75" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        Consumer CI
      </text>
      <text x="483" y="92" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Mock Server -&gt;
      </text>
      <text x="483" y="104" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        pact.json
      </text>

      <line x1="538" y1="83" x2="562" y2="83" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#st-arr)" />

      <rect x="568" y="48" width="96" height="72" rx="8" fill="var(--purple-soft)" stroke="var(--purple)" strokeWidth="1.5" />
      <text x="616" y="74" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--purple)">
        Pact Broker
      </text>
      <text x="616" y="92" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Versions +
      </text>
      <text x="616" y="104" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
        Matrix
      </text>

      <line x1="686" y1="83" x2="668" y2="83" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#st-arr-ok)" />

      <rect x="690" y="54" width="104" height="58" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="742" y="75" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        Provider CI
      </text>
      <text x="742" y="92" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        Replays pact
      </text>
      <text x="742" y="104" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text)">
        isolated!
      </text>

      <rect x="428" y="130" width="366" height="44" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="611" y="149" textAnchor="middle" fontSize="9.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        can-i-deploy checks matrix in &lt;200 ms at deploy time
      </text>
      <text x="611" y="164" textAnchor="middle" fontSize="8.7" fill="var(--text-muted)">
        Consumer &amp; Provider never need to run live together in CI
      </text>
    </svg>
  );
}

function PactMatrixSvg() {
  return (
    <svg
      viewBox="0 0 820 190"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Pact Broker verification matrix cross-referencing Consumer git SHAs against Provider git SHAs and production deployment tags"
    >
      <rect x="10" y="10" width="800" height="170" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
      <text x="26" y="32" fontSize="11.5" fontWeight="700" fill="var(--text)">
        Pact Broker Matrix: Consumer Secure Hash Algorithm (SHA) vs. Provider SHA
      </text>

      {/* Column headers */}
      <text x="195" y="58" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        orders-api @a11f (prod)
      </text>
      <text x="415" y="58" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
        orders-api @b29c (main)
      </text>
      <text x="655" y="58" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        can-i-deploy Verdict
      </text>

      {/* Row 1 */}
      <rect x="26" y="70" width="120" height="38" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="86" y="93" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        web @f01d (prod)
      </text>

      <rect x="156" y="70" width="164" height="38" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="238" y="93" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        PASS (verified)
      </text>

      <rect x="334" y="70" width="164" height="38" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="416" y="93" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        FAIL (missing totalCents)
      </text>

      <rect x="512" y="70" width="282" height="38" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="653" y="93" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
        api @b29c -&gt; prod: BLOCKED (breaks web @f01d)
      </text>

      {/* Row 2 */}
      <rect x="26" y="118" width="120" height="38" rx="6" fill="var(--bg-subtle)" stroke="var(--border)" />
      <text x="86" y="141" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
        web @c88e (feat)
      </text>

      <rect x="156" y="118" width="164" height="38" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" />
      <text x="238" y="141" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
        FAIL (expects total_cents)
      </text>

      <rect x="334" y="118" width="164" height="38" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="416" y="141" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        PASS (verified)
      </text>

      <rect x="512" y="118" width="282" height="38" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="653" y="141" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Deploy api @b29c + web @c88e together: SAFE
      </text>
    </svg>
  );
}

export const ephemeralIntegrationAndContractsTopic: Topic = {
  id: 'ephemeral-integration-and-contracts',
  number: '3.1',
  title: 'Ephemeral Integration Suites & Consumer-Driven Contract Testing',
  summary:
    'Replace deceptive repository mocks with fast ephemeral Testcontainers (tmpfs, Ryuk reaping, rollback/template isolation) and eliminate slow shared-staging bottlenecks via Consumer-Driven Contract Testing (Pact), OpenAPI Bi-Directional gates, and Protobuf compatibility checks.',
  status: 'ready',
  sections: [
    {
      id: 'ephemeral-testcontainers-integration',
      number: '3.1.1',
      title: 'Why Mocked Repositories Lie & Ephemeral Testcontainers',
      depth: 'concept',
      summary:
        'Expose SQL dialect, constraint, MVCC transaction, and serialization blind spots in mocked repositories; formalize integration fidelity vs. latency bounds; and dissect Testcontainers tmpfs, Ryuk reaping, and per-test database isolation mechanics.',
      prerequisites: ['Chapter 2 (testing-01-pyramids: Test Doubles & Contract Drift)'],
      terms: [
        'Testcontainers',
        'tmpfs',
        'Ryuk Reaper',
        'Multi-Version Concurrency Control (MVCC)',
        'Transaction Rollback Isolation',
      ],
      slides: [
        {
          id: 'mocked-repos-lie-basics',
          title: 'Why Mocked Repositories Lie in Production',
          subtitle:
            'Unit mocks verify your assumptions about Structured Query Language (SQL), Multi-Version Concurrency Control (MVCC), and schemas—not the real database',
          tag: 'Basics · Worked Example',
          fragments: 2,
          takeaway:
            'In-memory repository mocks and dialect substitutes (like SQLite for PostgreSQL) silently ignore constraints, NULL semantics, lock contention, and Object-Relational Mapping (ORM) serialization boundaries.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <MockVsPostgresSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Four Ways Mocked Repositories Lie</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>SQL Dialect &amp; NULL Quirks:</strong> <code>INSERT ... ON CONFLICT DO NOTHING RETURNING</code> returns <code>0 rows</code> on conflict; partial indexes and <code>JSONB</code> operators behave differently across engines.
                      </li>
                      <li>
                        <strong>Schema Constraints:</strong> <code>NOT NULL</code>, <code>CHECK</code>, <code>FOREIGN KEY</code>, and <code>UNIQUE</code> violations never fire inside a Python <code>dict</code> or stub.
                      </li>
                      <li>
                        <strong>MVCC Locking &amp; Isolation:</strong> In PostgreSQL,{' '}
                        <strong>Multi-Version Concurrency Control (MVCC)</strong> gives each transaction a consistent
                        row-version snapshot—so <code>SELECT ... FOR UPDATE</code> locks, deadlocks, and serialization
                        conflicts (<code>40001</code>) cannot be simulated faithfully by sequential mocks.
                      </li>
                      <li>
                        <strong>ORM &amp; Wire Serialization:</strong> Lazy-loaded <code>DetachedInstanceError</code> and <code>UUID</code>/<code>Decimal</code> JavaScript Object Notation (JSON) encoding surface only across real driver round-trips.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--warn-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>
                      2. The H2 / SQLite Substitution Trap
                    </div>
                    <p style={{ margin: '0 0 0.45rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Teams often swap PostgreSQL or MySQL for an embedded SQLite or H2 database in Continuous Integration (CI) for speed. This creates a <strong>two-way fidelity tax</strong>:
                    </p>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>False Greens:</strong> SQLite ignores <code>VARCHAR(16)</code> length overflows and treats column types with dynamic affinity.
                      </li>
                      <li>
                        <strong>False Reds:</strong> Engineers abandon native database strengths (window functions, <code>EXCLUDING</code> constraints, advisory locks) just to keep tests compatible with the inferior substitute.
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                A unit test for your domain logic (Functional Core) should remain fast and dependency-free. However, the
                moment your Imperative Shell executes database queries, migrations, or message serialization, mocking the
                repository tests only your <em>mental model</em> of the database.
              </p>
              <Callout kind="pitfall" title="Rule of Thumb: Never Mock What You Do Not Own at the Persistence Boundary">
                Mocking an Object-Relational Mapping (ORM) session or swapping PostgreSQL for SQLite creates an{' '}
                <strong>integration blind spot</strong>: schema migrations, constraint error codes, and driver encoding
                bugs slip past unit suites directly into production.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'The Practical Test Pyramid',
              authors: 'Fowler, M.',
              venue: 'martinfowler.com',
              year: 2018,
            },
            {
              label: 'Software Engineering at Google — Ch. 11–12',
              authors: 'Winters, T., Manshreck, T., & Wright, H.',
              venue: "O'Reilly Media",
              year: 2020,
            },
          ],
        },
        {
          id: 'integration-fidelity-cost-model',
          title: 'Formal Model: Integration Fidelity, Contention & Startup Amortization',
          subtitle:
            'Quantifying semantic drift, parallel Continuous Integration (CI) state collisions, and container startup amortization',
          tag: 'Formal Theory · Cost Bounds',
          fragments: 0,
          takeaway:
            'Shared integration databases suffer O(P^2) cross-worker interference under P parallel CI jobs, whereas reusing one ephemeral container with sub-4 ms resets reduces runtime to T_boot + N * T_reset.',
          visual: (
            <Derivation
              title="Integration Suite Fidelity, Contention & Amortized Cost Model"
              revealAllByDefault={false}
              steps={[
                {
                  label: 'Behavioral Fidelity Gap',
                  tex: '\\Delta_{\\text{sem}}(D, D^*) = \\Pr_{q \\sim \\mathcal{W}}\\big[\\text{obs}(D, q) \\neq \\text{obs}(D^*, q)\\big]',
                  note: 'Probability that a production query or migration workload q observes a different result, error SQLSTATE, or lock behavior on test double D than on production engine D*. Real containerized engines drive this structural dialect gap toward zero.',
                },
                {
                  label: 'Shared-DB Contention Scaling',
                  tex: 'P(\\text{collision}) \\approx 1 - \\exp\\!\\left(-\\frac{P(P - 1)}{2K}\\right) = \\Theta\\!\\left(\\frac{P^2}{K}\\right)',
                  note: 'With P parallel CI pipelines mutating K shared staging tenant keys, birthday-paradox collisions grow quadratically in P. Ephemeral per-worker containers yield K_shared = 0 cross-job interference.',
                },
                {
                  label: 'Naive vs. Amortized Container Runtime',
                  tex: 'T_{\\text{naive}}(N) = N\\cdot(T_{\\text{boot}} + T_{\\text{mig}} + T_{\\text{test}}) \\quad\\text{vs.}\\quad T_{\\text{amort}}(N) = T_{\\text{boot}} + T_{\\text{mig}} + N\\cdot(T_{\\text{reset}} + T_{\\text{test}})',
                  note: 'Booting a fresh PostgreSQL container per test (T_boot ~ 2.5s, T_mig ~ 0.6s) makes N=100 tests take 310s. Booting once per session and resetting via savepoint/rollback (T_reset ~ 2ms) drops 100 tests to ~3.5s.',
                },
                {
                  label: 'CI Worker Container Memory Sizing',
                  tex: 'C_{\\max} \\le \\left\\lfloor \\frac{M_{\\text{runner}} - M_{\\text{OS+CI}}}{M_{\\text{pg+tmpfs}} + M_{\\text{app}}} \\right\\rfloor',
                  note: 'On an 8 GiB CI runner (1.5 GiB Operating System (OS) / runner reserve, ~380 MiB per tmpfs Postgres + test worker), concurrency caps safely at floor(6692 / 380) = 17 parallel containers before Out-Of-Memory (OOM) kill.',
                },
              ]}
            />
          ),
          notes: (
            <>
              <p>
                Walk through steps 1 to 4 to see why teams fail when adopting real databases naively: launching a new
                container for every individual test (<code>N * 3.1 s</code>) pushes developers back toward mocks.
                Amortizing container boot and Data Definition Language (DDL) migrations across the suite while keeping{' '}
                <code>T_reset</code> under a few milliseconds achieves both <strong>high fidelity</strong> and{' '}
                <strong>unit-like speed</strong>.
              </p>
              <Callout kind="invariant" title="Zero Cross-Worker Contention">
                Every parallel CI worker owns its private loopback port and ephemeral database instance—eliminating
                the entire class of &ldquo;Worker 2 deleted my row&rdquo; integration flakes.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Designing Data-Intensive Applications (Transactions & Isolation)',
              authors: 'Kleppmann, M.',
              venue: "O'Reilly Media",
              year: 2017,
            },
            {
              label: 'Testcontainers Best Practices: Container Lifecycle & Reuse',
              authors: 'AtomicJar / Docker Inc.',
              venue: 'testcontainers.com',
            },
          ],
        },
        {
          id: 'testcontainers-internals-tmpfs',
          title: 'Inside Testcontainers: OCI Lifecycle, tmpfs & Per-Test Isolation',
          subtitle:
            'How Open Container Initiative (OCI) sockets, Ryuk sidecars, Random-Access Memory (RAM) filesystems, and rollback isolation achieve sub-4 ms resets',
          tag: 'Mechanisms · Internals',
          fragments: 2,
          takeaway:
            'Mount PGDATA on tmpfs with non-durable settings for RAM-speed writes, bind random host ports via Docker API, rely on Ryuk for crash-safe reaping, and choose Rollback vs. TRUNCATE vs. Template DB based on transaction semantics.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <TestcontainersArchSvg />
              <Fragment index={1} focusMode="highlight">
                <CodeWalkthrough
                  title="Session-Scoped tmpfs PostgreSQL + Savepoint Isolation (pytest)"
                  filename="conftest.py"
                  language="python"
                  code={`import pytest
from sqlalchemy import create_engine, event
from testcontainers.postgres import PostgresContainer

@pytest.fixture(scope="session")
def pg_engine():
    pg = (
        PostgresContainer("postgres:16-alpine")
        .with_command("postgres -c fsync=off -c synchronous_commit=off -c full_page_writes=off")
        .with_kwargs(tmpfs={"/var/lib/postgresql/data": "rw,size=256m"})
    )
    with pg as container:
        engine = create_engine(container.get_connection_url())
        run_alembic_migrations(engine)
        yield engine

@pytest.fixture()
def db_session(pg_engine):
    conn = pg_engine.connect()
    outer_tx = conn.begin()
    session = Session(bind=conn)
    session.begin_nested()  # SAVEPOINT for code calling session.commit()
    @event.listens_for(session, "after_transaction_end")
    def restart_savepoint(sess, trans):
        if trans.nested and not trans._parent.nested:
            sess.begin_nested()
    yield session
    session.close()
    outer_tx.rollback()
    conn.close()`}
                  steps={[
                    {
                      title: 'Mount PGDATA on tmpfs + Non-Durable Flags',
                      lines: [8, 9, 10],
                      tag: 'RAM Speed',
                      explanation:
                        'Putting PostgreSQL data in a 256 MiB tmpfs RAM disk and disabling fsync/synchronous_commit skips physical disk Write-Ahead Log (WAL) flushes—making schema migrations and inserts 5x–10x faster.',
                    },
                    {
                      title: 'Dynamic Port Mapping & Single Migration',
                      lines: [12, 13, 14, 15],
                      tag: 'Amortization',
                      explanation:
                        'Testcontainers binds container port 5432 to an ephemeral host port (e.g., 54321), runs migrations once per session, and starts Ryuk so containers are reaped even if pytest crashes.',
                    },
                    {
                      title: 'Outer Transaction + SAVEPOINT Rollback',
                      lines: [18, 19, 20, 21, 22, 23, 24, 25, 27, 28],
                      tag: '1–4 ms Reset',
                      explanation:
                        'Wrapping each test in an outer transaction + nested SAVEPOINT lets application code call session.commit() normally while rolling back every row in ~2 ms after the test finishes.',
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="lab-grid-3">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Savepoint Rollback (~1–4 ms)</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Fastest reset. <strong>Caveat:</strong> shares one connection, so async background workers or
                      second connections cannot see uncommitted rows, and real post-commit hooks never fire.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">2. TRUNCATE CASCADE (~8–25 ms)</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Commits real transactions across multiple connections and outbox pollers, then clears non-static
                      tables with <code>RESTART IDENTITY CASCADE</code> between tests.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">3. Template Database Clone (~15–40 ms)</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <code>CREATE DATABASE t_42 TEMPLATE base_migrated</code> clones a migrated schema cleanly for tests
                      that modify Data Definition Language (DDL) or run concurrent <code>SERIALIZABLE</code> sessions.
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Notice the critical trade-off between the three isolation mechanisms. Savepoint rollback is the default
                workhorse for single-connection repository tests, whereas <code>TRUNCATE</code> or{' '}
                <code>CREATE DATABASE ... TEMPLATE</code> is mandatory whenever you test multi-connection concurrency,
                transactional outbox workers, or migration rollbacks.
              </p>
              <Callout kind="production" title="Local Dev Speedup: Container Reuse">
                Export <code>TESTCONTAINERS_REUSE_ENABLE=true</code> locally (with <code>.with_reuse()</code>) so the
                container stays warm between iterative test runs—dropping feedback latency to under 1 second—while
                keeping reuse <em>disabled</em> in CI for clean-room reproducibility.
              </Callout>
            </>
          ),
          references: [
            {
              label: 'Testcontainers-Python Documentation',
              authors: 'Testcontainers Maintainers',
              venue: 'testcontainers-python.readthedocs.io',
            },
            {
              label: 'PostgreSQL 16 Documentation — Non-Durable Settings & Template Databases',
              authors: 'PostgreSQL Global Development Group',
              venue: 'postgresql.org/docs/16',
            },
          ],
        },
        {
          id: 'check-ephemeral-integration',
          title: 'Diagnostic Check: Ephemeral Integration & Isolation Semantics',
          subtitle: 'Predict -> Observe -> Explain',
          tag: 'Retrieval Check · Section 3.1.1',
          fragments: 0,
          takeaway:
            'Transaction-rollback fixtures share one connection and never commit; multi-connection workers and concurrency tests require real commits paired with TRUNCATE or Template DB isolation.',
          visual: (
            <CheckQuestion
              scenario="An integration test uses a `Testcontainers` PostgreSQL container (`tmpfs`) with a `SAVEPOINT` transaction-rollback fixture. The HTTP handler under test writes an order row on `session`, calls `session.commit()`, and signals a background worker thread that opens a second independent DB connection to read the order and verify `SERIALIZABLE` lock behavior. In production it works, yet in the test the background thread always sees `OrderNotFound`."
              prompt="Why does the second connection fail to see the committed order, and what isolation mechanism fixes it?"
              options={[
                {
                  id: 'a',
                  label: 'Because `tmpfs` disables PostgreSQL MVCC visibility across threads; switching to disk storage fixes it',
                  detail: 'tmpfs only changes storage medium (RAM vs disk); MVCC visibility rules remain identical.',
                },
                {
                  id: 'b',
                  label: 'Because the outer fixture transaction never actually committed (`SAVEPOINT` only), so MVCC hides uncommitted rows from the second connection; switch that test to `TRUNCATE CASCADE` or a `TEMPLATE` database with real commits',
                  detail: 'Under Read Committed / MVCC, another connection cannot read rows until the outer transaction commits.',
                },
                {
                  id: 'c',
                  label: 'Because `Ryuk` reaped the container before the background worker thread opened its connection',
                  detail: 'Ryuk only reaps containers after the test runner process exits or loses its heartbeat.',
                },
                {
                  id: 'd',
                  label: 'Because `SQLite` in-memory mode should be used instead of `Testcontainers` for multi-threaded workers',
                  detail: 'SQLite has coarse file/table locking and lacks PostgreSQL SERIALIZABLE SSI semantics.',
                },
              ]}
              correctId="b"
              explanation="With a nested SAVEPOINT fixture, calling session.commit() only releases the inner savepoint while the outer transaction remains open until teardown rollback. Under PostgreSQL Multi-Version Concurrency Control (MVCC), a second independent connection cannot see uncommitted rows. Tests exercising multi-connection visibility, outbox workers, or post-commit hooks must perform real commits and reset via TRUNCATE ... RESTART IDENTITY CASCADE or a cloned TEMPLATE database."
            />
          ),
          notes: (
            <p>
              Always match the database reset mechanism to the concurrency boundary under test: single-connection CRUD
              uses savepoints; multi-connection workers and isolation-level tests use real commits +{' '}
              <code>TRUNCATE</code> or template clones.
            </p>
          ),
        },
      ],
    },
    {
      id: 'consumer-driven-contracts-pact',
      number: '3.1.2',
      title: 'Consumer-Driven Contract Testing (Pact), Schema Gates & Staff Practice',
      depth: 'mechanism',
      summary:
        'Eliminate the O(M^2) shared-staging bottleneck with Consumer-Driven Contract Testing (CDCT), Pact Broker verification matrices (can-i-deploy), Bi-Directional Contract Testing (BDCT) with OpenAPI/Protobuf buf gates, and Staff CI container pool sizing.',
      prerequisites: ['Section 3.1.1 (Ephemeral Testcontainers)'],
      terms: [
        'Consumer-Driven Contract Testing (CDCT)',
        'Pact Broker',
        'can-i-deploy Matrix',
        'Bi-Directional Contract Testing (BDCT)',
        'Copy-on-Write (CoW) DB Branching',
      ],
      slides: [
        {
          id: 'shared-staging-bottleneck',
          title: 'The Shared-Staging Bottleneck vs. Asynchronous Contracts',
          subtitle:
            'Why booting M microservices together in Continuous Integration (CI) stalls every team—and how Consumer-Driven Contract Testing (CDCT) decouples them',
          tag: 'Basics · Architecture',
          fragments: 2,
          takeaway:
            'Shared staging creates O(M^2) cross-team coupling and flaky deployment locks; Consumer-Driven Contract Testing verifies each service asynchronously against serialized Consumer expectations.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <StagingVsPactSvg />
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--danger-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--danger)' }}>
                      1. Four Failure Modes of Shared Staging E2E
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Blast-Radius Lockout:</strong> One broken microservice blocks Pull Requests (PRs) across{' '}
                        <em>M</em> unrelated teams.
                      </li>
                      <li>
                        <strong>Data &amp; Version Skew:</strong> Concurrent deploys overwrite shared test fixtures mid-run.
                      </li>
                      <li>
                        <strong>45-Minute Feedback Loops:</strong> Booting 15 containers + seed data delays every commit.
                      </li>
                      <li>
                        <strong>False-Security Blame:</strong> Flaky staging trains engineers to ignore red builds.
                      </li>
                    </ul>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--ok-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>
                      2. Postel&apos;s Law &amp; The Tolerant Reader
                    </div>
                    <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                      Under <strong>CDCT</strong>, a Consumer only records the exact fields and types it consumes
                      (e.g., <code>totalCents: int</code>). If the Provider adds a new field <code>taxCents</code>,
                      Consumer contracts still pass! Conversely, if the Provider renames or removes{' '}
                      <code>totalCents</code>, Provider CI fails immediately—without needing a running Consumer.
                    </p>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Compare Panels A and B in <code>StagingVsPactSvg</code>. In Panel A, four services share one live staging
                cluster: a single broken deployment of <code>auth-svc</code> halts unrelated pull requests in{' '}
                <code>orders-web</code>, <code>orders-api</code>, and <code>billing-svc</code> (with{' '}
                <MathFormula tex="O(M^2)" /> cross-service breakage).
              </p>
              <p>
                In Panel B, <strong>Consumer-Driven Contract Testing (CDCT)</strong> breaks that runtime lockstep:
                Consumer Continuous Integration (CI) runs against a local mock server and publishes a{' '}
                <code>pact.json</code> contract to the <strong>Pact Broker</strong>, while Provider CI later replays that
                recorded contract in isolation against its own local ephemeral database. Keep a tiny smoke suite in
                staging if you want deployment-wiring checks, but push API schema validation down into asynchronous
                Provider CI.
              </p>
            </>
          ),
          references: [
            {
              label: 'Consumer-Driven Contracts: A Service Evolution Pattern',
              authors: 'Robinson, I.',
              venue: 'martinfowler.com',
              year: 2006,
            },
            {
              label: 'Tolerant Reader Pattern',
              authors: 'Fowler, M.',
              venue: 'martinfowler.com',
              year: 2011,
            },
          ],
        },
        {
          id: 'cdct-formalism-worked-example',
          title: 'Formal CDCT Semantics & Hand-Traceable Pact Example',
          subtitle:
            'Formalizing expectations over Hypertext Transfer Protocol (HTTP) + JavaScript Object Notation (JSON) and tracing asynchronous Provider replay',
          tag: 'Formal Theory · Mechanism',
          fragments: 2,
          takeaway:
            'A Pact interaction binds (Provider State, HTTP Request, Structural Matcher); Provider verification replays each interaction in isolation using local state callbacks and type/regex matchers.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  <strong>Formal Verification Invariant:</strong> Consumer <em>C</em> publishes expectation set{' '}
                  <code>E = {'{(s_i, r_i, m_i)}'}</code> where <code>s_i</code> is a named Provider State,{' '}
                  <code>r_i</code> is the HTTP/message request, and <code>m_i</code> is a structural response matcher.
                  Provider <em>P</em> passes verification iff for every interaction{' '}
                  <code>(s_i, r_i, m_i) in E</code>, executing <code>setup(s_i)</code> then invoking{' '}
                  <code>P(r_i)</code> produces a response satisfying <code>m_i</code>—while ignoring unasserted extra
                  fields.
                </div>
              </div>
              <Fragment index={1} focusMode="highlight">
                <SequenceDiagram
                  title="Asynchronous Pact Recording & Provider Verification Replay"
                  actors={[
                    { id: 'c', label: 'orders-web', sublabel: 'Consumer CI' },
                    { id: 'mock', label: 'Pact Mock', sublabel: 'Local HTTP' },
                    { id: 'broker', label: 'Pact Broker', sublabel: 'Contract Store' },
                    { id: 'p', label: 'orders-api', sublabel: 'Provider CI' },
                  ]}
                  steps={[
                    {
                      from: 'c',
                      to: 'mock',
                      label: 'GET /v1/orders/ord-9',
                      detail: 'Consumer test registers providerState="order ord-9 is PAID" and executes real HTTP client code against local Pact Mock Server.',
                      cost: '~12 ms',
                    },
                    {
                      from: 'mock',
                      to: 'c',
                      label: '200 OK { totalCents: 4500 }',
                      detail: 'Mock Server returns stubbed response and verifies Consumer parsed it without crashing.',
                      kind: 'return',
                    },
                    {
                      from: 'c',
                      to: 'broker',
                      label: 'Publish pact @f01d',
                      detail: 'Consumer CI uploads orders_web-orders_api.json tagged with Git Secure Hash Algorithm (SHA) f01d.',
                      cost: '~80 ms',
                    },
                    {
                      from: 'broker',
                      to: 'p',
                      label: 'Fetch pacts for orders-api',
                      detail: 'Later (independently!), Provider CI downloads Consumer pacts and invokes setup("order ord-9 is PAID") against Testcontainers DB.',
                    },
                    {
                      from: 'p',
                      to: 'broker',
                      label: 'FAIL: missing totalCents',
                      detail: 'Provider renamed field to total_cents -> matcher fails -> verification marked RED in Broker Matrix!',
                      kind: 'fault',
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="panel-box">
                  <div className="panel-box-title">Why Type/Regex Matchers Beat Brittle Literals</div>
                  <pre
                    style={{
                      margin: 0,
                      padding: '0.5rem',
                      background: 'var(--bg-code)',
                      borderRadius: 6,
                      fontSize: '0.74rem',
                      overflowX: 'auto',
                    }}
                  >
                    <code>{`// Pact interaction snippet: match shape, NOT volatile timestamps or IDs
"providerStates": [{ "name": "order ord-9 is PAID" }],
"response": {
  "status": 200,
  "body": { "orderId": "ord-9", "totalCents": 4500, "status": "PAID" },
  "matchingRules": { "body": { "$.totalCents": { "match": "integer" },
                               "$.status": { "match": "regex", "regex": "^(PAID|PENDING)$" } } }
}`}</code>
                  </pre>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the 5-step <code>SequenceDiagram</code> above: first, <code>orders-web</code> declares a
                precondition state (<code>&quot;order ord-9 is PAID&quot;</code>) and hits the local Pact Mock Server,
                which records the request and response matchers into a contract file tagged with Git hash{' '}
                <code>@f01d</code>. Later and completely independently, <code>orders-api</code> downloads that contract,
                runs its own <code>setup()</code> callback against an ephemeral Testcontainers DB, and replays the exact{' '}
                <code>GET /v1/orders/ord-9</code> request—failing immediately if <code>totalCents</code> was renamed.
              </p>
              <p>
                Notice a subtle Pact best practice: <strong>never assert exact dynamic values</strong> (like UUIDs or
                timestamps) in Consumer contracts unless business logic depends on a specific enum or constant. Use
                structural type matchers (<code>integer</code>, <code>string</code>, <code>regex</code>) so Provider
                verification tests realistic generated data without false failures.
              </p>
            </>
          ),
          references: [
            {
              label: 'Pact Specification v4 & Matching Rules',
              authors: 'Pact Foundation',
              venue: 'docs.pact.io',
            },
          ],
        },
        {
          id: 'pact-broker-can-i-deploy-protobuf',
          title: 'Pact Broker Matrix, Bi-Directional Contracts & Protobuf Gates',
          subtitle:
            'How can-i-deploy, OpenAPI Bi-Directional Contract Testing (BDCT), and gRPC Remote Procedure Call (gRPC) buf gates block breaking releases',
          tag: 'Internals · Trade-Offs',
          fragments: 2,
          takeaway:
            'can-i-deploy checks pairwise compatibility between every deployed Consumer SHA and the candidate Provider SHA; pair BDCT for OpenAPI ecosystems and buf breaking for Protobuf/gRPC wire compatibility.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <PactMatrixSvg />
              <Fragment index={1} focusMode="highlight">
                <CodeWalkthrough
                  title="CI Contract Release Gates: Pact can-i-deploy + Buf Protobuf"
                  filename="ci-contract-gate.sh"
                  language="bash"
                  code={`# 1. Consumer CI publishes pact & checks if safe to deploy to prod
pact-broker publish ./pacts --consumer-app-version "$GIT_SHA" --branch "$GIT_BRANCH"
pact-broker can-i-deploy --pacticipant orders-web --version "$GIT_SHA" --to-environment production

# 2. Provider CI verifies pacts, publishes verification result, & gates deploy
pact-broker can-i-deploy --pacticipant orders-api --version "$GIT_SHA" --to-environment production
pact-broker record-deployment --pacticipant orders-api --version "$GIT_SHA" --environment production

# 3. Protobuf / gRPC wire-compatibility gate (catches field-number reuse & type drift)
buf breaking --against 'https://github.com/acme/contracts.git#branch=main'`}
                  steps={[
                    {
                      title: 'Publish & Query Matrix on Consumer',
                      lines: [1, 2, 3],
                      tag: 'Consumer Gate',
                      explanation:
                        'Consumer CI uploads its pact keyed by Git SHA and asks the Broker whether the currently deployed production Provider satisfies it.',
                    },
                    {
                      title: 'Provider Matrix Gate & Record Deployment',
                      lines: [5, 6, 7],
                      tag: 'Provider Gate',
                      explanation:
                        'can-i-deploy blocks orders-api @b29c from deploying to production if orders-web @f01d is still live in production and fails @b29c verification.',
                    },
                    {
                      title: 'Protobuf / gRPC Wire Breaking Gate',
                      lines: [9, 10],
                      tag: 'Wire Safety',
                      explanation:
                        'For binary gRPC services, buf breaking enforces wire-level invariants: never change field tag numbers, never convert int32 to string, and mark deleted tags reserved.',
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={2} focusMode="highlight">
                <div className="lab-grid-3">
                  <div className="panel-box">
                    <div className="panel-box-title">1. CDCT (Pact Classic)</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Highest behavioral precision via Provider State replay. Best for internal polyglot HTTP/Kafka
                      microservices; requires writing Provider State callbacks.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">2. Schema-First (OpenAPI / Protobuf)</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Fast <code>buf breaking</code> / schema diffing for public APIs. <strong>Gap:</strong> does not
                      know which fields consumers actually read, over-blocking safe cleanup of unused fields.
                    </p>
                  </div>
                  <div className="panel-box">
                    <div className="panel-box-title">3. Bi-Directional (BDCT)</div>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      Broker cross-checks Consumer-recorded Pact mocks directly against Provider&apos;s{' '}
                      <code>OpenAPI</code> spec (tested by Dredd/Schemathesis)—zero Provider state hooks needed!
                    </p>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <>
              <p>
                Read the <code>PactMatrixSvg</code> table row by row to see how <code>can-i-deploy</code> prevents
                split-version outages:
              </p>
              <ul>
                <li>
                  <strong>Row 1 (<code>web @f01d</code> currently live in prod):</strong> Passes against{' '}
                  <code>api @a11f</code> (also in prod), but <strong>FAILS</strong> against candidate{' '}
                  <code>api @b29c</code> because <code>totalCents</code> was removed—so <code>can-i-deploy</code>{' '}
                  blocks <code>api @b29c</code> from deploying alone.
                </li>
                <li>
                  <strong>Row 2 (<code>web @c88e</code> on a feature branch):</strong> Expects the new{' '}
                  <code>total_cents</code> field, so it passes only with <code>api @b29c</code>. Deploying both together
                  (or keeping both fields temporarily via expand-and-contract) turns the release matrix green!
                </li>
              </ul>
            </>
          ),
          references: [
            {
              label: 'Pact Broker — can-i-deploy & Bi-Directional Contract Testing',
              authors: 'Pact Foundation / PactFlow',
              venue: 'docs.pact.io',
            },
            {
              label: 'Buf Documentation — Breaking Change Detection',
              authors: 'Buf Technologies',
              venue: 'buf.build/docs/breaking',
            },
          ],
        },
        {
          id: 'sota-2026-and-staff-integration',
          title: '2024–2026 State of the Art & Staff/Principal Integration Ops',
          subtitle:
            'Ephemeral Copy-on-Write (CoW) database branching, Testcontainers Cloud, Command-Line Interface (CLI) diagnostics & CI container sizing',
          tag: 'SOTA · Staff Production',
          fragments: 2,
          takeaway:
            'Modern teams pair Copy-on-Write DB branching (<200 ms clones of seeded schemas) and remote Testcontainers Cloud with strict CI container RAM budgets and can-i-deploy release gates.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div className="panel-box" style={{ background: 'var(--bg-subtle)' }}>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  <strong>Integration Ops Synthesis:</strong> Staff engineers size ephemeral container pools to prevent
                  Out-Of-Memory (OOM) CI flakes while adopting 2024–2026 Copy-on-Write (CoW) database storage branching
                  and remote container daemons for instant multi-gigabyte fixture parity.
                </div>
              </div>
              <div className="lab-grid-2">
                <Fragment index={1} focusMode="highlight">
                  <div className="panel-box">
                    <div className="panel-box-title">1. Staff CLI Diagnostics &amp; Sizing Math</div>
                    <pre
                      style={{
                        margin: '0 0 0.5rem',
                        padding: '0.55rem',
                        background: 'var(--bg-code)',
                        borderRadius: 6,
                        fontSize: '0.73rem',
                        overflowX: 'auto',
                      }}
                    >
                      <code>{`# Inspect live container memory & tmpfs headroom in CI:
docker stats --no-stream --format "{{.Name}}: {{.MemUsage}}"

# Enable fast local container reuse (keep OFF in CI!):
TESTCONTAINERS_REUSE_ENABLE=true pytest tests/integration/

# Debug why Pact Broker blocked a release candidate:
pact-broker can-i-deploy --pacticipant orders-api \\
  --version "$GIT_SHA" --to-environment production --output json

# Verify OpenAPI schema backwards compatibility:
oasdiff breaking openapi-main.yaml openapi-pr.yaml`}</code>
                    </pre>
                    <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
                      <strong>Common Failure Mode:</strong> Unbounded parallel pytest-xdist workers (<code>-n auto</code>)
                      on a 4-vCPU / 8 GiB runner spawn 8–16 Postgres containers simultaneously, triggering Linux{' '}
                      <code>OOM-killer</code> (exit code <code>137</code>). Cap worker count via container RAM budget!
                    </p>
                  </div>
                </Fragment>
                <Fragment index={2} focusMode="highlight">
                  <div className="panel-box" style={{ borderColor: 'var(--purple-border)' }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>
                      2. 2024–2026 SOTA: CoW DB Branching &amp; Remote Daemons
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <li>
                        <strong>Copy-on-Write (CoW) Ephemeral DB Branching:</strong> Systems like <strong>Neon</strong>{' '}
                        (page-server CoW), <strong>Dolt</strong> (Git-for-SQL), and ZFS/OverlayFS snapshots fork
                        multi-gigabyte anonymized production-like schemas per PR in <code>&lt;200 ms</code> with zero
                        duplicate storage until pages mutate.
                      </li>
                      <li>
                        <strong>Testcontainers Cloud / Remote OCI Daemons:</strong> Offloads heavy container memory
                        and image pulls off thin CI runners into warm pooled cloud workers over encrypted tunnels.
                      </li>
                      <li>
                        <strong>Buf Schema Registry (BSR) + BDCT:</strong> Combines centralized Protobuf/OpenAPI
                        lineage with automated breaking-change PR checks before a binary ever builds.
                      </li>
                    </ul>
                  </div>
                </Fragment>
              </div>
            </div>
          ),
          notes: (
            <>
              <p>
                Walk through the CLI commands on the left and the 2024–2026 architectures on the right: in large
                organizations, the #1 operational failure when rolling out <code>Testcontainers</code> is{' '}
                <strong>CI runner memory exhaustion</strong> (Linux Out-Of-Memory killer exit code <code>137</code>) when
                unbounded parallel workers each boot a database container. Use <code>docker stats</code> to measure
                per-container working set, cap parallel workers explicitly, or offload container creation to remote
                daemons and <strong>Copy-on-Write (CoW) database branching</strong> (<code>Neon</code>/<code>Dolt</code>)
                for sub-second multi-gigabyte test clones.
              </p>
            </>
          ),
          references: [
            {
              label: 'Testcontainers Cloud & Container Reuse Architecture',
              authors: 'Docker Inc.',
              venue: 'testcontainers.com/cloud',
              year: 2024,
            },
            {
              label: 'Neon Serverless Postgres — Storage & Branching Architecture',
              authors: 'Neon Engineering',
              venue: 'neon.tech/docs/architecture',
            },
          ],
        },
        {
          id: 'check-contract-testing',
          title: 'Diagnostic Check: Contract Gates & Release Matrix',
          subtitle: 'Predict -> Observe -> Explain',
          tag: 'Retrieval Check · Section 3.1.2',
          fragments: 0,
          takeaway:
            'Pact Broker can-i-deploy cross-checks the candidate Provider SHA against every Consumer SHA currently deployed to the target environment, catching breaking renames asynchronously.',
          visual: (
            <CheckQuestion
              scenario="Team A owns `orders-web` (currently running `@f01d` in production, expecting JSON key `totalCents`). Team B owns `orders-api` and opens a PR `@b29c` renaming `totalCents` to `total_cents` while updating `orders-api`'s own local unit mocks. Both teams run separate CI pipelines without booting a shared staging cluster."
              prompt="Which automated gate blocks `@b29c` from reaching production in under 5 seconds while still letting Team B deploy safely once `orders-web` upgrades?"
              options={[
                {
                  id: 'a',
                  label: 'Increase `pytest` unit mock assertions inside `orders-api` and add a 3-attempt CI retry',
                  detail: 'Local mocks inside `orders-api` were updated alongside the rename, so they pass falsely.',
                },
                {
                  id: 'b',
                  label: 'Replace `orders-api` PostgreSQL tests with SQLite in-memory fixtures',
                  detail: 'Database engine choice does not verify HTTP JSON contract compatibility with `orders-web`.',
                },
                {
                  id: 'c',
                  label: 'Require every PR in both repos to boot a 15-service shared staging cluster and run manual smoke tests',
                  detail: 'Recreates the slow O(M^2) shared-staging bottleneck and cross-team deployment lockouts.',
                },
                {
                  id: 'd',
                  label: 'Pact Broker asynchronous verification (`orders-api` replays `orders-web @f01d` pact) + `pact-broker can-i-deploy --to-environment production`',
                  detail: 'Catches missing `totalCents` in Provider CI and blocks deploy until `@f01d` is superseded or a backwards-compatible transition field is kept.',
                },
              ]}
              correctId="d"
              explanation="Consumer-Driven Contract Testing (Pact) decouples the two CI pipelines: `orders-api @b29c` replays the stored pact from `orders-web @f01d` in isolation, immediately fails on the missing `totalCents` field, and `can-i-deploy` blocks releasing `@b29c` to production until either `totalCents` is preserved (expand-and-contract) or `orders-web` deploys a compatible version."
            />
          ),
          notes: (
            <p>
              In practice, Staff engineers pair expand-and-contract schema evolution (temporarily emitting both{' '}
              <code>totalCents</code> and <code>total_cents</code>) with <code>can-i-deploy</code> so neither service
              requires coordinated lockstep deployments.
            </p>
          ),
        },
      ],
    },
  ],
};
