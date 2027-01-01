import type { Topic } from '@/types/content';
import { Callout } from '@/components/Callout';
import {
  CheckQuestion,
  CodeWalkthrough,
  Fragment,
  StateTrace,
} from '@/primitives';

function ProtoWireEncodingSvg() {
  return (
    <svg
      viewBox="0 0 820 222"
      style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
      role="img"
      aria-label="Protobuf binary wire format showing (field_number << 3) | wire_type tag byte, varint vs length-delimited payload, and why reusing a deleted field tag corrupts decoding"
    >
      {/* Top: Wire Layout */}
      <rect x="14" y="12" width="792" height="92" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-border)" strokeWidth="1.6" />
      <text x="30" y="34" fontSize="11" fontWeight="700" fill="var(--accent)">
        Protobuf Binary Wire Frame: Self-Describing Key-Value Stream (No Field Names on Wire!)
      </text>

      {/* Tag Byte */}
      <rect x="28" y="48" width="220" height="42" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="138" y="65" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Tag Varint: (field# &lt;&lt; 3) | wire_type
      </text>
      <text x="138" y="81" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        field 3, wire=0 (varint) -&gt; 0x18
      </text>

      {/* Payload */}
      <rect x="258" y="48" width="246" height="42" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="381" y="65" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Value Bytes (Parsed by wire_type)
      </text>
      <text x="381" y="81" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        0=Varint · 1=I64 · 2=LEN · 5=I32
      </text>

      {/* Unknown Field */}
      <rect x="514" y="48" width="276" height="42" rx="6" fill="var(--purple-soft)" stroke="var(--purple)" />
      <text x="652" y="65" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--purple)">
        Unknown Tag? Skip exact bytes!
      </text>
      <text x="652" y="81" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)">
        wire_type tells old reader length to skip safely
      </text>

      {/* Bottom: Tag Reuse Hazard */}
      <rect x="14" y="118" width="386" height="92" rx="10" fill="var(--ok-soft)" stroke="var(--ok-border)" strokeWidth="1.5" />
      <text x="207" y="140" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ok)">
        Safe: Reserve Deleted Tag + Add Field #5
      </text>
      <text x="207" y="160" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        reserved 3; reserved &quot;cents&quot;;
      </text>
      <text x="207" y="177" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        optional string currency_iso = 5;
      </text>
      <text x="207" y="196" textAnchor="middle" fontSize="8.2" fill="var(--text-muted)">
        Old tag 0x18 never collides with new tag 0x2a
      </text>

      <rect x="420" y="118" width="386" height="92" rx="10" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.6" />
      <text x="613" y="140" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--danger)">
        Fatal: Reuse Tag 3 (int32 -&gt; string)
      </text>
      <text x="613" y="160" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        Old writer emits 0x18 (field 3, wire_type 0)
      </text>
      <text x="613" y="177" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text)">
        New reader expects 0x1a (field 3, wire_type 2)
      </text>
      <text x="613" y="196" textAnchor="middle" fontSize="8.2" fill="var(--danger)">
        WireTypeMismatch exception or silent garbage integer!
      </text>
    </svg>
  );
}

const PROTO_COMPAT_CODE = `syntax = "proto3";
package payments.v1;

enum ChargeStatus {
  // Rule 1: Always reserve 0 for UNSPECIFIED so omitted field != PAID!
  CHARGE_STATUS_UNSPECIFIED = 0;
  CHARGE_STATUS_PENDING = 1;
  CHARGE_STATUS_SETTLED = 2;
  // Added in v1.4: old readers hit default/UNRECOGNIZED branch safely
  CHARGE_STATUS_DISPUTED = 3;
}

message ChargeEvent {
  // Rule 2: NEVER reuse deleted field numbers or field names!
  reserved 3, 4;
  reserved "legacy_cents", "tax_code";

  string charge_id = 1;
  int64 amount_minor = 2;
  ChargeStatus status = 5;
  // Rule 3: New fields are always optional/additive with fresh tags
  optional string currency_iso = 6;
}`;

