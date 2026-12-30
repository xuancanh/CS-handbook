import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  StateTrace,
} from '@/primitives';
import { ApiDeserAndRaceLab } from './labs/ApiDeserAndRaceLab';

const SEMGREP_TAINT_CI_CODE = `# .semgrep/api-taint-gates.yaml — Custom Interprocedural Taint Rule (CI Gate)
rules:
  - id: python-api-untrusted-deser-or-ssti
    mode: taint
    severity: ERROR
    languages: [python]
    message: "Untrusted HTTP input reaches unsafe deserialization or template sink."
    pattern-sources:
      - pattern: request.args.get(...)
      - pattern: request.get_json(...)
      - pattern: request.data
    pattern-sanitizers:
      - pattern: safetensors.torch.load_file(...)
      - pattern: StrictSchema.model_validate_json($X)
    pattern-sinks:
      - pattern: pickle.loads($SINK)
      - pattern: yaml.load($SINK, ...)
      - pattern: flask.render_template_string($SINK, ...)
# CI Enforcement: semgrep --config .semgrep/ --error --sarif -o semgrep.sarif`;

function Http2SinglePacketRaceSvg() {
  return (
    <svg
      viewBox="0 0 840 336"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
      role="img"
      aria-label="HTTP/2 Single-Packet TOCTOU Race Attack eliminating network jitter by buffering 20 incomplete streams and flushing all END_STREAM frames in one TCP packet versus database atomic conditional UPDATE"
    >
      <defs>
        <marker id="race-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
        </marker>
        <marker id="race-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
        </marker>
      </defs>

      <rect x="10" y="8" width="820" height="162" rx="10" fill="var(--bg-elevated)" stroke="var(--danger-border)" strokeWidth="1.5" />
      <text x="26" y="30" fontSize="11.4" fontWeight="700" fill="var(--danger)">
        A. HTTP/2 Single-Packet TOCTOU Attack (James Kettle, 2023) — Sub-Millisecond Arrival Alignment
      </text>

      <rect x="24" y="46" width="234" height="110" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="141" y="67" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--accent)">
        1. Pre-Stage 20 H2 Streams
      </text>
      <text x="141" y="86" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text)">
        HEADERS + body (no END_STREAM)
      </text>
      <text x="141" y="104" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--accent)">
        Flush 20x 1B DATA(END_STREAM)
      </text>
      <text x="141" y="122" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text)">
        inside ONE 1,460B TCP packet!
      </text>
      <text x="141" y="142" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Jitter drops from 40 ms -&gt; &lt;0.4 ms
      </text>

      <line x1="258" y1="101" x2="294" y2="101" stroke="var(--danger)" strokeWidth="2.2" markerEnd="url(#race-arr-danger)" />

      <rect x="298" y="46" width="244" height="110" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
      <text x="420" y="67" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--warn)">
        2. Multi-Pod Handler TOCTOU
      </text>
      <text x="420" y="86" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text)">
        App mutex = per-pod only (broken!)
      </text>
      <text x="420" y="104" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--danger)">
        8x SELECT used FROM coupons
      </text>
      <text x="420" y="122" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--danger)">
        All 8 read used=false concurrently
      </text>
      <text x="420" y="142" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        READ COMMITTED sees pre-commit row
      </text>

      <line x1="542" y1="101" x2="578" y2="101" stroke="var(--danger)" strokeWidth="2.2" markerEnd="url(#race-arr-danger)" />

      <rect x="582" y="46" width="234" height="110" rx="8" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.4" />
      <text x="699" y="67" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--danger)">
        3. Double-Spend / Overrun
      </text>
      <text x="699" y="88" textAnchor="middle" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--danger)">
        8x UPDATE wallet += $50
      </text>
      <text x="699" y="108" textAnchor="middle" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text)">
        $400 credited from 1x $50 code
      </text>
      <text x="699" y="132" textAnchor="middle" fontSize="8.6" fill="var(--text-secondary)">
        Limit/coupon check raced before commit
      </text>

      <rect x="10" y="186" width="820" height="142" rx="10" fill="var(--bg-elevated)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="26" y="208" fontSize="11.4" fontWeight="700" fill="var(--ok)">
        B. Atomic Database Invariants: Zero TOCTOU Window Regardless of Request Arrival Timing
      </text>

      <rect x="24" y="224" width="254" height="90" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="151" y="245" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        1. Conditional Atomic UPDATE
      </text>
      <text x="151" y="264" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--text)">
        UPDATE coupons SET used=true
      </text>
      <text x="151" y="280" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--ok)">
        WHERE code=$1 AND used=false
      </text>
      <text x="151" y="298" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Row lock grants exactly 1 winner!
      </text>

      <rect x="296" y="224" width="252" height="90" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.4" />
      <text x="422" y="245" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
        2. UNIQUE Idempotency Keys
      </text>
      <text x="422" y="264" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--text)">
        INSERT INTO ledger(idem_key,...)
      </text>
      <text x="422" y="280" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--ok)">
        ON CONFLICT DO NOTHING
      </text>
      <text x="422" y="298" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        Unique B-tree index serializes retries
      </text>

      <rect x="566" y="224" width="250" height="90" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="691" y="245" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        3. Pessimistic / SERIALIZABLE
      </text>
      <text x="691" y="264" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--text)">
        SELECT ... FOR UPDATE / SSI
      </text>
      <text x="691" y="280" textAnchor="middle" fontSize="8.7" fontFamily="var(--font-mono)" fill="var(--accent)">
        CHECK (balance &gt;= 0) constraint
      </text>
      <text x="691" y="298" textAnchor="middle" fontSize="8.5" fill="var(--text-secondary)">
        DB rejects negative state at commit
      </text>
    </svg>
  );
}

