import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  AlertTriangle,
  Binary,
  CheckCircle2,
  FileCode2,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

type LabMode = 'wire' | 'contracts';
type CompatMode =
  | 'BACKWARD'
  | 'FORWARD'
  | 'FULL'
  | 'BACKWARD_TRANSITIVE'
  | 'FORWARD_TRANSITIVE'
  | 'FULL_TRANSITIVE';

type EvolutionScenarioId =
  | 'add_optional_default'
  | 'add_required_nodefault'
  | 'delete_with_default'
  | 'non_transitive_trap'
  | 'semantic_unit_drift';

function encodeZigZag32(n: number): number {
  return ((n << 1) ^ (n >> 31)) >>> 0;
}

function encodeVarintBytes(val: number, force64Negative = false): number[] {
  if (force64Negative && val < 0) {
    // 10-byte two's complement 64-bit varint representation in Protobuf int32/int64
    let big = BigInt.asUintN(64, BigInt(val));
    const out: number[] = [];
    while (big >= 0x80n) {
      out.push(Number(big & 0x7fn) | 0x80);
      big >>= 7n;
    }
    out.push(Number(big));
    return out;
  }
  let v = val >>> 0;
  const out: number[] = [];
  while (v >= 0x80) {
    out.push((v & 0x7f) | 0x80);
    v >>>= 7;
  }
  out.push(v);
  return out;
}

function hexBytes(bytes: number[]): string {
  return bytes.map((b) => b.toString(16).padStart(2, '0').toUpperCase()).join(' ');
}

interface EvolutionScenario {
  id: EvolutionScenarioId;
  label: string;
  v1: string;
  v2: string;
  v3?: string;
  syntacticCompat: Record<CompatMode, { ok: boolean; reason: string }>;
  contractCheck: { ok: boolean; message: string };
}

