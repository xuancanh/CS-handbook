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
      <rect x="30" y="48" width="210" height="42" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="135" y="65" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
        Tag Varint: (field# &lt;&lt; 3) | wire_type
      </text>
      <text x="135" y="81" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
        field 3, wire=0 (varint) -&gt; 0x18
      </text>

      {/* Payload */}
      <rect x="252" y="48" width="250" height="42" rx="6" fill="var(--ok-soft)" stroke="var(--ok)" />
      <text x="377" y="65" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
        Value Bytes (Parsed by wire_type)
      </text>
      <text x="377" y="81" textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--text)">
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
                <Callout kind="invariant" title="Defending Against Hyrum's Law">
                  You cannot stop users from observing incidental behavior—unless you deliberately{' '}
                  <strong>suppress or randomize non-contractual behavior</strong> (e.g., Go randomizing map iteration order,
                  deterministic pagination cursors, opaque base64 tokens, and strict numeric/enum{' '}
                  <span className="mono">error_code</span> fields separate from human <span className="mono">message</span>{' '}
                  strings).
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
                Coined by Google engineer Hyrum Wright while maintaining C++ Abseil and Google&apos;s monorepo across
                tens of thousands of engineers, Hyrum&apos;s Law explains why &ldquo;it wasn&apos;t in the docs!&rdquo;
                never saves you during a production rollout. The moment an API has enough callers,{' '}
                <em>actual runtime behavior IS the contract</em>.
              </p>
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
                Many engineers confuse &ldquo;backward&rdquo; and &ldquo;forward&rdquo; compatibility. Remember the
                timeline test: <strong>Backward</strong> looks back in time (new code reading <em>older</em> stored
                events/requests); <strong>Forward</strong> looks ahead in time (older code surviving <em>newer</em>{' '}
                fields sent by a canary producer). Event streams with multi-year retention and mobile SDKs require{' '}
                <strong>Full Transitive</strong> compatibility.
              </p>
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
          id: 'swe-03-s3-proto-wire',
          title: 'Binary Wire Internals: Tags, Wire Types & Tag-Reuse Corruption',
          subtitle: 'In Protobuf, field names are discarded at compile time—only field numbers and 3-bit wire types cross the network',
          tag: 'Wire Internals',
          fragments: 1,
          takeaway:
            'Never reuse a deleted field number or rename/retype an existing tag; always declare `reserved` numbers and names in schema files.',
          visual: (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <ProtoWireEncodingSvg />
              <Fragment index={1}>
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
                        'Explicit `optional` enables presence tracking (`has_currency_iso()`) without breaking old parsers that skip unknown tag 6 via its length-delimited wire_type=2 prefix.',
                    },
                  ]}
                />
              </Fragment>
            </div>
          ),
          notes: (
            <div>
              <p>
                Notice why Protobuf can preserve unknown fields across proxies: every field starts with a varint tag{' '}
                <code>(field_number &lt;&lt; 3) | wire_type</code>. Wire type <code>0</code> means read varint until the
                MSB continuation bit is 0; wire type <code>2</code> means read a length varint followed by{' '}
                <code>N</code> bytes. Even if an old binary has never heard of field <code>6</code>, it knows the exact
                byte length to skip without corrupting field <code>7</code>.
              </p>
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
                  prompt="A team deletes `int32 tax_cents = 3;` from `Invoice.proto` because tax is now computed elsewhere, and six months later adds `string region_note = 3;` using tag 3 without `reserved`. What happens when a rolling deploy mixes old writers and new readers?"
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
                  explanation="Protobuf encodes `(field_number << 3) | wire_type` on the wire—field names are not transmitted. Reusing tag 3 with a different wire type (varint 0 vs length-delimited 2) causes WireTypeMismatch errors or silent data corruption across skewed versions and historical messages."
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
                Compare the three major formats cleanly:
              </p>
              <ul>
                <li><strong>Protobuf:</strong> Field numbers are identity; renaming a field is binary-safe (breaks ProtoJSON/source only); reusing numbers is catastrophic.</li>
                <li><strong>Avro:</strong> Field <em>names</em> + aliases are identity; writer schema ID must accompany every record so the reader can resolve schema evolution.</li>
                <li><strong>OpenAPI / JSON:</strong> Field names are identity; adding response properties is safe ONLY if clients do not set strict <code>additionalProperties: false</code> deserializers.</li>
              </ul>
            </div>
          ),
        },
      ],
    },
  ],
};