export const racesStaticTaintAndProductionApiSecTopic: Topic = {
  id: 'races-static-taint-and-production-api-sec',
  number: '7.3',
  title: 'HTTP/2 Single-Packet Races, Interprocedural Taint CI & Production Audits',
  summary:
    'Defeat sub-millisecond HTTP/2 single-packet TOCTOU race conditions, fix webhook HMAC replay/idempotency postmortems, enforce Semgrep/CodeQL CI taint gates, and execute the interactive Chapter 7 lab.',
  status: 'ready',
  sections: [
    {
      id: 'h2-races-taint-ci-and-audits',
      number: '7.3.1',
      title: 'HTTP/2 Single-Packet TOCTOU, Static Taint Gates & Staff API Audits',
      depth: 'sota',
      summary:
        'Replace in-process locks with atomic database invariants, harden webhook signature verification, write interprocedural Semgrep/CodeQL rules, and run a Staff-grade API security checklist.',
      prerequisites: ['7.1.1', '7.2.1'],
      terms: [
        'HTTP/2 Single-Packet Attack',
        'Time-of-Check to Time-of-Use (TOCTOU)',
        'Webhook HMAC Replay & Constant-Time Compare',
        'Semgrep Taint Mode',
        'CodeQL Interprocedural DataFlow',
        'safetensors',
      ],
      slides: [
        {
          id: 'h2-single-packet-toctou-races',
          title: 'HTTP/2 Single-Packet TOCTOU Race Conditions',
          subtitle: 'Why multi-connection HTTP/1.1 jitter hid race bugs—and why HTTP/2 multiplexing exposes them',
          tag: '7.3 · Internals · Concurrency Races',
          fragments: 1,
          takeaway:
            'HTTP/2 multiplexing lets attackers land 20–30 requests inside one TCP segment (<0.4 ms jitter), breaking in-pod mutexes and non-atomic SELECT-then-UPDATE handlers.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <Http2SinglePacketRaceSvg />
              </Fragment>
              <Fragment index={1}>
                <Callout kind="pitfall" title="Why In-Memory Mutexes & Redis SETNX Alone Can Fail">
                  An in-memory <code>threading.Lock()</code> or <code>Mutex</code> only serializes goroutines inside <em>one</em> pod, failing across auto-scaled Kubernetes replicas. Even naive Redis locks suffer TTL expiry races under GC pauses. Put the invariant inside the transactional store that owns the state: <code>UPDATE coupons SET used=true WHERE code=$1 AND used=false</code> plus a SQL <code>CHECK (balance &gt;= 0)</code> constraint makes negative balances or double-redemptions mathematically impossible.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                <strong>James Kettle (Black Hat USA / DEF CON 31, 2023):</strong> Previously, remote attackers relied on 20 parallel TCP connections whose arrival times smeared over 10–80 ms of internet jitter. By sending 20 HTTP/2 requests without the <code>END_STREAM</code> flag, letting the server buffer them, and then flushing all 20 tiny final <code>DATA</code> frames inside a single TCP segment (or Nagle-batched packet), every stream enters the server&apos;s request workers within microseconds—turning &ldquo;unreachable&rdquo; 2 ms check-then-act windows into reliable exploits.
              </p>
            </div>
          ),
          references: [
            {
              label: 'Smashing the State Machine: The True Potential of Web Race Conditions',
              authors: 'J. Kettle',
              venue: 'Black Hat USA / DEF CON 31',
              year: 2023,
            },
          ],
        },
        {
          id: 'webhook-hmac-replay-postmortem',
          title: 'Postmortem Pattern: Webhook HMAC Replay, Timing Leaks & Idempotency',
          subtitle: 'Why verifying an HMAC tag alone still allows infinite replay and cross-body forging',
          tag: '7.3 · Production · Webhook Postmortem',
          fragments: 1,
          takeaway:
            'Secure webhook consumers verify HMAC-SHA256 over timestamp + raw_body using constant-time comparison, enforce a tight clock skew window (<= 5 min), and insert event_id into a UNIQUE idempotency table.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <StateTrace
                  title="Webhook Verification Failure Modes vs. Hardened Stripe-Style Pipeline"
                  columns={['Verification Step', 'Broken Webhook', 'Hardened Webhook']}
                  steps={[
                    {
                      label: '1. Body Canonicalization',
                      summary: 'Compute HMAC over the exact wire bytes before JSON re-serialization alters whitespace or key order.',
                      status: 'fault',
                      state: {
                        'Payload Input': 'JSON.stringify(req.body) -> key-order mismatch or bypass',
                        'Signature Compare': 'sig === expected (timing leak!)',
                        'Timestamp Window': 'Not checked -> valid forever',
                        'Idempotency DB': 'None -> duplicate deliveries double-credit',
                      },
                    },
                    {
                      label: '2. Constant-Time + Timestamp',
                      summary: 'Bind t=<unix_ts> into the signed message ("t.raw_body") and compare with hmac.compare_digest.',
                      status: 'normal',
                      state: {
                        'Payload Input': 'Raw UTF-8 bytes from stream buffer',
                        'Signature Compare': 'hmac.compare_digest(computed, header_v1)',
                        'Timestamp Window': 'Reject if |now - t| > 300s (prevents old replays)',
                        'Idempotency DB': 'Pending event_id deduplication',
                      },
                    },
                    {
                      label: '3. Atomic Idempotency Claim',
                      summary: 'Insert (event_id) into a PostgreSQL UNIQUE primary key inside the same DB transaction as fulfillment.',
                      status: 'ok',
                      state: {
                        'Payload Input': 'Verified raw bytes',
                        'Signature Compare': 'Constant-time HMAC-SHA256 OK',
                        'Timestamp Window': 'Fresh (t within 5 min window)',
                        'Idempotency DB': 'INSERT ... ON CONFLICT DO NOTHING -> 1x fulfillment!',
                      },
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={1}>
                <Callout kind="production" title="Postmortem Lesson: Replaying a Valid Signed Invoice Event">
                  In real webhook incidents, teams verified <code>HMAC(secret, body)</code> correctly—yet attackers captured one legitimate <code>invoice.paid</code> webhook and replayed it 50 times (or concurrently via HTTP/2) because the signature never covered a timestamp and <code>event_id</code> lacked a database <code>UNIQUE</code> constraint. Binding <code>t</code> inside the MAC and deduplicating <code>event_id</code> atomically inside the fulfillment transaction closes both replay and parallel double-delivery.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice also the <code>==</code> timing trap: byte-by-byte string equality short-circuits on the first differing byte. Always use <code>crypto.timingSafeEqual</code> (Node.js) or <code>hmac.compare_digest</code> (Python) over fixed-length digests. And never parse JSON and re-serialize before computing the HMAC—verify against the exact raw request body bytes.
              </p>
            </div>
          ),
        },
        {
          id: 'sota-semgrep-codeql-and-gateways',
          title: '2024–2026 SOTA: Interprocedural Semgrep / CodeQL Taint Gates & Schema Gateways',
          subtitle: 'Shifting from noisy regex linters to call-graph taint tracking, OpenAPI gateways, and safetensors',
          tag: '7.3 · SOTA · Static Taint & Gateways',
          fragments: 1,
          takeaway:
            'Interprocedural Semgrep (Pro) and CodeQL track taint across helper functions, DTOs, and sanitizers in CI, paired with OpenAPI 3.1 strict gateways and zero-code formats like safetensors.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <CodeWalkthrough
                  title="Enforcing Source-to-Sink Taint Rules in CI with Semgrep Taint Mode"
                  filename=".semgrep/api-taint-gates.yaml"
                  language="bash"
                  code={SEMGREP_TAINT_CI_CODE}
                  steps={[
                    {
                      title: 'Declare Untrusted Taint Sources',
                      lines: [7, 8, 9, 10],
                      tag: 'SOURCES (⊤)',
                      explanation:
                        'Marks HTTP query parameters, raw bodies, and JSON payloads as tainted (⊤) upon entering request handlers.',
                    },
                    {
                      title: 'Model Sink-Specific Safe Sanitizers',
                      lines: [11, 12, 13],
                      tag: 'BARRIERS (⊤ -> ⊥)',
                      explanation:
                        'Only verified safe loaders (safetensors.torch.load_file) or strict schema validators discharge taint along a dataflow edge.',
                    },
                    {
                      title: 'Block Dangerous Sinks in Pull Requests',
                      lines: [14, 15, 16, 17, 18],
                      tag: 'SINKS & SARIF',
                      explanation:
                        'If any interprocedural path flows from source to pickle.loads, yaml.load, or render_template_string without passing a sanitizer, Semgrep exits non-zero and uploads SARIF findings.',
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={1}>
                <Callout kind="research" title="Semgrep vs. CodeQL & Modern API Gateway Controls">
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                    <li>
                      <strong>CodeQL Global DataFlow (<code>DataFlow::ConfigSig</code>):</strong> Builds a relational AST/CFG/points-to database of the entire codebase, resolving cross-file class hierarchies, callbacks, and Spring/FastAPI annotations with high precision—ideal for deep nightly/PR security gates.
                    </li>
                    <li>
                      <strong>2024–2026 Schema Gateways &amp; Safe Formats:</strong> Envoy + OpenAPI 3.1 validation (rejecting undocumented routes/extra fields before hitting backend pods), GraphQL persisted operations, and replacing Python <code>pickle</code> ML weights with HuggingFace <code>safetensors</code>.
                    </li>
                  </ul>
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Traditional regex grep rules generate massive alert fatigue because they flag <code>pickle.loads(INTERNAL_CONSTANT)</code> identically to <code>pickle.loads(req.data)</code>. Taint analysis eliminates false positives on constants while catching multi-hop flows where <code>req.data</code> is passed through three helper wrappers before reaching a sink.
              </p>
            </div>
          ),
          references: [
            {
              label: 'CodeQL — Analyzing Data Flow in Python, Java, and JavaScript',
              venue: 'GitHub Security Lab',
              year: 2024,
            },
            {
              label: 'Semgrep Taint Tracking Engine Documentation',
              venue: 'Semgrep Inc.',
              year: 2024,
            },
          ],
        },
        {
          id: 'staff-api-security-audit-checklist',
          title: 'Staff API Security Audit Checklist & Production Controls',
          subtitle: 'Systematic verification across AuthZ, parsing, concurrency, webhooks, and CI gates',
          tag: '7.3 · Production · Staff Checklist',
          fragments: 1,
          takeaway:
            'A Staff-grade API audit verifies five invariants on every route: closed schema parsing, principal-bound AuthZ, zero unsafe deserializers, DB-enforced atomicity, and automated CI taint gates.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <Fragment index={0}>
                <StateTrace
                  title="Staff / Principal Engineer 5-Point API Security Audit Matrix"
                  columns={['Audit Domain', 'Failure Signal', 'Mandatory Production Control']}
                  steps={[
                    {
                      label: '1. AuthZ (BOLA / BFLA)',
                      summary: 'Every route binds object queries to verified principal/tenant claims and explicit function roles.',
                      status: 'ok',
                      state: {
                        'Red Flag': 'findById(req.params.id) or UI-only admin hiding',
                        'Required Control': 'WHERE tenant_id = $tid AND owner_id = $sub / Zanzibar / OPA',
                        'Verification': 'Cross-tenant integration tests per endpoint',
                      },
                    },
                    {
                      label: '2. Schemas & Parsers',
                      summary: 'OpenAPI / Zod / Pydantic strict schemas reject unknown fields, __proto__, and duplicate JSON keys.',
                      status: 'ok',
                      state: {
                        'Red Flag': 'ORM.update(req.body) or split WAF/origin JSON parsers',
                        'Required Control': 'additionalProperties: false + canonical proxy re-serialization',
                        'Verification': 'Fuzz tests with __proto__, constructor, duplicate keys',
                      },
                    },
                    {
                      label: '3. Deserialization & Files',
                      summary: 'Zero untrusted pickle/ObjectInputStream/unsafe YAML; archive paths confined with realpath.',
                      status: 'ok',
                      state: {
                        'Red Flag': 'pickle.loads, yaml.load, render_template_string(f"..."), Zip startswith',
                        'Required Control': 'JSON Schema / safetensors / JEP 415 filter / commonpath check',
                        'Verification': 'Semgrep/CodeQL taint CI gate blocks PRs introducing sinks',
                      },
                    },
                    {
                      label: '4. Concurrency & Webhooks',
                      summary: 'Money, quotas, coupons, and webhooks rely on atomic SQL invariants, not app-level mutexes.',
                      status: 'ok',
                      state: {
                        'Red Flag': 'SELECT then UPDATE in READ COMMITTED; HMAC without timestamp/event_id',
                        'Required Control': 'Conditional UPDATE / UNIQUE idempotency key / compare_digest + 5m TTL',
                        'Verification': 'HTTP/2 single-packet race tests (Burp Turbo Intruder / h2c)',
                      },
                    },
                    {
                      label: '5. GraphQL & Cost Limits',
                      summary: 'GraphQL enforces AST depth caps, resolver cost budgets, and persisted allowlisted queries.',
                      status: 'ok',
                      state: {
                        'Red Flag': 'Arbitrary public queries, unbounded aliases, IP-only rate limit',
                        'Required Control': 'Persisted queries + static complexity cap + per-op limiter',
                        'Verification': '500-alias batch & deep-cycle regression check in staging',
                      },
                    },
                  ]}
                />
              </Fragment>
              <Fragment index={1}>
                <Callout kind="production" title="Observability Signals for Live API Abuse">
                  Alert on spikes in <code>403/404</code> cross-tenant object-ID scans (BOLA enumeration), duplicate <code>Idempotency-Key</code> collisions or SQL serialization failures (<code>40001</code>) from race probes, and GraphQL query-complexity rejections—routing high-confidence abuse telemetry directly into Chapter 11 SIEM/SOAR pipelines.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                During design reviews, ask one piercing question for every new endpoint: &ldquo;If an authenticated attacker sends 20 identical requests in one TCP packet with arbitrary JSON keys and swapped object IDs, which exact line of database SQL or schema validation makes fraud impossible?&rdquo; If the answer is &ldquo;the frontend wouldn&apos;t send that&rdquo; or &ldquo;our WAF blocks it,&rdquo; you have found a P0 API vulnerability.
              </p>
            </div>
          ),
        },
        {
          id: 'lab-api-deser-and-race',
          title: 'Interactive Lab · Deserialization, Parser Differentials & H2 TOCTOU Races',
          subtitle: 'Predict the boundary verdict at Step 0, then trace gadget execution, JSON key drift, and single-packet SQL races',
          tag: '7.3 · Interactive POE Lab',
          takeaway:
            'Closing API vulnerabilities requires schema-locked parsing, principal-scoped object queries, and atomic database invariants tested under single-packet concurrency.',
          visual: <ApiDeserAndRaceLab />,
          notes: (
            <div>
              <p>
                Explore all five presets starting from Step 0: compare Python <code>pickle</code> / JS <code>__proto__</code> gadget execution against duplicate-key JSON WAF bypasses, BOLA + Mass Assignment, HTTP/2 Single-Packet coupon double-spends, and the hardened stack with atomic SQL + OpenAPI strict DTOs.
              </p>
            </div>
          ),
        },
        {
          id: 'check-sec-6-3',
          title: 'Retrieval Check · HTTP/2 Races, Webhooks & Taint CI',
          subtitle: 'Select the concurrency control that holds under an HTTP/2 Single-Packet Attack across Kubernetes pods',
          tag: 'Check · Section 7.3',
          takeaway:
            'Per-pod mutexes and non-atomic SELECT-then-UPDATE handlers collapse under HTTP/2 single-packet bursts; atomic conditional database updates or unique idempotency constraints hold.',
          visual: (
            <CheckQuestion
              scenario="A multi-pod Python FastAPI service redeems single-use $50 promo codes using an asyncio.Lock inside each worker followed by SELECT used FROM promos WHERE code=$1; if not used: UPDATE promos SET used=true and credit wallet."
              prompt="An attacker sends 20 HTTP/2 POST /redeem requests inside one TCP packet. Why does the double-spend still succeed, and what fixes it?"
              options={[
                {
                  id: 'a',
                  label: 'HTTP/2 encrypts headers differently, so JWT validation skips every second stream.',
                },
                {
                  id: 'b',
                  label: 'asyncio.Lock blocks all database connections forever, triggering a 504 timeout credit.',
                },
                {
                  id: 'c',
                  label: 'Adding a regex WAF rule for duplicate JSON keys prevents concurrent TCP frames.',
                },
                {
                  id: 'd',
                  label: 'An in-pod lock cannot coordinate replicas; use an atomic conditional UPDATE WHERE used=false.',
                },
              ]}
              correctId="d"
              explanation="An in-process asyncio.Lock only serializes coroutines in one worker process, not across multiple uvicorn workers or Kubernetes pods. Under an HTTP/2 Single-Packet Attack, multiple pods concurrently read used=false under READ COMMITTED. Replacing the check-then-act with an atomic UPDATE promos SET used=true WHERE code=$1 AND used=false RETURNING id (or SERIALIZABLE / FOR UPDATE) lets the database serialize contenders so exactly one transaction wins."
            />
          ),
          notes: (
            <div>
              <p>
                Notice how cleanly this connects back to database concurrency control: application-tier locks do not span distributed replicas, whereas row-level locks on an atomic conditional <code>UPDATE</code> or a <code>UNIQUE</code> idempotency index enforce linearizability at the source of truth.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