const SCENARIOS: EvolutionScenario[] = [
  {
    id: 'add_optional_default',
    label: 'Add optional field w/ default (coupon = null)',
    v1: '{ order_id: long, amount_cents: int }',
    v2: '{ order_id: long, amount_cents: int, coupon: string? = null }',
    syntacticCompat: {
      BACKWARD: { ok: true, reason: 'New reader (v2) fills coupon=null when reading v1 bytes.' },
      FORWARD: { ok: true, reason: 'Old reader (v1) skips unknown coupon field (Protobuf tag / Avro writer schema).' },
      FULL: { ok: true, reason: 'Both directions safe! Safe for rolling producer/consumer deploys.' },
      BACKWARD_TRANSITIVE: { ok: true, reason: 'v2 reads all prior versions cleanly.' },
      FORWARD_TRANSITIVE: { ok: true, reason: 'All prior readers ignore new optional field.' },
      FULL_TRANSITIVE: { ok: true, reason: 'Full bidirectional compatibility across all versions.' },
    },
    contractCheck: {
      ok: true,
      message: 'Contract PASS: Additive nullable field with explicit default and documented PII=false.',
    },
  },
  {
    id: 'add_required_nodefault',
    label: 'Add required field WITHOUT default (region)',
    v1: '{ order_id: long, amount_cents: int }',
    v2: '{ order_id: long, amount_cents: int, region: string (REQUIRED) }',
    syntacticCompat: {
      BACKWARD: { ok: false, reason: 'FAIL: v2 reader cannot decode historical v1 records missing region!' },
      FORWARD: { ok: true, reason: 'v1 reader ignores region when reading v2.' },
      FULL: { ok: false, reason: 'FAIL: Breaks BACKWARD compatibility for v1 historical topics/Parquet.' },
      BACKWARD_TRANSITIVE: { ok: false, reason: 'FAIL: v2 cannot read v1.' },
      FORWARD_TRANSITIVE: { ok: true, reason: 'v1 can ignore region.' },
      FULL_TRANSITIVE: { ok: false, reason: 'FAIL: Breaks backward compatibility.' },
    },
    contractCheck: {
      ok: false,
      message: 'Contract BLOCKED in CI: Non-null field without default breaks replay of existing Kafka/Bronze history.',
    },
  },
  {
    id: 'delete_with_default',
    label: 'Delete field that had default in v1',
    v1: '{ order_id: long, note: string = "" }',
    v2: '{ order_id: long }',
    syntacticCompat: {
      BACKWARD: { ok: true, reason: 'v2 reader simply ignores note present in v1 payload.' },
      FORWARD: { ok: true, reason: 'v1 reader substitutes default "" when reading v2 payload.' },
      FULL: { ok: true, reason: 'Safe only because v1 originally defined a default for note!' },
      BACKWARD_TRANSITIVE: { ok: true, reason: 'v2 reads v1.' },
      FORWARD_TRANSITIVE: { ok: true, reason: 'v1 fills default for deleted field.' },
      FULL_TRANSITIVE: { ok: true, reason: 'Both directions valid.' },
    },
    contractCheck: {
      ok: false,
      message: 'Contract WARNING: Downstream Gold SLA depends on "note" — deprecation notice (30d) required before removal!',
    },
  },
  {
    id: 'non_transitive_trap',
    label: '3-Version Trap: v1(discount:int) → v2(removed) → v3(discount:string)',
    v1: '{ order_id: long, discount: int = 0 }',
    v2: '{ order_id: long }',
    v3: '{ order_id: long, discount: string = "0%" }',
    syntacticCompat: {
      BACKWARD: { ok: true, reason: 'FALSE GREEN! v3 vs v2 only checks adjacent pair (v2 lacks discount, so adding discount:string passes!).' },
      FORWARD: { ok: true, reason: 'FALSE GREEN! v2 ignores discount:string from v3.' },
      FULL: { ok: true, reason: 'FALSE GREEN! Non-transitive FULL only compares v3 against v2, missing v1!' },
      BACKWARD_TRANSITIVE: { ok: false, reason: 'CAUGHT! v3 (discount:string) CANNOT deserialize archived v1 events (discount:int)!' },
      FORWARD_TRANSITIVE: { ok: false, reason: 'CAUGHT! v1 (discount:int) crashes reading v3 (discount:string)!' },
      FULL_TRANSITIVE: { ok: false, reason: 'CAUGHT! Transitive check compares v3 against BOTH v2 and v1, preventing replay breakage.' },
    },
    contractCheck: {
      ok: false,
      message: 'Contract BLOCKED: Field name/tag reuse across types breaks multi-year Kafka/lakehouse replay.',
    },
  },
  {
    id: 'semantic_unit_drift',
    label: 'Silent Semantic Drift: amount (dollars → cents, same int type)',
    v1: '{ order_id: long, amount: int /* USD dollars */ }',
    v2: '{ order_id: long, amount: int /* USD cents */ }',
    syntacticCompat: {
      BACKWARD: { ok: true, reason: 'Registry says PASS! Wire type int → int is syntactically identical.' },
      FORWARD: { ok: true, reason: 'Registry says PASS! Wire type unchanged.' },
      FULL: { ok: true, reason: 'Registry says PASS! Schema Registry cannot detect unit changes.' },
      BACKWARD_TRANSITIVE: { ok: true, reason: 'Registry says PASS!' },
      FORWARD_TRANSITIVE: { ok: true, reason: 'Registry says PASS!' },
      FULL_TRANSITIVE: { ok: true, reason: 'Registry says PASS! Dashboard revenue jumps 100x silently.' },
    },
    contractCheck: {
      ok: false,
      message: 'Data Contract SLA BLOCKED: Distribution assertion (p95(amount) < 1000) & unit metadata ("USD_DOLLARS" vs "USD_CENTS") failed!',
    },
  },
];