export const semverHyrumAndWireCompatTopic: Topic = {
  id: 'swe-03-semver-hyrum-wire',
  number: '3.1',
  title: 'SemVer Limits, Hyrum’s Law & Wire-Compatibility Internals',
  summary:
    'Why Semantic Versioning captures syntax while missing behavioral breaks, how Hyrum’s Law turns every observable quirk into an implicit contract, and the exact binary wire rules for Protobuf, Avro, and OpenAPI evolution.',
  status: 'ready',
  sections: [
    {
      id: 'swe-03-semver-and-hyrum',
      number: '3.1.1',
      title: 'Limits of Semantic Versioning & Hyrum’s Law',
      depth: 'concept',
      summary:
        'Why "backwards-compatible" PATCH/MINOR releases still break downstream callers when sort order, error messages, timing, or bug-compatible behavior shift.',
      terms: ['Semantic Versioning', "Hyrum's Law", 'Behavioral Break', 'Implicit Contract'],
      slides: [
        {
          id: 'swe-03-s1a-api-evolution-primer',
          title: 'Core Vocabulary: Contracts, SemVer & Hyrum’s Law',
          subtitle: 'Why a "safe" PATCH release can still trigger a production incident downstream',
          tag: 'Concept Primer',
          fragments: 2,
          takeaway:
            'An API contract covers runtime behavior as well as types; once an API has enough users, any observable quirk becomes a de facto contract.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.75rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">1. API Contract</div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    The promised boundary between provider and caller: request/response shapes, status codes, error
                    codes, latency bounds, and state-transition guarantees.
                  </p>
                </div>

                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">2. Semantic Versioning (MAJOR.MINOR.PATCH)</div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    A 3-part label signaling change risk: <span className="mono">PATCH</span> (bug fix),{' '}
                    <span className="mono">MINOR</span> (additive feature), and <span className="mono">MAJOR</span>{' '}
                    (breaking change).
                  </p>
                </div>

                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">3. Syntactic vs. Behavioral Breaks</div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    <strong>Syntactic:</strong> removing a field or renaming a parameter (caught by compilers).{' '}
                    <strong>Behavioral:</strong> keeping the same signature while changing rounding, sort order, or
                    timing (only caught at runtime).
                  </p>
                </div>

                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">4. Hyrum’s Law</div>
                  <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    &ldquo;With a sufficient number of users of an API, it does not matter what you promise in the
                    contract: all observable behaviors of your system will be depended on by somebody.&rdquo;
                  </p>
                </div>
              </div>

              <Fragment index={1}>
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Tiny Concrete Example: The &ldquo;Safe&rdquo; v1.4.2 PATCH Release</div>
                  <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    A billing library ships <span className="mono">v1.4.2</span> (<span className="mono">PATCH</span>) to
                    fix a tax calculation bug using banker&apos;s rounding (<span className="mono">1.005 -&gt; 1.00</span>{' '}
                    instead of <span className="mono">1.01</span>) and switches an internal query from{' '}
                    <span className="mono">ORDER BY id</span> to <span className="mono">ORDER BY created_at</span>. Zero
                    types or method names changed—yet a downstream ledger reconciler fails every penny check, and a UI
                    pagination script reading the last item breaks.
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="Zero-External-Lookup Takeaway">
                  SemVer describes the <em>author&apos;s intent</em> on paper; Hyrum&apos;s Law describes the{' '}
                  <em>caller&apos;s actual dependency</em> in production. Whenever an unstated behavior changes, existing
                  callers break regardless of whether you bumped <span className="mono">PATCH</span> or{' '}
                  <span className="mono">MAJOR</span>.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Start with the core distinction that surprises most engineers: <strong>syntax compatibility</strong>{' '}
                (does the caller&apos;s code still compile or parse the JSON/Protobuf?) is completely different from{' '}
                <strong>behavioral compatibility</strong> (does the caller&apos;s business logic still produce the right
                result?).
              </p>
              <p>
                When a provider ships a <code>PATCH</code> release (for example, fixing half-up vs. half-even rounding or
                returning ties in a different order), every type signature stays identical. Automated type checkers and
                OpenAPI linters stay green—yet real callers who built assertions, checksums, or UI workflows around the
                old output fail silently or crash in production.
              </p>
            </div>
          ),
          references: [
            {
              label: 'Semantic Versioning 2.0.0 Specification',
              authors: 'Tom Preston-Werner',
              year: 2013,
              note: 'Defines MAJOR.MINOR.PATCH compatibility rules for public APIs.',
            },
            {
              label: "Software Engineering at Google (Chapter 1: Hyrum's Law)",
              authors: 'Titus Winters, Tom Manshreck, Hyrum Wright',
              year: 2020,
              note: "O'Reilly Media — empirical lessons from Google's monorepo and Abseil.",
            },
          ],
        },
        {
          id: 'swe-03-s1-semver-vs-hyrum',
          title: 'SemVer Syntax vs. Hyrum’s Law in Production',
          subtitle: 'Hyrum Wright: "With a sufficient number of users of an API, every observable behavior of your system will be depended on by somebody"',
          tag: 'First Principles',
          fragments: 2,
          takeaway:
            'SemVer can promise syntactic compatibility, but it cannot prevent clients from depending on undocumented sort order, error wording, hash iteration, or latency.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.75rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Where SemVer (MAJOR.MINOR.PATCH) Lies</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', lineHeight: 1.55 }}>
                    <li><strong>Bug fix as breaking change:</strong> A library fixes a rounding bug (<span className="mono">PATCH</span>), breaking accounting reconciliation built around the old rounding.</li>
                    <li><strong>Performance/timing shift:</strong> Making an async job 10x faster exposes a race condition in a caller that lacked polling synchronization.</li>
                    <li><strong>Dependency diamond conflict:</strong> Two libraries pin <span className="mono">^1.4</span> and <span className="mono">~1.2</span>—syntactic ranges hide runtime behavioral drift.</li>
                  </ul>
                </div>

                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">Classic Hyrum’s Law Vectors</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', lineHeight: 1.55 }}>
                    <li><strong>Map/array iteration order:</strong> Upgrading Go/Python/V8 changes JSON key or list order; downstream consumers break.</li>
                    <li><strong>Human error text:</strong> Clients regex-match <span className="mono">&quot;bad qty&quot;</span> instead of a structured <span className="mono">error_code</span>.</li>
                    <li><strong>ID formatting / whitespace:</strong> Changing sequential int IDs to UUIDs or compacting JSON whitespace breaks fragile parsers.</li>
                  </ul>
                </div>
              </div>

              <Fragment index={1}>
                <Callout kind="invariant" title="Runtime Behavior Is the Real Contract">
                  You cannot stop users from observing incidental behavior through documentation alone. &ldquo;It wasn&apos;t
                  in the docs&rdquo; never prevents an outage—you must design the API surface so accidental quirks cannot
                  be relied upon in the first place.
                </Callout>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="pitfall" title="Postel's Law vs. Hyrum's Law">
                  Postel&apos;s Robustness Principle (&ldquo;be conservative in what you send, liberal in what you accept&rdquo;)
                  often worsens Hyrum&apos;s Law on public APIs: if a server silently accepts malformed dates or extra typos,
                  hundreds of clients bake those bugs into production, making strict validation impossible later.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Walk through why each failure vector catches teams off guard:
              </p>
              <ol>
                <li>
                  <strong>Diamond dependency drift:</strong> In npm, Cargo, or Maven, lockfiles resolve{' '}
                  <code>^1.4</code> and <code>~1.2</code> to a single minor version. Even if both ranges are syntactically
                  satisfied, any subtle behavioral change inside <code>1.4.x</code> affects both callers differently.
                </li>
                <li>
                  <strong>Performance as a breaking change:</strong> Suppose an endpoint used to take 400 ms to return
                  an async job ID, giving a background worker enough time to write a row before the client polled. When
                  you optimize it to 15 ms, the client&apos;s first poll hits <code>404 Not Found</code>—a speed-up
                  breaks correctness!
                </li>
                <li>
                  <strong>Postel&apos;s Law trap:</strong> Accepting sloppy inputs (such as trailing whitespace in IDs or
                  both <code>&quot;true&quot;</code> and <code>1</code> for booleans) teaches clients that invalid inputs
                  work. Years later, tightening validation breaks those clients—turning your generosity into permanent
                  tech debt.
                </li>
              </ol>
            </div>
          ),
          references: [
            {
              label: "Software Engineering at Google (Chapter 1: Hyrum's Law)",
              authors: 'Titus Winters, Tom Manshreck, Hyrum Wright',
              year: 2020,
              note: "O'Reilly Media — empirical lessons from Google's monorepo and Abseil.",
            },
          ],
        },
        {
          id: 'swe-03-s1b-hyrum-defenses',
          title: 'Designing Out Implicit Contracts: 4 Hyrum’s Law Defenses',
          subtitle: 'Suppress accidental determinism and isolate human-readable text from machine-parsed fields',
          tag: 'Engineering Defenses',
          fragments: 1,
          takeaway:
            'Defend against Hyrum’s Law by randomizing unspecified order, issuing opaque cursors, separating machine error_code enums from human messages, and rejecting undocumented inputs early.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ minWidth: 0, overflowX: 'auto' }}>
                <div className="panel-box-title">Four Concrete Production Defenses Against Implicit Coupling</div>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.78rem', lineHeight: 1.45 }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border)', textAlign: 'left', color: 'var(--text-muted)' }}>
                      <th style={{ padding: '0.45rem 0.5rem' }}>Defense Pattern</th>
                      <th style={{ padding: '0.45rem 0.5rem' }}>Implicit Dependency Blocked</th>
                      <th style={{ padding: '0.45rem 0.5rem' }}>Concrete Implementation</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.5rem', fontWeight: 700 }}>1. Randomized Iteration</td>
                      <td style={{ padding: '0.5rem', color: 'var(--text-secondary)' }}>Callers assuming stable order for unsorted maps or sets</td>
                      <td style={{ padding: '0.5rem' }}>Go seeds every <span className="mono">range map</span> randomly; unordered endpoints shuffle ties or enforce explicit <span className="mono">ORDER BY</span>.</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.5rem', fontWeight: 700 }}>2. Opaque Base64 Cursors</td>
                      <td style={{ padding: '0.5rem', color: 'var(--text-secondary)' }}>Clients forging <span className="mono">?page=4</span> or extracting DB row IDs</td>
                      <td style={{ padding: '0.5rem' }}>Encode &amp; HMAC-sign cursor state (<span className="mono">cursor=eyJpZCI6NDJ9...</span>) so server can switch keyset columns freely.</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.5rem', fontWeight: 700 }}>3. Structured Error Codes</td>
                      <td style={{ padding: '0.5rem', color: 'var(--text-secondary)' }}>Regex matching human-readable <span className="mono">message</span> strings</td>
                      <td style={{ padding: '0.5rem' }}>Emit stable <span className="mono">error_code: &quot;INVALID_QTY&quot;</span> enum alongside mutable <span className="mono">message</span> prose.</td>
                    </tr>
                    <tr>
                      <td style={{ padding: '0.5rem', fontWeight: 700 }}>4. Deterministic Timing &amp; Rate Contracts</td>
                      <td style={{ padding: '0.5rem', color: 'var(--text-secondary)' }}>Clients assuming unthrottled bursts or sub-ms cache hits</td>
                      <td style={{ padding: '0.5rem' }}>Publish explicit <span className="mono">Retry-After</span> / rate headers and add jittered async readiness flags instead of implicit delays.</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <Fragment index={1}>
                <Callout kind="production" title="Strict Input Validation (Reject Early)">
                  Combine these 4 output defenses with strict input validation on day one: reject unknown query
                  parameters, out-of-range fields, and invalid date formats with <span className="mono">400 Bad Request</span>{' '}
                  so callers never build production dependencies on accidental leniency.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Every defense in this table removes an unstated degree of freedom before callers can lock onto it:
              </p>
              <ul>
                <li>
                  <strong>Randomized map iteration:</strong> Early Go releases iterated maps deterministically; when Go
                  changed hash internals, thousands of programs broke. Today Go randomizes the starting bucket on every{' '}
                  <code>range</code> over a map so tests fail immediately if code depends on map order.
                </li>
                <li>
                  <strong>Opaque cursors:</strong> If you expose <code>?offset=20&amp;limit=10</code> or raw integer IDs
                  in pagination links, callers start bookmarking offsets or inferring business metrics (like daily order
                  volume) from ID deltas. Returning an HMAC-verified opaque token hides the underlying storage key.
                </li>
                <li>
                  <strong>Error separation:</strong> Always separate machine-handled <code>error_code</code> (an enum
                  covered by your compatibility policy) from human-facing <code>message</code> (which copywriters and
                  support teams must be free to clarify anytime).
                </li>
                <li>
                  <strong>Timing contracts:</strong> Never rely on &ldquo;it always takes ~200 ms&rdquo; or unlimited
                  bursts—expose explicit readiness state machines (<code>PENDING -&gt; READY</code>) and standard rate
                  limit headers (<code>Retry-After</code>) so callers synchronize properly.
                </li>
              </ul>
            </div>
          ),
        },
      ],
    },
    {
      id: 'swe-03-schema-compatibility-modes',
      number: '3.1.2',
      title: 'Formal Schema Compatibility Matrix (Backward, Forward, Full)',
      depth: 'mechanism',
      summary:
        'Mapping Reader/Writer version skew across rolling deployments and streaming queues using Backward, Forward, Full, and Transitive compatibility.',
      terms: ['Backward Compatibility', 'Forward Compatibility', 'Full Compatibility', 'Schema Registry'],
      slides: [
        {
          id: 'swe-03-s2a-version-skew-primer',
          title: 'Why Version Skew Exists & Defining the Four Compatibility Modes',
          subtitle: 'Rolling Kubernetes deployments and durable event logs guarantee v1 and v2 binaries overlap in production',
          tag: 'Mechanism Primer',
          fragments: 2,
          takeaway:
            'Backward means v2 reads v1; Forward means v1 reads v2; Full guarantees both simultaneously; Transitive guarantees Full compatibility across every historical version.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ minWidth: 0 }}>
                <div className="panel-box-title">Why Version Skew Is Inevitable (Zero-Downtime Reality)</div>
                <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  In a rolling Kubernetes deployment, Canary rollout, or Kafka consumer fleet, you cannot flip every
                  producer and consumer from <span className="mono">v1</span> to <span className="mono">v2</span> in a
                  single atomic instant. Meanwhile, durable message logs (Kafka, SQS) and mobile apps retain payloads
                  written by older versions for days or years. Thus, <strong>Version Skew</strong> (mixed{' '}
                  <span className="mono">v1</span> and <span className="mono">v2</span> writers and readers running side by
                  side) is the normal operating state of distributed systems.
                </div>
              </div>

              <Fragment index={1}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.75rem',
                  }}
                >
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--accent)' }}>Backward Compatible (New reads Old)</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      A <strong>v2 reader</strong> can parse messages or rows written by a <strong>v1 writer</strong>.
                      Required for replaying historical Kafka events or upgrading consumers before producers.
                    </p>
                  </div>

                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--purple)' }}>Forward Compatible (Old reads New)</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      A <strong>v1 reader</strong> survives messages sent by a <strong>v2 writer</strong> without
                      crashing. Required when upgrading producers first or when mobile clients lag behind servers.
                    </p>
                  </div>

                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--ok)' }}>Full Compatible (v1 &lt;-&gt; v2 Both Ways)</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Both Backward AND Forward hold between <span className="mono">v1</span> and{' '}
                      <span className="mono">v2</span>. Producers and consumers can deploy or roll back in any order.
                    </p>
                  </div>

                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title" style={{ color: 'var(--warn)' }}>Transitive (All Versions v1..vN)</div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      Compatibility checked against <em>every prior schema</em> in the registry (<span className="mono">v1..vN</span>),
                      not only <span className="mono">v(N-1)</span>—essential for long-retention topics and old SDKs.
                    </p>
                  </div>
                </div>
              </Fragment>

              <Fragment index={2}>
                <Callout kind="invariant" title="The Timeline Mental Trick">
                  Think of time from the <strong>new binary&apos;s</strong> perspective: <strong>Backward</strong> looks
                  back in time (new code reading older stored data); <strong>Forward</strong> looks ahead in time (older
                  running code reading newer incoming data).
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Before memorizing compatibility rules, anchor the physical constraint: in any distributed system with
                multiple processes (microservices, queues, databases, mobile apps), you never have a global stop-the-world
                upgrade. During a rolling deploy, half your pods run <code>v1</code> and half run <code>v2</code>.
              </p>
              <p>
                Notice why <strong>Transitive</strong> checking matters: suppose <code>v1</code> has{' '}
                <code>int32 count</code>, <code>v2</code> deletes <code>count</code>, and <code>v3</code> re-adds{' '}
                <code>string count</code>. Non-transitive checks only compare <code>v2 &lt;-&gt; v3</code> and say
                &ldquo;looks fine!&rdquo;—but when a <code>v3</code> consumer replays <code>v1</code> events from last
                month, it crashes!
              </p>
            </div>
          ),
        },
        {
          id: 'swe-03-s2-compat-matrix',
          title: 'Rolling Deploys & Event Logs: Who Reads Whom?',
          subtitle: 'Compatibility direction depends on whether readers or writers upgrade first—and whether old payloads sit on disk',
          tag: 'Compatibility Matrix',
          fragments: 1,
          takeaway:
            'Upgrade consumers first for Backward-only schemas, producers first for Forward-only schemas, or enforce Full compatibility so any deploy order is safe.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <StateTrace
                title="Writer / Reader Skew Matrix (Confluent / Avro / Protobuf Semantics)"
                columns={['Compatibility Mode', 'Definition & Upgrade Order', 'Allowed / Forbidden Edits']}
                steps={[
                  {
                    label: '1. Backward Compatible',
                    summary: 'New Reader (v2) can read data emitted by Old Writer (v1). Upgrade Consumers FIRST.',
                    status: 'normal',
                    state: {
                      Allowed: 'Delete optional field; add field WITH default',
                      Forbidden: 'Add required field with no default',
                      DeployRule: 'Upgrade Readers -> then Writers (or replay Kafka log)',
                    },
                  },
                  {
                    label: '2. Forward Compatible',
                    summary: 'Old Reader (v1) can safely parse data emitted by New Writer (v2). Upgrade Producers FIRST.',
                    status: 'normal',
                    state: {
                      Allowed: 'Add optional field; delete field that had default',
                      Forbidden: 'Delete a required field old readers still expect',
                      DeployRule: 'Upgrade Writers -> then Readers (canary-safe RPC)',
                    },
                  },
                  {
                    label: '3. Full Compatible',
                    summary: 'Both Backward AND Forward hold simultaneously (v1<->v2 in any order).',
                    status: 'ok',
                    state: {
                      Allowed: 'Add/delete ONLY fields with explicit defaults / optional',
                      Forbidden: 'Renaming, type narrowing, deleting required fields',
                      DeployRule: 'Arbitrary rolling deploys & instant binary rollback safe!',
                    },
                  },
                  {
                    label: '4. Transitive (v1..vN)',
                    summary: 'Full compatibility across ALL historical versions (v1..v10), not just v(N-1) <-> vN.',
                    status: 'fault',
                    state: {
                      Hazard: 'Deleting field X in v2 and re-adding X with diff type in v3 passes v2<->v3!',
                      Fix: 'Check against ALL prior registry versions + reserve tags forever',
                      UseCase: 'Long-retention Kafka topics, mobile apps on 2-year-old SDKs',
                    },
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="invariant" title="Rolling Deployment Skew Law">
                  During a zero-downtime Kubernetes/VM rolling deploy or multi-version mobile rollout,{' '}
                  <strong>v1 and v2 binaries always coexist simultaneously</strong>. If your wire change is only
                  Backward compatible (not Forward), rolling back a broken v2 reader after v2 writers exist will crash v1
                  readers!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Step through all 4 rows of the matrix above and connect each one to a concrete operational rule:
              </p>
              <ol>
                <li>
                  <strong>Step 1 (Backward):</strong> You must deploy all <code>v2</code> readers before any{' '}
                  <code>v2</code> writer starts emitting new data. Why? Because <code>v1</code> readers cannot decode{' '}
                  <code>v2</code> payloads.
                </li>
                <li>
                  <strong>Step 2 (Forward):</strong> You must deploy <code>v2</code> writers first so <code>v1</code>{' '}
                  readers safely ignore the extra fields while you gradually roll out <code>v2</code> readers.
                </li>
                <li>
                  <strong>Step 3 (Full):</strong> Both directions pass, meaning a canary <code>v2</code> producer and a
                  rolled-back <code>v1</code> consumer never crash each other.
                </li>
                <li>
                  <strong>Step 4 (Transitive):</strong> Checks <code>vN</code> against <code>v1, v2, ..., v(N-1)</code>{' '}
                  so multi-year Kafka logs and un-updated mobile clients stay readable forever.
                </li>
              </ol>
            </div>
          ),
        },
        {
          id: 'swe-03-s2b-compat-worked-edits',
          title: 'Worked Schema-Edit Matrix: Which Changes Are Safe?',
          subtitle: 'Evaluating four everyday schema edits under Backward, Forward, and Full compatibility rules',
          tag: 'Worked Examples',
          fragments: 1,
          takeaway:
            'Only adding or removing optional/defaulted fields achieves Full compatibility; adding required fields breaks Backward, and renaming or narrowing types breaks both.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="panel-box" style={{ minWidth: 0, overflowX: 'auto' }}>
                <div className="panel-box-title">Concrete Schema-Edit Compatibility Check (v1 -&gt; v2)</div>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.78rem', lineHeight: 1.45 }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border)', textAlign: 'left', color: 'var(--text-muted)' }}>
                      <th style={{ padding: '0.45rem 0.5rem' }}>Proposed Edit (v1 -&gt; v2)</th>
                      <th style={{ padding: '0.45rem 0.5rem' }}>Backward (v2 reads v1)</th>
                      <th style={{ padding: '0.45rem 0.5rem' }}>Forward (v1 reads v2)</th>
                      <th style={{ padding: '0.45rem 0.5rem' }}>Full</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.5rem' }}>
                        <strong>1. Add optional field with default</strong>
                        <div className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                          + optional string currency = &quot;USD&quot;
                        </div>
                      </td>
                      <td style={{ padding: '0.5rem', color: 'var(--ok)', fontWeight: 700 }}>
                        PASS
                        <div style={{ fontWeight: 400, color: 'var(--text-secondary)', fontSize: '0.73rem' }}>
                          v2 falls back to &quot;USD&quot; for v1 data
                        </div>
                      </td>
                      <td style={{ padding: '0.5rem', color: 'var(--ok)', fontWeight: 700 }}>
                        PASS
                        <div style={{ fontWeight: 400, color: 'var(--text-secondary)', fontSize: '0.73rem' }}>
                          v1 skips/ignores unknown field
                        </div>
                      </td>
                      <td style={{ padding: '0.5rem', color: 'var(--ok)', fontWeight: 700 }}>PASS</td>
                    </tr>

                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.5rem' }}>
                        <strong>2. Add required field without default</strong>
                        <div className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                          + required int64 tenant_id (no default)
                        </div>
                      </td>
                      <td style={{ padding: '0.5rem', color: 'var(--danger)', fontWeight: 700 }}>
                        FAIL
                        <div style={{ fontWeight: 400, color: 'var(--text-secondary)', fontSize: '0.73rem' }}>
                          v2 rejects v1 payloads lacking tenant_id
                        </div>
                      </td>
                      <td style={{ padding: '0.5rem', color: 'var(--ok)', fontWeight: 700 }}>
                        PASS
                        <div style={{ fontWeight: 400, color: 'var(--text-secondary)', fontSize: '0.73rem' }}>
                          v1 tolerant reader ignores tenant_id
                        </div>
                      </td>
                      <td style={{ padding: '0.5rem', color: 'var(--danger)', fontWeight: 700 }}>FAIL</td>
                    </tr>

                    <tr style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.5rem' }}>
                        <strong>3. Delete optional field (had default)</strong>
                        <div className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                          - optional string note (reserve tag!)
                        </div>
                      </td>
                      <td style={{ padding: '0.5rem', color: 'var(--ok)', fontWeight: 700 }}>
                        PASS
                        <div style={{ fontWeight: 400, color: 'var(--text-secondary)', fontSize: '0.73rem' }}>
                          v2 skips old note bytes safely
                        </div>
                      </td>
                      <td style={{ padding: '0.5rem', color: 'var(--ok)', fontWeight: 700 }}>
                        PASS
                        <div style={{ fontWeight: 400, color: 'var(--text-secondary)', fontSize: '0.73rem' }}>
                          v1 supplies default when note omitted*
                        </div>
                      </td>
                      <td style={{ padding: '0.5rem', color: 'var(--ok)', fontWeight: 700 }}>PASS*</td>
                    </tr>

                    <tr>
                      <td style={{ padding: '0.5rem' }}>
                        <strong>4. Rename or narrow field type</strong>
                        <div className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                          cents -&gt; amount_minor OR int64 -&gt; int32
                        </div>
                      </td>
                      <td style={{ padding: '0.5rem', color: 'var(--danger)', fontWeight: 700 }}>
                        FAIL
                        <div style={{ fontWeight: 400, color: 'var(--text-secondary)', fontSize: '0.73rem' }}>
                          v2 misses old name or overflows int32
                        </div>
                      </td>
                      <td style={{ padding: '0.5rem', color: 'var(--danger)', fontWeight: 700 }}>
                        FAIL
                        <div style={{ fontWeight: 400, color: 'var(--text-secondary)', fontSize: '0.73rem' }}>
                          v1 misses renamed key / wrong wire size
                        </div>
                      </td>
                      <td style={{ padding: '0.5rem', color: 'var(--danger)', fontWeight: 700 }}>FAIL</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <Fragment index={1}>
                <Callout kind="pitfall" title="*Watch the Required-Field Trap on Deletion">
                  Deleting an <em>optional</em> field (one that had a default in v1) is Full-compatible, because v1
                  readers simply use that default when v2 stops sending it. Deleting a <em>required</em> field without a
                  default <strong>FAILS Forward compatibility</strong> because v1 crashes when the field is missing!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice how cleanly the 4 worked edits test your intuition:
              </p>
              <ul>
                <li>
                  <strong>Row 1 (Add optional + default):</strong> Safe in every direction—this is the workhorse of
                  additive schema evolution.
                </li>
                <li>
                  <strong>Row 2 (Add required, no default):</strong> Forward-only! A tolerant <code>v1</code> reader can
                  ignore the new field, but a <code>v2</code> reader refuses <code>v1</code> messages that omit it. Never
                  make a brand-new field required in one step; add it optional first, backfill writers, then tighten
                  validation later.
                </li>
                <li>
                  <strong>Row 3 (Delete optional):</strong> Safe as long as the field was optional (or had a default in{' '}
                  <code>v1</code>) AND you never reuse its Protobuf tag number or JSON field name.
                </li>
                <li>
                  <strong>Row 4 (Rename / narrow type):</strong> Always breaking. To rename or change types safely, add a
                  new field, dual-write both, migrate readers, and only delete the old field later (Expand–Contract).
                </li>
              </ul>
            </div>
          ),
        },
      ],
    },
    {
      id: 'swe-03-wire-internals',
      number: '3.1.3',
      title: 'Wire-Compatibility Internals: Protobuf Tags, Enums & Tolerant Readers',
      depth: 'internals',
      summary:
        'Inspecting Protobuf binary tag encoding ((field_number << 3) | wire_type), varints, reserved tags, open vs. closed enum pitfalls, and OpenAPI tolerant-reader rules.',
      terms: ['Protobuf Wire Format', 'Reserved Tags', 'Open vs Closed Enum', 'Tolerant Reader'],
      slides: [
        {
          id: 'swe-03-s3a-proto-wire-encoding',
          title: 'Binary Wire Encoding: Tag Math, Varints & ProtoJSON',
          subtitle: 'In Protobuf, field names vanish at compile time—only integer field numbers and 3-bit wire types cross the network',
          tag: 'Wire Encoding',
          fragments: 1,
          takeaway:
            'Every Protobuf field begins with a tag varint (field_number << 3) | wire_type, allowing unknown tags to be skipped cleanly—until a tag number is reused with a different wire type.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ProtoWireEncodingSvg />
              <Fragment index={1}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.75rem',
                  }}
                >
                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Hand-Traceable Tag Byte Math</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      <div>
                        <strong>1. <span className="mono">int32 cents = 3</span> (wire_type = 0, Varint):</strong>
                      </div>
                      <div className="mono" style={{ fontSize: '0.74rem', margin: '0.2rem 0 0.45rem' }}>
                        (3 &lt;&lt; 3) | 0 = 24 = 0x18 (0001_1000)
                      </div>
                      <div>
                        <strong>2. <span className="mono">string memo = 3</span> (wire_type = 2, LEN):</strong>
                      </div>
                      <div className="mono" style={{ fontSize: '0.74rem', marginTop: '0.2rem' }}>
                        (3 &lt;&lt; 3) | 2 = 26 = 0x1A (0001_1010)
                      </div>
                    </div>
                  </div>

                  <div className="panel-box" style={{ minWidth: 0 }}>
                    <div className="panel-box-title">Key Wire Terms Defined</div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.77rem', lineHeight: 1.5 }}>
                      <li><strong>Varint:</strong> Variable-width integer (7 payload bits/byte; MSB=1 means another byte follows).</li>
                      <li><strong>Wire Type:</strong> 3-bit framing code telling parsers how many bytes follow (<span className="mono">0</span>=Varint, <span className="mono">2</span>=Length+Bytes).</li>
                      <li><strong>ProtoJSON:</strong> Official JSON mapping using <em>field names</em> (not numbers), which is why deleted names must also be reserved.</li>
                    </ul>
                  </div>
                </div>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Trace the exact bytes on the wire so nothing feels like magic:
              </p>
              <ul>
                <li>
                  For <code>int32 cents = 3</code> with value <code>150</code>: the tag varint is{' '}
                  <code>(3 &lt;&lt; 3) | 0 = 24 = 0x18</code>. Because <code>wire_type = 0</code> (Varint), the parser
                  reads bytes until the top bit (MSB) is <code>0</code>: <code>150</code> encodes as{' '}
                  <code>0x96 0x01</code>.
                </li>
                <li>
                  For <code>string memo = 3</code> with value <code>&quot;hi&quot;</code>: the tag varint is{' '}
                  <code>(3 &lt;&lt; 3) | 2 = 26 = 0x1A</code>. Because <code>wire_type = 2</code> (Length-delimited),
                  the next varint gives the byte length (<code>0x02</code>), followed by 2 raw UTF-8 bytes{' '}
                  <code>0x68 0x69</code>.
                </li>
                <li>
                  Notice why an old reader can skip an unknown field safely: even without knowing field <code>#6</code>,
                  the 3-bit <code>wire_type</code> tells it the exact framing rule to jump to field <code>#7</code>.
                </li>
              </ul>
            </div>
          ),
        },
        {
          id: 'swe-03-s3-proto-wire',
          title: 'Protobuf3 Evolution Rules: UNSPECIFIED = 0, Reserved & Optional',
          subtitle: 'Three schema rules that keep binary wire streams and ProtoJSON payloads safe across skewed versions',
          tag: 'Wire Internals',
          fragments: 1,
          takeaway:
            'Never reuse a deleted field number or rename/retype an existing tag; always declare reserved numbers and names in schema files.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <CodeWalkthrough
                title="Protobuf3 Evolution Rules: Safe Enums, Reserved Tags & Optional Fields"
                filename="payments_v1.proto"
                language="rust"
                code={PROTO_COMPAT_CODE}
                steps={[
                  {
                    title: 'Rule 1: Zero-Sentinel & Open Enum Handling',
                    lines: [4, 5, 6, 7, 8, 9, 10, 11],
                    tag: 'Enum Safety',
                    explanation:
                      'Tag 0 is the default when a field is omitted on the wire. Naming 0 as *_UNSPECIFIED prevents missing fields from impersonating PENDING or SETTLED. New enum values (3) require clients to handle unknown defaults.',
                  },
                  {
                    title: 'Rule 2: Reserve Deleted Field Numbers & Names',
                    lines: [14, 15, 16],
                    tag: 'Never Reuse',
                    explanation:
                      'Even though field names are absent from binary wire, JSON mapping (ProtoJSON) uses field names—so reserve BOTH old numbers (3, 4) and old names ("legacy_cents", "tax_code").',
                  },
                  {
                    title: 'Rule 3: Additive Optional Fields with Fresh Tags',
                    lines: [18, 19, 20, 21, 22],
                    tag: 'Additive Evolution',
                    explanation:
                      'Explicit optional enables presence tracking (has_currency_iso()) without breaking old parsers that skip unknown tag 6 via its length-delimited wire_type=2 prefix.',
                  },
                ]}
              />
              <Fragment index={1}>
                <Callout kind="invariant" title="Proto3 Presence & Zero-Value Rule">
                  In Proto3, scalar fields set to their default (<span className="mono">0</span>,{' '}
                  <span className="mono">&quot;&quot;</span>, <span className="mono">false</span>) are omitted from the
                  wire entirely. If you define <span className="mono">PAID = 0</span> on an enum, an uninitialized
                  struct or old writer omitting the field silently arrives as <span className="mono">PAID</span>!
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Walk through the three rules in <code>payments_v1.proto</code>:
              </p>
              <ol>
                <li>
                  <strong>Lines 4–11 (Zero-Sentinel Enum):</strong> Every Proto3 enum must assign <code>0</code> to{' '}
                  <code>*_UNSPECIFIED</code>. Additionally, Proto3 enums are <em>open</em> on the wire—if a{' '}
                  <code>v1.4</code> writer sends <code>3</code> (<code>DISPUTED</code>), an older reader preserves the
                  integer <code>3</code> and enters its <code>default</code>/<code>UNRECOGNIZED</code> switch branch.
                </li>
                <li>
                  <strong>Lines 14–16 (Reserved Numbers &amp; Names):</strong> Binary Protobuf identifies fields by tag
                  number, while ProtoJSON identifies fields by name. Declaring both <code>reserved 3, 4;</code> and{' '}
                  <code>reserved &quot;legacy_cents&quot;, &quot;tax_code&quot;;</code> causes <code>protoc</code> to
                  fail compilation if a teammate ever accidentally recycles either.
                </li>
                <li>
                  <strong>Lines 18–22 (Additive Optional):</strong> Adding <code>optional string currency_iso = 6;</code>{' '}
                  lets new readers distinguish &ldquo;caller explicitly passed empty string&rdquo; from &ldquo;old
                  caller omitted field&rdquo; via generated <code>has_currency_iso()</code> presence checks.
                </li>
              </ol>
            </div>
          ),
        },
        {
          id: 'swe-03-s4-openapi-enums-check',
          title: 'OpenAPI / JSON Evolution, Closed Enums & Tolerant Readers',
          subtitle: 'Why JSON APIs fail differently from Protobuf—and how unknown enums crash strict SDKs',
          tag: 'JSON & Enums',
          fragments: 2,
          takeaway:
            'Clients must ignore unknown JSON fields and route unknown enum strings/numbers to a safe fallback; servers must treat new enum values as breaking unless clients are tolerant.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '0.75rem',
                }}
              >
                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">OpenAPI / JSON Schema Pitfalls</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', lineHeight: 1.5 }}>
                    <li><strong><span className="mono">additionalProperties: false</span> on response:</strong> Breaks forward compatibility whenever the server adds a new JSON field!</li>
                    <li><strong>Safe rule:</strong> Tolerant Reader on clients (ignore unknown keys); restrict <span className="mono">additionalProperties: false</span> only to strict request inputs if needed.</li>
                    <li><strong>Avro contrast:</strong> Avro uses positional schema IDs (no per-field tags), so Avro readers MUST possess the exact writer schema ID from a Schema Registry.</li>
                  </ul>
                </div>

                <div className="panel-box" style={{ minWidth: 0 }}>
                  <div className="panel-box-title">The Closed-Enum Breakage Trap</div>
                  <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.79rem', lineHeight: 1.5 }}>
                    <li><strong>Additive != Safe for Enums:</strong> Adding <span className="mono">DISPUTED</span> to a response enum breaks strict Java Jackson / TypeScript exhaustive switches / Rust Serde clients.</li>
                    <li><strong>Mitigation:</strong> Annotate OpenAPI enums with <span className="mono">x-extensible-enum</span> / fallback <span className="mono">UNKNOWN</span> branch in generated SDKs, or gate new enum values behind an explicit API version header.</li>
                  </ul>
                </div>
              </div>

              <Fragment index={1}>
                <CheckQuestion
                  prompt="A team deletes int32 tax_cents = 3 from Invoice.proto because tax is now computed elsewhere, and six months later adds string region_note = 3 using tag 3 without reserved. What happens when a rolling deploy mixes old writers and new readers?"
                  scenario="Production Protobuf schema review on a high-volume event stream."
                  options={[
                    { id: 'a', label: 'Protobuf automatically migrates wire_type 0 to UTF-8 string using field names.' },
                    {
                      id: 'b',
                      label:
                        'New readers expecting length-delimited wire_type=2 on tag 3 reject or misparse old writers emitting varint wire_type=0 on tag 3, causing deserialization crashes or silent corruption.',
                    },
                    { id: 'c', label: 'It is safe as long as SemVer bumps from 1.2.0 to 1.3.0.' },
                    { id: 'd', label: 'Old writers drop tag 3 automatically when they detect a type change on the server.' },
                  ]}
                  correctId="b"
                  explanation="Protobuf encodes (field_number << 3) | wire_type on the wire—field names are not transmitted. Reusing tag 3 with a different wire type (varint 0 vs length-delimited 2) causes WireTypeMismatch errors or silent data corruption across skewed versions and historical messages."
                />
              </Fragment>

              <Fragment index={2}>
                <Callout kind="production" title="CI Contract Diff Gates">
                  Enforce <span className="mono">buf breaking</span> (Protobuf), <span className="mono">oasdiff</span>{' '}
                  (OpenAPI), and Schema Registry compatibility checks in CI so deleting fields, reusing tags, or
                  narrowing types fails the PR before merge.
                </Callout>
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Compare the three major wire formats cleanly:
              </p>
              <ul>
                <li><strong>Protobuf:</strong> Field numbers are identity; renaming a field is binary-safe (breaks ProtoJSON/source only); reusing numbers is catastrophic.</li>
                <li><strong>Avro:</strong> Field <em>names</em> + aliases are identity; writer schema ID must accompany every record (typically as a 5-byte magic header) so the reader can fetch the writer schema from a Schema Registry and resolve evolution.</li>
                <li><strong>OpenAPI / JSON:</strong> Field names are identity; adding response properties is safe ONLY if clients implement the Tolerant Reader pattern and do not enforce strict <code>additionalProperties: false</code> deserializers.</li>
              </ul>
            </div>
          ),
        },
      ],
    },
  ],
};
