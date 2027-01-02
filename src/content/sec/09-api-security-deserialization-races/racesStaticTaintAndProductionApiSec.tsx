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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <Fragment index={0}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                      gap: '0.5rem',
                    }}
                  >
                    <div className="panel-box" style={{ minWidth: 0, padding: '0.45rem 0.65rem' }}>
                      <strong style={{ fontSize: '0.76rem', color: 'var(--danger)' }}>
                        Concrete 2-Request TOCTOU Interleaving ($100 Balance)
                      </strong>
                      <code className="mono" style={{ display: 'block', fontSize: '0.68rem', marginTop: '0.2rem', lineHeight: 1.45, color: 'var(--text)' }}>
                        0.0 ms · Req A: CHECK balance → reads $100 (&gt;= $100 OK)<br />
                        0.2 ms · Req B: CHECK balance → reads $100 (&gt;= $100 OK)<br />
                        0.8 ms · Req A: USE balance = $0, pays out $100<br />
                        0.9 ms · Req B: USE balance = $0, pays out $100 (Total: $200!)
                      </code>
                    </div>
                    <div className="panel-box" style={{ minWidth: 0, padding: '0.45rem 0.65rem' }}>
                      <strong style={{ fontSize: '0.76rem', color: 'var(--ok)' }}>
                        Key Terms · Plain English
                      </strong>
                      <div style={{ fontSize: '0.71rem', color: 'var(--text-secondary)', marginTop: '0.18rem', lineHeight: 1.38 }}>
                        <strong>HTTP/2 multiplexing:</strong> sends many requests as separate streams inside one TCP connection. <strong>END_STREAM:</strong> flag marking the last byte of a request. <strong>READ COMMITTED:</strong> default SQL mode where concurrent reads miss uncommitted writes. <strong>Pod:</strong> one running replica copy of your API server.
                      </div>
                    </div>
                  </div>
                  <Http2SinglePacketRaceSvg />
                </div>
              </Fragment>
              <Fragment index={1}>
                <Callout kind="pitfall" title="Why In-Memory Mutexes & Redis SETNX Alone Can Fail">
                  An in-memory <code>threading.Lock()</code> or <code>Mutex</code> only serializes work inside <em>one</em> server pod, failing completely across auto-scaled replicas. Even naive Redis locks suffer TTL expiry races under GC pauses. Put the invariant inside the transactional store that owns the state: <code>UPDATE coupons SET used=true WHERE code=$1 AND used=false</code> plus a SQL <code>CHECK (balance &gt;= 0)</code> constraint makes negative balances or double-redemptions mathematically impossible.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Read the tiny 4-line timeline in the top-left box first—it captures <strong>TOCTOU</strong> (<em>Time-of-Check to Time-of-Use</em>) in its purest form. Alice has <strong>$100</strong>. Request A checks the balance at 0.0 ms and sees $100 (allowed!). Before Request A finishes deducting the money, Request B arrives at 0.2 ms and <em>also</em> reads $100 (allowed!). Then both deduct and pay out $100—stealing <strong>$200</strong> from a $100 account. The exact same bug lets someone redeem a single-use $50 coupon eight times for $400 of credit.
              </p>
              <p>
                Why did this suddenly become much easier to exploit in 2023? As researcher <strong>James Kettle</strong> showed at Black Hat USA / DEF CON 31, older HTTP/1.1 attacks used 20 separate network connections whose arrival times smeared over 10–80 ms of internet jitter. Walk through Panel A of the diagram: with <strong>HTTP/2 multiplexing</strong>, the attacker sends 20 incomplete requests down one connection (holding back the tiny <code>END_STREAM</code> flag), lets the server buffer them, and then releases all 20 final 1-byte frames inside a <em>single</em> TCP packet. Every request lands inside 0.4 milliseconds—reliably hitting the gap under default SQL <strong>READ COMMITTED</strong> isolation where concurrent queries only see already-committed rows.
              </p>
              <p>
                Reveal the Pitfall callout and study Panel B for the real fix. An in-memory lock only pauses threads inside one server <strong>pod</strong> (one running container copy); Kubernetes happily routes half the requests to other pods. Move the guard into the database itself: an atomic conditional <code>UPDATE ... WHERE code=$1 AND used=false</code> grabs a row-level lock so exactly one winner updates the row while the other 19 match zero rows and fail cleanly.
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <Fragment index={0}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                  <div className="panel-box" style={{ padding: '0.45rem 0.65rem', fontSize: '0.73rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                    <strong style={{ color: 'var(--accent)' }}>Plain-English Terms:</strong> A <strong>webhook</strong> is an HTTP callback a partner (like Stripe) sends to your API when an event happens. An <strong>HMAC</strong> (Hash-based Message Authentication Code) is a secret-keyed signature proving the body is genuine. A <strong>replay attack</strong> resends an old genuine message. An <strong>idempotency key</strong> (<code>event_id</code>) ensures duplicates only apply once.
                  </div>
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
                </div>
              </Fragment>
              <Fragment index={1}>
                <Callout kind="production" title="Timing Leaks & Replaying a Valid Signed Invoice Event">
                  Ordinary string comparison (<code>==</code>) stops at the <em>first</em> wrong character (e.g., comparing <code>&quot;a3f9...&quot;</code> vs <code>&quot;b1c2...&quot;</code> exits after byte 0), leaking timing clues byte-by-byte. Use <code>hmac.compare_digest</code> (Python) or <code>crypto.timingSafeEqual</code> (Node) to inspect all 32 bytes in constant time. And always bind a timestamp <code>t</code> inside the MAC plus deduplicate <code>event_id</code> with a database <code>UNIQUE</code> constraint so a captured <code>invoice.paid</code> webhook cannot be replayed 50 times in parallel.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Read the quick definitions at the top: when a payment provider like Stripe sends a <strong>webhook</strong> saying &ldquo;invoice #42 is paid,&rdquo; anyone on the internet could try sending a fake copy to your endpoint. To prove the message came from Stripe, both sides share a secret key and compute an <strong>HMAC</strong> tag over the message.
              </p>
              <p>
                Now step through the three stages of the <code>StateTrace</code> to see why verifying an HMAC naïvely still breaks in real postmortems. At <strong>Step 1</strong>, four mistakes pile up: re-serializing parsed JSON changes whitespace and key order; comparing signatures with <code>==</code> creates a <strong>timing side-channel</strong> (fast failure when byte 0 mismatches, slightly slower when byte 0 matches); omitting a timestamp lets a captured webhook stay valid forever; and skipping deduplication lets duplicate retries credit the customer twice.
              </p>
              <p>
                <strong>Step 2</strong> fixes the first three: hash the exact raw wire bytes, include the Unix timestamp inside the signed text (<code>&quot;t.raw_body&quot;</code>) and reject anything older than 5 minutes (300 s), and compare tags with constant-time <code>hmac.compare_digest</code> so every mismatch takes identical CPU time. <strong>Step 3</strong> closes the parallel replay race by inserting the unique <code>event_id</code> (the <strong>idempotency key</strong>) inside the same database transaction as the wallet credit using <code>INSERT ... ON CONFLICT DO NOTHING</code>.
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <Fragment index={0}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                  <div className="panel-box" style={{ padding: '0.45rem 0.65rem', fontSize: '0.73rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                    <strong style={{ color: 'var(--accent)' }}>Plain-English Terms:</strong> <strong>Intraprocedural</strong> analysis stays inside one function; <strong>interprocedural</strong> analysis follows tainted data across helper functions and files. <strong>SARIF</strong> is a standard JSON report format for CI security alerts. <strong>OpenAPI 3.1</strong> is a strict machine-readable API contract listing allowed routes and JSON fields.
                  </div>
                  <CodeWalkthrough
                    title="Enforcing Source-to-Sink Taint Rules in CI with Semgrep Taint Mode"
                    filename=".semgrep/api-taint-gates.yaml"
                    language="bash"
                    code={SEMGREP_TAINT_CI_CODE}
                    steps={[
                      {
                        title: 'Declare Untrusted Taint Sources',
                        lines: [8, 9, 10, 11],
                        tag: 'SOURCES (⊤)',
                        explanation:
                          'Marks HTTP query parameters, raw bodies, and JSON payloads as tainted (⊤) upon entering request handlers.',
                      },
                      {
                        title: 'Model Sink-Specific Safe Sanitizers',
                        lines: [12, 13, 14],
                        tag: 'BARRIERS (⊤ -> ⊥)',
                        explanation:
                          'Only verified safe loaders (safetensors.torch.load_file) or strict schema validators discharge taint along a dataflow edge.',
                      },
                      {
                        title: 'Block Dangerous Sinks in Pull Requests',
                        lines: [15, 16, 17, 18, 19],
                        tag: 'SINKS & SARIF',
                        explanation:
                          'If any interprocedural path flows from source to pickle.loads, yaml.load, or render_template_string without passing a sanitizer, Semgrep exits non-zero and uploads SARIF findings.',
                      },
                    ]}
                  />
                </div>
              </Fragment>
              <Fragment index={1}>
                <Callout kind="research" title="Semgrep vs. CodeQL & Modern API Gateway Controls">
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                    <li>
                      <strong>CodeQL Global DataFlow (<code>DataFlow::ConfigSig</code>):</strong> Builds a searchable database of the whole codebase&apos;s AST and call graph, tracking taint across classes, callbacks, and web frameworks—ideal for deep pull-request and nightly security gates.
                    </li>
                    <li>
                      <strong>Schema Gateways &amp; Safe Formats:</strong> Envoy + OpenAPI 3.1 validation (rejecting undocumented routes and extra fields before traffic reaches backend pods), GraphQL persisted operations, and replacing Python <code>pickle</code> ML weights with HuggingFace <strong>safetensors</strong> (a flat tensor format holding zero executable code).
                    </li>
                  </ul>
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Every rule you learned in Section 7.1 (Sources, Sanitizers, Sinks) turns directly into automated pull-request protection in this YAML file. Traditional regex grep rules cry wolf all day long because they flag <code>pickle.loads(TRUSTED_CONSTANT)</code> identically to <code>pickle.loads(request.data)</code>. <strong>Taint mode</strong> ignores constants and catches real multi-hop bugs where untrusted input passes through three helper functions before hitting a dangerous sink.
              </p>
              <p>
                Step through the three highlighted blocks in <code>.semgrep/api-taint-gates.yaml</code>. Lines 8–11 list the <strong>Sources</strong>—every HTTP entry point that introduces untrusted data (⊤). Lines 12–14 list the <strong>Sanitizers</strong> (barriers) that legitimately neutralize taint, such as loading ML weights with zero-code <code>safetensors</code> or validating JSON through a strict Pydantic model. Lines 15–19 list the forbidden <strong>Sinks</strong> and the CI command that emits a <strong>SARIF</strong> report (the standard JSON alert format understood by GitHub code scanning) and fails the pull request if any un-sanitized path exists.
              </p>
              <p>
                Finally, read the Research callout comparing Semgrep with <strong>CodeQL</strong>. Semgrep runs fast on every pull request with readable YAML rules; CodeQL builds a deeper whole-program database for complex <strong>interprocedural</strong> flows across classes and files. Pair both static gates with runtime OpenAPI 3.1 schema gateways so undocumented routes and extra JSON fields are rejected at the door.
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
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
                  Alert on spikes in <code>403/404</code> cross-tenant object-ID scans (BOLA enumeration), duplicate <code>Idempotency-Key</code> collisions or SQL serialization failures (error code <code>40001</code>, meaning the database aborted a conflicting concurrent transaction), and GraphQL query-complexity rejections—routing high-confidence abuse telemetry directly into centralized security logging and automated incident-response dashboards (<strong>SIEM/SOAR</strong>). Note: <strong>Zanzibar</strong> (relationship-based) and <strong>OPA</strong> (Open Policy Agent, policy-as-code) are centralized permission engines that keep AuthZ rules consistent across microservices.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Think of this 5-point matrix as a reusable design-review checklist you can bring to any real engineering team. Step through each row and pay attention to all three fields: the <strong>Red Flag</strong> (what makes you stop and look closer), the <strong>Required Control</strong> (the structural invariant that closes the bug), and the <strong>Verification</strong> step (the automated test proving the control actually works).
              </p>
              <p>
                During a real design review, keep one piercing question in your pocket for every new endpoint: <em>&ldquo;If a logged-in attacker fires 20 copies of this request inside one TCP packet, with swapped object IDs and extra JSON keys, which exact line of schema validation or SQL makes fraud impossible?&rdquo;</em> If the answer is &ldquo;our frontend never sends that&rdquo; or &ldquo;our regex WAF catches it,&rdquo; you have uncovered a critical API vulnerability before it ships.
              </p>
              <p>
                Reveal the Production callout for the final layer: runtime observability. Even with strict controls, you want alerts firing when someone probes hundreds of sequential order IDs (<code>403/404</code> spikes), hammers an endpoint with duplicate idempotency keys or SQL <code>40001</code> race conflicts, or triggers GraphQL cost rejections—sending those signals straight to your centralized security monitoring dashboards (SIEM/SOAR).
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
                This interactive lab uses the <strong>Predict–Observe–Explain (POE)</strong> method so you actively test your intuition before seeing the answer. For each scenario, the lab starts at <strong>Step 1 (Boundary &amp; Input)</strong> with downstream stages hidden. First read the scenario title, taint/spec tag, and first stage box, then click your prediction button—either <strong>Exploited / Bypassed</strong> or <strong>Blocked by Structural Guard</strong>.
              </p>
              <p>
                Use <strong>Next</strong> to walk stage by stage through Parse/Dispatch, Sink/State Check, and the final Verdict &amp; Audit bar, reading the live telemetry panel at the bottom of the diagram as each row unlocks. Start in <strong>Mode A (Deserialization &amp; Parsers)</strong> to compare Python <code>pickle</code> / JS <code>__proto__</code> gadget execution against a duplicate-key JSON parser differential that slips right past a WAF. Then switch to <strong>Mode B (BOLA &amp; H2 TOCTOU Races)</strong> to trace BOLA + Mass Assignment, an HTTP/2 single-packet coupon double-spend, and finally Preset 5 (Hardened API + Atomic DB) to verify how strict schemas, principal-bound SQL, and atomic conditional updates turn 20 racing requests into 1 success and 19 clean <code>409 Conflict</code> responses.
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
                Notice the two separate clues in the scenario: it is a <strong>multi-pod</strong> FastAPI service, and it relies on an in-process <code>asyncio.Lock</code>. An in-memory lock only pauses coroutines sharing that single Python process; it cannot stop Pod 2, Pod 3, and Pod 4 from all reading <code>used = false</code> at the exact same millisecond under an HTTP/2 Single-Packet Attack. Replacing the separate <code>SELECT</code>-then-<code>UPDATE</code> with a single atomic conditional <code>UPDATE promos SET used=true WHERE code=$1 AND used=false RETURNING id</code> forces PostgreSQL to lock the row and award the $50 promo to exactly one request. That makes <strong>Option D</strong> right.
              </p>
              <p>
                Check the distractors: <strong>Option A</strong> is false—HTTP/2 validates every stream&apos;s headers identically and never skips JWT checks. <strong>Option B</strong> is false—an <code>asyncio.Lock</code> does not hang database connections or invent 504 credits. <strong>Option C</strong> mixes up two unrelated defenses—regex WAF rules for duplicate JSON keys have nothing to do with concurrent HTTP/2 frames hitting a database race.
              </p>
            </div>
          ),
        },
      ],
    },
  ],
};