export function SerializationContractLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<LabMode>('wire');
  const [orderId, setOrderId] = useState<number>(150);
  const [amountCents, setAmountCents] = useState<number>(-2);
  const [useZigZag, setUseZigZag] = useState<boolean>(true);
  const [hasCoupon, setHasCoupon] = useState<boolean>(true);
  const [tagsMode, setTagsMode] = useState<'two' | 'empty'>('two');

  const [compatMode, setCompatMode] = useState<CompatMode>('BACKWARD');
  const [scenarioId, setScenarioId] = useState<EvolutionScenarioId>('non_transitive_trap');
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !rootRef.current) return;
    const el = rootRef.current.querySelector('[data-lab-verdict]');
    if (!el) return;
    gsap.fromTo(
      el,
      { opacity: 0.6, y: 4 },
      { opacity: 1, y: 0, duration: 0.25, ease: 'power2.out' }
    );
  }, [mode, compatMode, scenarioId, orderId, amountCents, useZigZag, hasCoupon, tagsMode, reducedMotion]);

  const tags = tagsMode === 'two' ? ['promo', 'vip'] : [];
  const couponVal = hasCoupon ? 'VIP20' : null;
  const jsonText = JSON.stringify({
    order_id: orderId,
    amount_cents: amountCents,
    coupon: couponVal,
    tags,
  });
  const jsonBytes = new TextEncoder().encode(jsonText).length;

  // Protobuf calculation:
  // field 1: order_id (uint64/int64, wire type 0 -> tag 0x08)
  const pbField1 = [0x08, ...encodeVarintBytes(orderId)];
  // field 2: amount_cents (sint32 if zigzag else int32, wire type 0 -> tag 0x10)
  const pbAmountPayload = useZigZag
    ? encodeVarintBytes(encodeZigZag32(amountCents))
    : encodeVarintBytes(amountCents, true);
  const pbField2 = [0x10, ...pbAmountPayload];
  // field 3: optional string coupon (wire type 2 -> tag 0x1A)
  const pbField3 = hasCoupon
    ? [0x1a, 5, ...Array.from(new TextEncoder().encode('VIP20'))]
    : [];
  // field 4: repeated string tags (wire type 2 -> tag 0x22 per element)
  const pbField4 = tags.flatMap((t) => [0x22, t.length, ...Array.from(new TextEncoder().encode(t))]);
  const pbTotalBytes = pbField1.length + pbField2.length + pbField3.length + pbField4.length;

  // Avro payload-only calculation (schema-less record payload):
  // field 1: long (zigzag varint)
  const avroF1 = encodeVarintBytes(encodeZigZag32(orderId));
  // field 2: int (zigzag varint)
  const avroF2 = encodeVarintBytes(encodeZigZag32(amountCents));
  // field 3: union ["null", "string"] -> branch index 0 (0x00) or 1 (0x02 zigzag) + len + chars
  const avroF3 = hasCoupon
    ? [0x02, ...encodeVarintBytes(encodeZigZag32(5)), ...Array.from(new TextEncoder().encode('VIP20'))]
    : [0x00];
  // field 4: array<string> -> block count (zigzag) + items + 0x00 end-of-array
  const avroF4 =
    tags.length > 0
      ? [
          ...encodeVarintBytes(encodeZigZag32(tags.length)),
          ...tags.flatMap((t) => [
            ...encodeVarintBytes(encodeZigZag32(t.length)),
            ...Array.from(new TextEncoder().encode(t)),
          ]),
          0x00,
        ]
      : [0x00];
  const avroPayloadBytes = avroF1.length + avroF2.length + avroF3.length + avroF4.length;
  const avroSingleObjBytes = 10 + avroPayloadBytes; // 0xC3 0x01 + 8B fingerprint

  // Dremel R/D levels for tags (repeated, max R=1, max D=2 if array optional + elem required; here R_max=1, D_max=1)
  const dremelTuples =
    tags.length === 0
      ? [{ val: 'NULL (empty)', r: 0, d: 0 }]
      : tags.map((t, idx) => ({ val: `"${t}"`, r: idx === 0 ? 0 : 1, d: 1 }));

  const scenario = SCENARIOS.find((s) => s.id === scenarioId) ?? SCENARIOS[0];
  const compatResult = scenario.syntacticCompat[compatMode];

  return (
    <CustomLab
      title="Wire Encoding (JSON/Protobuf/Avro/Parquet) & Schema Contract Simulator"
      badge="Interactive Lab"
      actions={
        <div className="prim-controls">
          <button
            type="button"
            className={`step-btn ${mode === 'wire' ? 'active' : ''}`}
            onClick={() => setMode('wire')}
          >
            <Binary size={13} /> Wire &amp; Dremel Inspector
          </button>
          <button
            type="button"
            className={`step-btn ${mode === 'contracts' ? 'active' : ''}`}
            onClick={() => setMode('contracts')}
          >
            <FileCode2 size={13} /> Registry &amp; Contracts
          </button>
        </div>
      }
    >
      <div ref={rootRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {mode === 'wire' ? (
          <>
            <div className="prim-header">
              <div className="prim-controls">
                <span style={{ fontSize: '0.78rem', fontWeight: 650, color: 'var(--text-muted)' }}>
                  order_id:
                </span>
                {[1, 150, 16384].map((v) => (
                  <button
                    key={v}
                    type="button"
                    className={`step-pill ${orderId === v ? 'active' : ''}`}
                    onClick={() => setOrderId(v)}
                  >
                    {v}
                  </button>
                ))}
                <span style={{ fontSize: '0.78rem', fontWeight: 650, color: 'var(--text-muted)', marginLeft: '0.4rem' }}>
                  amount_cents:
                </span>
                {[-2, 2999].map((v) => (
                  <button
                    key={v}
                    type="button"
                    className={`step-pill ${amountCents === v ? 'active' : ''}`}
                    onClick={() => setAmountCents(v)}
                  >
                    {v}
                  </button>
                ))}
              </div>
              <div className="prim-controls">
                <button
                  type="button"
                  className={`step-btn ${useZigZag ? 'active' : 'danger-active'}`}
                  onClick={() => setUseZigZag((z) => !z)}
                >
                  Protobuf field 2: {useZigZag ? 'sint32 (ZigZag)' : 'int32 (Two’s Comp)'}
                </button>
                <button
                  type="button"
                  className={`step-btn ${hasCoupon ? 'active' : ''}`}
                  onClick={() => setHasCoupon((c) => !c)}
                >
                  coupon: {hasCoupon ? '"VIP20"' : 'null'}
                </button>
                <button
                  type="button"
                  className={`step-btn ${tagsMode === 'two' ? 'active' : ''}`}
                  onClick={() => setTagsMode((m) => (m === 'two' ? 'empty' : 'two'))}
                >
                  tags: {tagsMode === 'two' ? '["promo","vip"]' : '[]'}
                </button>
              </div>
            </div>

            <div className="lab-grid-2">
              <div className="panel-box" style={{ borderTop: '3px solid var(--warn)', minWidth: 0 }}>
                <div className="kv-row" style={{ marginBottom: '0.35rem' }}>
                  <span className="panel-box-title" style={{ margin: 0, color: 'var(--warn)' }}>
                    JSON (Self-Describing Text)
                  </span>
                  <strong className="mono" style={{ fontSize: '0.8rem', color: 'var(--warn)' }}>
                    {jsonBytes} bytes
                  </strong>
                </div>
                <div
                  className="mono"
                  style={{
                    fontSize: '0.73rem',
                    background: 'var(--bg-code)',
                    padding: '0.45rem',
                    borderRadius: 5,
                    wordBreak: 'break-all',
                    color: 'var(--text)',
                  }}
                >
                  {jsonText}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>
                  Field names (<code>"order_id"</code>, <code>"amount_cents"</code>, ...) consume ~60%+ of payload bytes and require UTF-8 tokenization on every row.
                </div>
              </div>

              <div className="panel-box" style={{ borderTop: '3px solid var(--accent)', minWidth: 0 }}>
                <div className="kv-row" style={{ marginBottom: '0.35rem' }}>
                  <span className="panel-box-title" style={{ margin: 0, color: 'var(--accent)' }}>
                    Protobuf Wire Bytes
                  </span>
                  <strong className="mono" style={{ fontSize: '0.8rem', color: 'var(--accent)' }}>
                    {pbTotalBytes} bytes
                  </strong>
                </div>
                <div className="kv-list mono" style={{ fontSize: '0.72rem' }}>
                  <div className="kv-row">
                    <span>f1 tag(08)+varint({orderId}):</span>
                    <span>{hexBytes(pbField1)}</span>
                  </div>
                  <div className="kv-row" style={{ color: !useZigZag && amountCents < 0 ? 'var(--danger)' : undefined }}>
                    <span>f2 tag(10)+{useZigZag ? 'zigzag' : 'int32'}({amountCents}):</span>
                    <span>{hexBytes(pbField2)}</span>
                  </div>
                  <div className="kv-row">
                    <span>f3 coupon:</span>
                    <span>{pbField3.length ? hexBytes(pbField3) : '(omitted — 0B)'}</span>
                  </div>
                  <div className="kv-row">
                    <span>f4 tags:</span>
                    <span>{pbField4.length ? `${pbField4.length}B (2 LEN fields)` : '(omitted — 0B)'}</span>
                  </div>
                </div>
                {!useZigZag && amountCents < 0 && (
                  <div style={{ fontSize: '0.74rem', color: 'var(--danger)', marginTop: '0.3rem', fontWeight: 600 }}>
                    Trap! Negative int32 encodes as a 10-byte 64-bit two’s-complement varint (FF FF ... 01)!
                  </div>
                )}
              </div>

              <div className="panel-box" style={{ borderTop: '3px solid var(--ok)', minWidth: 0 }}>
                <div className="kv-row" style={{ marginBottom: '0.35rem' }}>
                  <span className="panel-box-title" style={{ margin: 0, color: 'var(--ok)' }}>
                    Avro Binary (Zero Tags!)
                  </span>
                  <strong className="mono" style={{ fontSize: '0.8rem', color: 'var(--ok)' }}>
                    {avroPayloadBytes}B payload ({avroSingleObjBytes}B w/ 10B hdr)
                  </strong>
                </div>
                <div className="kv-list mono" style={{ fontSize: '0.72rem' }}>
                  <div className="kv-row">
                    <span>f1 long (zigzag):</span>
                    <span>{hexBytes(avroF1)}</span>
                  </div>
                  <div className="kv-row">
                    <span>f2 int (zigzag):</span>
                    <span>{hexBytes(avroF2)}</span>
                  </div>
                  <div className="kv-row">
                    <span>f3 union[null,str]:</span>
                    <span>{hexBytes(avroF3)}</span>
                  </div>
                  <div className="kv-row">
                    <span>f4 array&lt;str&gt;+0x00:</span>
                    <span>{avroF4.length}B ({hexBytes(avroF4.slice(0, 8))}...)</span>
                  </div>
                </div>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>
                  Zero field tags or names in payload — relies on Schema Registry fingerprint (<code>0xC3 0x01 + 8B</code>) or container file header.
                </div>
              </div>

              <div className="panel-box" style={{ borderTop: '3px solid var(--purple)', minWidth: 0 }}>
                <div className="kv-row" style={{ marginBottom: '0.35rem' }}>
                  <span className="panel-box-title" style={{ margin: 0, color: 'var(--purple)' }}>
                    Parquet Dremel R/D &amp; Zone Map
                  </span>
                  <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--purple)' }}>
                    tags max R=1, D=1
                  </span>
                </div>
                <div className="kv-list mono" style={{ fontSize: '0.72rem' }}>
                  {dremelTuples.map((d, i) => (
                    <div key={i} className="kv-row">
                      <span>val={d.val}</span>
                      <span>R={d.r}, D={d.d}</span>
                    </div>
                  ))}
                  <div
                    className="kv-row"
                    style={{
                      marginTop: '0.25rem',
                      paddingTop: '0.25rem',
                      borderTop: '1px solid var(--border)',
                    }}
                  >
                    <span>RowGroup min/max(amount):</span>
                    <span>[{Math.min(amountCents, -2)}, {Math.max(amountCents, 2999)}]</span>
                  </div>
                </div>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>
                  Query <code>WHERE amount_cents &gt; 5000</code> skips the entire Row Group via footer Min/Max Zone Map without reading column pages!
                </div>
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="prim-header">
              <div className="step-pills">
                {SCENARIOS.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    className={`step-pill ${scenarioId === s.id ? 'active' : ''}`}
                    onClick={() => setScenarioId(s.id)}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="prim-controls">
              {(
                [
                  'BACKWARD',
                  'FORWARD',
                  'FULL',
                  'BACKWARD_TRANSITIVE',
                  'FORWARD_TRANSITIVE',
                  'FULL_TRANSITIVE',
                ] as CompatMode[]
              ).map((m) => (
                <button
                  key={m}
                  type="button"
                  className={`step-btn ${compatMode === m ? 'primary' : ''}`}
                  onClick={() => setCompatMode(m)}
                >
                  {m}
                </button>
              ))}
            </div>

            <div className="panel-box mono" style={{ fontSize: '0.76rem', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
              <div><strong>v1:</strong> {scenario.v1}</div>
              <div><strong>v2:</strong> {scenario.v2}</div>
              {scenario.v3 && <div><strong>v3:</strong> {scenario.v3}</div>}
            </div>

            <div data-lab-verdict className="lab-grid-2">
              <div
                className={`lab-banner ${compatResult.ok ? 'lab-banner--ok' : 'lab-banner--danger'}`}
                style={{ alignItems: 'flex-start', flexDirection: 'column' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontWeight: 700, fontSize: '0.84rem' }}>
                  {compatResult.ok ? (
                    <CheckCircle2 size={16} style={{ color: 'var(--ok)' }} />
                  ) : (
                    <AlertTriangle size={16} style={{ color: 'var(--danger)' }} />
                  )}
                  <span>
                    Schema Registry ({compatMode}): {compatResult.ok ? 'PASS' : 'REJECTED'}
                  </span>
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{compatResult.reason}</div>
              </div>

              <div
                className={`lab-banner ${scenario.contractCheck.ok ? 'lab-banner--ok' : 'lab-banner--warn'}`}
                style={{ alignItems: 'flex-start', flexDirection: 'column' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontWeight: 700, fontSize: '0.84rem' }}>
                  {scenario.contractCheck.ok ? (
                    <ShieldCheck size={16} style={{ color: 'var(--ok)' }} />
                  ) : (
                    <ShieldAlert size={16} style={{ color: 'var(--warn)' }} />
                  )}
                  <span>Data Contract CI Gate (Semantics + SLAs)</span>
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  {scenario.contractCheck.message}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </CustomLab>
  );
}
