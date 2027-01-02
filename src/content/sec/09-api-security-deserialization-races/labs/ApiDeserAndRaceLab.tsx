import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  Lock,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type LabMode = 'deser-parser' | 'race-authz';
type PresetId =
  | 'bola-mass-assign'
  | 'pickle-proto-gadget'
  | 'json-dup-waf-bypass'
  | 'h2-single-packet-race'
  | 'atomic-db-and-schema';

type PredictionChoice = 'exploited' | 'blocked-hardened';

interface StageNode {
  title: string;
  subtitle: string;
  detailLine1: string;
  detailLine2: string;
  tone: 'neutral' | 'accent' | 'warn' | 'danger' | 'ok';
}

interface ScenarioConfig {
  id: PresetId;
  mode: LabMode;
  shortLabel: string;
  title: string;
  specTag: string;
  truth: PredictionChoice;
  telemetryAKey: string;
  telemetryAVal: string;
  telemetryBKey: string;
  telemetryBVal: string;
  telemetryCKey: string;
  telemetryCVal: string;
  telemetryDKey: string;
  telemetryDVal: string;
  verdictLabel: string;
  assurancePct: number;
  stages: [StageNode, StageNode, StageNode, StageNode];
  stepSummaries: [string, string, string, string];
  verdictDetail: string;
}

const SCENARIOS: Record<PresetId, ScenarioConfig> = {
  'pickle-proto-gadget': {
    id: 'pickle-proto-gadget',
    mode: 'deser-parser',
    shortLabel: '1. pickle / __proto__ RCE',
    title: 'Untyped Deserialization: Python pickle __reduce__ & JS __proto__ Gadget',
    specTag: 'Taint = TOP -> Sink = pickle.loads() / merge(dst, body)',
    truth: 'exploited',
    telemetryAKey: 'TAINT SOURCE:',
    telemetryAVal: 'HTTP POST body / model blob (taint = TOP, untrusted)',
    telemetryBKey: 'PARSER TYPE:',
    telemetryBVal: 'Untyped dynamic instantiation (__reduce__ / __proto__)',
    telemetryCKey: 'SANITIZER:',
    telemetryCVal: 'Missing — no schema allowlist or ObjectInputFilter',
    telemetryDKey: 'SINK IMPACT:',
    telemetryDVal: 'RCE via os.system("id") or Object.prototype.shell',
    verdictLabel: 'COMPROMISED — Arbitrary Code Execution During Parse',
    assurancePct: 8,
    stages: [
      {
        title: '1. Tainted Payload',
        subtitle: 'POST /import | __reduce__',
        detailLine1: 'Untrusted wire bytes',
        detailLine2: 'carry type / proto tags',
        tone: 'warn',
      },
      {
        title: '2. Bypassed AuthZ',
        subtitle: 'Valid JWT (AuthN OK)',
        detailLine1: 'No browser SOP here;',
        detailLine2: 'parser runs pre-app',
        tone: 'accent',
      },
      {
        title: '3. Gadget / Proto',
        subtitle: 'REDUCE / __proto__.env',
        detailLine1: 'Calls gadget / mutates',
        detailLine2: 'Object.prototype early',
        tone: 'danger',
      },
      {
        title: '4. Sink RCE',
        subtitle: 'os.system() / EJS eval',
        detailLine1: 'Side effect fires',
        detailLine2: 'during deserialization',
        tone: 'danger',
      },
    ],
    stepSummaries: [
      'Inspect the endpoint: an authenticated API endpoint accepts a serialized payload (or deep-merges raw JSON into a config object) without schema allowlisting. Pick a prediction above before stepping forward.',
      'Request crosses the boundary: because API calls arrive directly over TLS without browser Same-Origin Policy (SOP), a valid user JSON Web Token (JWT) passes authentication and delivers tainted input straight to the parser.',
      'Parser executes embedded instructions: Python pickle executes the REDUCE opcode on __reduce__(), or recursive JSON merge mutates Object.prototype.shell / NODE_OPTIONS before business-logic checks ever run.',
      'Explanation — Compromised: untyped deserialization evaluates control gadgets during object hydration. Replacing pickle with JSON Schema / safetensors and blocking __proto__ / constructor keys removes the sink entirely.',
    ],
    verdictDetail:
      'Deserializing untrusted bytes with pickle.loads(), ObjectInputStream without an allowlist filter, or recursive JS object merging promotes data bytes into executable gadgets before application logic runs.',
  },
  'json-dup-waf-bypass': {
    id: 'json-dup-waf-bypass',
    mode: 'deser-parser',
    shortLabel: '2. JSON Parser Differential',
    title: 'Polyglot Parser Differential: WAF Checks First Key, Backend Uses Last Key',
    specTag: 'Duplicate JSON Keys + Regex WAF vs. Strict Schema Gateway',
    truth: 'exploited',
    telemetryAKey: 'WIRE PAYLOAD:',
    telemetryAVal: '{"role":"viewer","role":"admin"} (duplicate key)',
    telemetryBKey: 'WAF / GATEWAY:',
    telemetryBVal: 'First-key parser reads role="viewer" -> PASS (200)',
    telemetryCKey: 'APP BACKEND:',
    telemetryCVal: 'Last-key json.loads() reads role="admin"',
    telemetryDKey: 'AUTHZ CHECK:',
    telemetryDVal: 'Mass Assignment escalates user to admin role',
    verdictLabel: 'BYPASSED — Parser Differential Defeats Edge WAF',
    assurancePct: 16,
    stages: [
      {
        title: '1. Polyglot JSON',
        subtitle: 'Duplicate "role" key',
        detailLine1: 'RFC 8259 leaves dup',
        detailLine2: 'keys ambiguous',
        tone: 'warn',
      },
      {
        title: '2. Edge WAF',
        subtitle: 'First-wins / regex',
        detailLine1: 'Sees "role":"viewer"',
        detailLine2: 'and forwards raw bytes',
        tone: 'accent',
      },
      {
        title: '3. Origin Parser',
        subtitle: 'Last-wins dictionary',
        detailLine1: 'Overwrites role="admin"',
        detailLine2: 'inside ORM model DTO',
        tone: 'danger',
      },
      {
        title: '4. PrivEsc',
        subtitle: 'Admin role persisted',
        detailLine1: 'Signature WAF blind',
        detailLine2: 'to semantic drift',
        tone: 'danger',
      },
    ],
    stepSummaries: [
      'Inspect the multi-hop API path: an edge Web Application Firewall (WAF) inspects JSON payloads before forwarding to a Python/Node backend that binds JSON attributes to a User profile. Predict what happens with duplicate keys.',
      'Edge inspection: the WAF’s streaming JSON inspector (or regex rule) reads the first occurrence ("role": "viewer"), sees no privileged keyword or SQL pattern, and forwards the raw body untouched.',
      'Backend re-parsing: Python’s json.loads() or JS JSON.parse() overwrites duplicate object keys in insertion order, binding role="admin" into the ORM update model (Mass Assignment).',
      'Explanation — WAF Bypassed: signature WAFs and mismatched parsers disagree on RFC 8259 edge cases. Strict OpenAPI schema gateways that re-serialize canonical DTOs and reject duplicate keys eliminate the differential.',
    ],
    verdictDetail:
      'Whenever an edge filter and an origin parser disagree on duplicate keys, URL authority syntax, or Unicode escapes, attackers smuggle privileged values past the filter. Validate once into a canonical typed DTO and forbid extra properties.',
  },
  'bola-mass-assign': {
    id: 'bola-mass-assign',
    mode: 'race-authz',
    shortLabel: '3. BOLA + Mass Assign',
    title: 'Broken Object Level Authorization (BOLA) + Unscoped Patch Binding',
    specTag: 'OWASP API1 & API3 · AuthN != Object-Scoped AuthZ',
    truth: 'exploited',
    telemetryAKey: 'CALLER IDENTITY:',
    telemetryAVal: 'user_id=42 (valid OAuth / JWT bearer token)',
    telemetryBKey: 'TARGET OBJECT:',
    telemetryBVal: 'PATCH /api/v1/invoices/1089 (owner_id=99)',
    telemetryCKey: 'OBJECT CHECK:',
    telemetryCVal: 'Missing WHERE owner_id = caller.sub predicate',
    telemetryDKey: 'FIELD BINDING:',
    telemetryDVal: 'Raw req.body overwrites discount_pct=100',
    verdictLabel: 'EXPLOITED — Cross-Tenant Tampering via BOLA',
    assurancePct: 14,
    stages: [
      {
        title: '1. Valid Token',
        subtitle: 'JWT sub = user_42',
        detailLine1: 'Passes JWT signature',
        detailLine2: 'and role="user" check',
        tone: 'ok',
      },
      {
        title: '2. ID Swapped',
        subtitle: 'invoice_id = 1089',
        detailLine1: 'Endpoint trusts URL ID',
        detailLine2: 'without owner check',
        tone: 'warn',
      },
      {
        title: '3. Extra Fields',
        subtitle: '{"discount_pct": 100}',
        detailLine1: 'ORM binds unallowlisted',
        detailLine2: 'request body fields',
        tone: 'danger',
      },
      {
        title: '4. Tenant Breach',
        subtitle: 'Mutates user_99 row',
        detailLine1: 'Cross-tenant write',
        detailLine2: 'succeeds (200 OK)',
        tone: 'danger',
      },
    ],
    stepSummaries: [
      'Inspect the REST handler: middleware verifies the caller’s JWT signature and role ("customer"), then runs Invoice.findById(req.params.id).update(req.body). Predict what happens when user_42 requests invoice 1089 owned by user_99.',
      'Authentication succeeds: JWT verification proves the caller is user_42, but role-based middleware cannot see whether invoice 1089 belongs to user_42.',
      'Missing object predicate + Mass Assignment: the query omits AND tenant_id = req.auth.tenant_id and blindly merges req.body fields like status="paid" or discount_pct=100.',
      'Explanation — Exploited: BOLA (API1) and Mass Assignment (API3) require binding every object query to the authenticated principal (or centralized ReBAC/OPA policy) and mapping inputs through an explicit field allowlist DTO.',
    ],
    verdictDetail:
      'Role checks alone never stop BOLA/IDOR. Every data-access query must enforce object ownership or relationship checks against the verified principal, and mutations must bind only explicitly allowlisted DTO fields.',
  },
  'h2-single-packet-race': {
    id: 'h2-single-packet-race',
    mode: 'race-authz',
    shortLabel: '4. H2 Single-Packet Race',
    title: 'HTTP/2 Single-Packet TOCTOU Double-Spend Defeating App-Level Mutex',
    specTag: 'Kettle (2023) · 20 H2 Streams in 1 TCP Packet (<0.4 ms Skew)',
    truth: 'exploited',
    telemetryAKey: 'WIRE ARRIVAL:',
    telemetryAVal: '20 multiplexed H2 POST /redeem in 1 TCP segment',
    telemetryBKey: 'CHECK WINDOW:',
    telemetryBVal: '8 threads read used=false (READ COMMITTED)',
    telemetryCKey: 'POD MUTEX:',
    telemetryCVal: 'In-memory lock bypassed across 4 API pods',
    telemetryDKey: 'DB STATE:',
    telemetryDVal: '8x $50 credits issued for 1 single-use coupon',
    verdictLabel: 'DOUBLE-SPENT — TOCTOU Race Window Triggered',
    assurancePct: 12,
    stages: [
      {
        title: '1. H2 Pre-Stage',
        subtitle: '20 frames, no END',
        detailLine1: 'Server buffers 20',
        detailLine2: 'incomplete H2 streams',
        tone: 'accent',
      },
      {
        title: '2. 1-Packet Flush',
        subtitle: '20x END_STREAM flag',
        detailLine1: 'All land in 1 TCP pkt',
        detailLine2: '(<0.4 ms jitter)',
        tone: 'warn',
      },
      {
        title: '3. Parallel Check',
        subtitle: 'SELECT used FROM DB',
        detailLine1: '8 workers read',
        detailLine2: 'used=false together',
        tone: 'danger',
      },
      {
        title: '4. Over-Credit',
        subtitle: '8x balance += $50',
        detailLine1: 'In-pod mutex useless',
        detailLine2: 'across API replicas',
        tone: 'danger',
      },
    ],
    stepSummaries: [
      'Inspect the coupon redemption endpoint: it checks SELECT used FROM coupons WHERE code=$1, credits the wallet if false, then sets used=true—protected only by an in-process mutex. Predict what happens under an HTTP/2 Single-Packet Attack.',
      'Single-packet alignment: the attacker pre-sends 20 HTTP/2 POST /redeem requests holding back the final DATA frame, then flushes all 20 final frames in one TCP packet—collapsing network jitter to sub-millisecond skew.',
      'Time-of-Check to Time-of-Use (TOCTOU) collapse: requests hit multiple backend pods (or async workers) under default READ COMMITTED isolation; 8 workers read used=false before any commits used=true.',
      'Explanation — Double-Spend: per-process locks cannot coordinate multi-replica pods, and naive SELECT-then-UPDATE leaks under concurrent bursts. Only an atomic conditional UPDATE ... WHERE used=false RETURNING id or unique idempotency constraint stops the race.',
    ],
    verdictDetail:
      'HTTP/2 Single-Packet Attacks eliminate internet jitter, exposing sub-millisecond TOCTOU windows. Enforce invariants atomically inside the database (conditional UPDATE with affected-row check, SELECT ... FOR UPDATE, or UNIQUE idempotency keys).',
  },
  'atomic-db-and-schema': {
    id: 'atomic-db-and-schema',
    mode: 'race-authz',
    shortLabel: '5. Hardened API + Atomic DB',
    title: 'Hardened Stack: OpenAPI Strict DTO + Tenant Predicate + Atomic SQL',
    specTag: 'CodeQL/Semgrep Gate · JSON Schema strict + Atomic UPDATE',
    truth: 'blocked-hardened',
    telemetryAKey: 'SCHEMA GATEWAY:',
    telemetryAVal: 'OpenAPI additionalProperties: false (400 on extra)',
    telemetryBKey: 'PARSER / SINK:',
    telemetryBVal: 'No pickle/eval; canonical realpath + safetensors',
    telemetryCKey: 'OBJECT AUTHZ:',
    telemetryCVal: 'tenant_id = jwt.tid AND owner_id = jwt.sub',
    telemetryDKey: 'RACE CONTROL:',
    telemetryDVal: '1st UPDATE claims row; 19 others get 0 rows (409)',
    verdictLabel: 'BLOCKED — Structural Allowlist & Atomic Invariant Held',
    assurancePct: 99,
    stages: [
      {
        title: '1. Schema DTO',
        subtitle: 'extra="forbid" / strict',
        detailLine1: 'Rejects __proto__, dup',
        detailLine2: 'keys & extra fields',
        tone: 'ok',
      },
      {
        title: '2. Typed AuthZ',
        subtitle: 'Object + Tenant Scoped',
        detailLine1: 'Binds query predicate',
        detailLine2: 'to verified JWT sub',
        tone: 'ok',
      },
      {
        title: '3. Atomic SQL',
        subtitle: 'WHERE used = false',
        detailLine1: 'Row lock serializes',
        detailLine2: '20 H2 streams in DB',
        tone: 'ok',
      },
      {
        title: '4. 1x OK / 19x 409',
        subtitle: 'Zero Double-Spend',
        detailLine1: 'Semgrep / CodeQL CI',
        detailLine2: 'blocks sink regressions',
        tone: 'ok',
      },
    ],
    stepSummaries: [
      'Inspect the hardened architecture: strict OpenAPI schema validation rejects unknown/duplicate keys, object queries bind tenant/owner predicates, and coupon redemption uses an atomic conditional UPDATE with rowCount === 1.',
      'Gateway & parser defense: duplicate JSON keys, __proto__ payloads, and unallowlisted Mass Assignment fields fail closed with HTTP 400 before touching application models.',
      'Database serialization under H2 burst: even when 20 HTTP/2 requests arrive in one TCP packet, PostgreSQL acquires a row-level write lock on the target coupon; the first transaction flips used=true and the remaining 19 match 0 rows (HTTP 409 Conflict).',
      'Explanation — Hardened Stack Held: structural schema allowlists defeat parser differentials and deserialization sinks, object-scoped predicates eliminate BOLA, and atomic DB invariants + Semgrep/CodeQL CI gates close race and taint regressions.',
    ],
    verdictDetail:
      'True API resilience pairs canonical schema parsing (eliminating polyglot/deserialization sinks), principal-bound object authorization, and database-enforced atomic invariants verified continuously by Semgrep/CodeQL taint CI gates.',
  },
};

const STEP_LABELS = [
  'Step 1 · Boundary & Input',
  'Step 2 · Parse / Dispatch',
  'Step 3 · Sink / State Check',
  'Step 4 · Verdict & Audit',
] as const;

const PREDICTION_OPTIONS: Array<{ id: PredictionChoice; label: string }> = [
  { id: 'exploited', label: 'Exploited / Bypassed' },
  { id: 'blocked-hardened', label: 'Blocked by Structural Guard' },
];

export function ApiDeserAndRaceLab() {
  const { reducedMotion } = useSlidePlayback();
  const [mode, setMode] = useState<LabMode>('deser-parser');
  const [presetId, setPresetId] = useState<PresetId>('pickle-proto-gadget');
  const [step, setStep] = useState<number>(0); // Strictly Step 0 for POE
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const scenario = SCENARIOS[presetId];

  const switchMode = (nextMode: LabMode) => {
    setMode(nextMode);
    setPresetId(nextMode === 'deser-parser' ? 'pickle-proto-gadget' : 'bola-mass-assign');
    setStep(0);
    setPrediction(null);
  };

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.api-lab-node',
        { opacity: 0.55, scale: 0.97 },
        { opacity: 1, scale: 1, duration: 0.25, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, mode, reducedMotion] }
  );

  const showStage2 = step >= 1;
  const showStage3 = step >= 2;
  const showVerdict = step >= 3;
  const isSuccess = scenario.truth === 'blocked-hardened';

  const toneColors = (tone: StageNode['tone'], active: boolean) => {
    if (!active) {
      return { fill: 'var(--bg-subtle)', stroke: 'var(--border-strong)', text: 'var(--text-secondary)' };
    }
    switch (tone) {
      case 'danger':
        return { fill: 'var(--danger-soft)', stroke: 'var(--danger)', text: 'var(--danger)' };
      case 'warn':
        return { fill: 'var(--warn-soft)', stroke: 'var(--warn)', text: 'var(--warn)' };
      case 'ok':
        return { fill: 'var(--ok-soft)', stroke: 'var(--ok)', text: 'var(--ok)' };
      case 'accent':
        return { fill: 'var(--accent-soft)', stroke: 'var(--accent)', text: 'var(--accent)' };
      default:
        return { fill: 'var(--bg-elevated)', stroke: 'var(--border-strong)', text: 'var(--text)' };
    }
  };

  const modeScenarios = (Object.keys(SCENARIOS) as PresetId[]).filter(
    (id) => SCENARIOS[id].mode === mode
  );

  // Equal 190px cards with 16px gaps and 16px side margins: 16 + 190*4 + 16*3 + 16 = 840
  const boxX = [16, 222, 428, 634];
  const boxW = 190;
  const predictionMatched = prediction !== null && prediction === scenario.truth;
  const bannerClass = !showVerdict ? '' : isSuccess ? 'lab-banner--ok' : 'lab-banner--danger';

  return (
    <CustomLab
      title="API Deserialization, Parser Differential & H2 Race Simulator"
      badge="Ch 7 · Predict–Observe–Explain Lab"
      actions={
        <>
          <button
            type="button"
            className="step-btn"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
          >
            <ChevronLeft size={14} /> Prev
          </button>
          <span className="slide-counter">
            {step + 1} / {STEP_LABELS.length}
          </span>
          <button
            type="button"
            className="step-btn primary"
            disabled={step === STEP_LABELS.length - 1}
            onClick={() => setStep((s) => Math.min(STEP_LABELS.length - 1, s + 1))}
          >
            Next <ChevronRight size={14} />
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setStep(0);
              setPrediction(null);
            }}
            title="Reset to Step 1"
          >
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
          <div className="step-pills">
            <button
              type="button"
              className={`step-pill ${mode === 'deser-parser' ? 'active' : ''}`}
              onClick={() => switchMode('deser-parser')}
            >
              <ShieldAlert size={13} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 4 }} />
              Mode A · Deserialization &amp; Parsers
            </button>
            <button
              type="button"
              className={`step-pill ${mode === 'race-authz' ? 'active' : ''}`}
              onClick={() => switchMode('race-authz')}
            >
              <Lock size={13} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 4 }} />
              Mode B · BOLA &amp; H2 TOCTOU Races
            </button>
          </div>

          <div className="step-pills">
            {modeScenarios.map((id) => (
              <button
                key={id}
                type="button"
                className={`step-btn ${presetId === id ? 'active' : ''}`}
                onClick={() => selectPreset(id)}
              >
                {SCENARIOS[id].shortLabel}
              </button>
            ))}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
          <div className="step-pills">
            {STEP_LABELS.map((lbl, idx) => (
              <button
                key={lbl}
                type="button"
                className={`step-pill ${step === idx ? 'active' : ''}`}
                onClick={() => setStep(idx)}
              >
                {lbl}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
            <span
              className="mono"
              style={{
                fontSize: '0.73rem',
                color: 'var(--text-muted)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
              }}
            >
              <HelpCircle size={13} /> Predict:
            </span>
            {PREDICTION_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`step-btn ${prediction === opt.id ? 'active' : ''}`}
                onClick={() => setPrediction(opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="panel-box" style={{ padding: '0.65rem 0.75rem' }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '0.4rem',
              marginBottom: '0.4rem',
              fontSize: '0.78rem',
            }}
          >
            <strong className="mono" style={{ color: 'var(--text)' }}>
              {scenario.title}
            </strong>
            <span className="mono" style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>
              {scenario.specTag}
            </span>
          </div>

          <svg
            viewBox="0 0 840 326"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
            role="img"
            aria-label={`Interactive API security trace for ${scenario.title}`}
          >
            <defs>
              <marker id="api-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
              <marker id="api-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
              </marker>
              <marker id="api-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
              </marker>
            </defs>

            <rect
              x="6"
              y="6"
              width="828"
              height="314"
              rx="10"
              fill="var(--bg-elevated)"
              stroke="var(--border)"
            />

            {scenario.stages.map((stage, idx) => {
              const x = boxX[idx];
              const active =
                idx === 0 ||
                (idx === 1 && showStage2) ||
                (idx === 2 && showStage3) ||
                (idx === 3 && showVerdict);
              const colors = toneColors(stage.tone, active);
              return (
                <g key={stage.title} className="api-lab-node">
                  <rect
                    x={x}
                    y="22"
                    width={boxW}
                    height="130"
                    rx="8"
                    fill={colors.fill}
                    stroke={colors.stroke}
                    strokeWidth={active ? '1.9' : '1.2'}
                  />
                  <text x={x + boxW / 2} y="46" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--text)">
                    {stage.title}
                  </text>
                  <text
                    x={x + boxW / 2}
                    y="67"
                    textAnchor="middle"
                    fontSize="8.8"
                    fontWeight="650"
                    fontFamily="var(--font-mono)"
                    fill={colors.text}
                  >
                    {stage.subtitle}
                  </text>
                  <rect
                    x={x + 12}
                    y="82"
                    width={boxW - 24}
                    height="56"
                    rx="5"
                    fill="var(--bg-elevated)"
                    stroke="var(--border)"
                  />
                  <text x={x + boxW / 2} y="106" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
                    {stage.detailLine1}
                  </text>
                  <text x={x + boxW / 2} y="122" textAnchor="middle" fontSize="8.9" fill="var(--text-secondary)">
                    {stage.detailLine2}
                  </text>
                </g>
              );
            })}

            {showStage2 && (
              <line
                x1={boxX[0] + boxW}
                y1="87"
                x2={boxX[1] - 2}
                y2="87"
                stroke={scenario.stages[1].tone === 'danger' ? 'var(--danger)' : isSuccess ? 'var(--ok)' : 'var(--accent)'}
                strokeWidth="2.2"
                markerEnd={
                  scenario.stages[1].tone === 'danger'
                    ? 'url(#api-arr-danger)'
                    : isSuccess
                      ? 'url(#api-arr-ok)'
                      : 'url(#api-arr-accent)'
                }
                className="api-lab-node"
              />
            )}
            {showStage3 && (
              <line
                x1={boxX[1] + boxW}
                y1="87"
                x2={boxX[2] - 2}
                y2="87"
                stroke={isSuccess ? 'var(--ok)' : 'var(--danger)'}
                strokeWidth="2.2"
                markerEnd={isSuccess ? 'url(#api-arr-ok)' : 'url(#api-arr-danger)'}
                className="api-lab-node"
              />
            )}
            {showVerdict && (
              <line
                x1={boxX[2] + boxW}
                y1="87"
                x2={boxX[3] - 2}
                y2="87"
                stroke={isSuccess ? 'var(--ok)' : 'var(--danger)'}
                strokeWidth="2.2"
                markerEnd={isSuccess ? 'url(#api-arr-ok)' : 'url(#api-arr-danger)'}
                className="api-lab-node"
              />
            )}

            {/* Full-width 4-row telemetry box: generous horizontal room eliminates any clipping */}
            <rect
              x="16"
              y="168"
              width="808"
              height="140"
              rx="8"
              fill="var(--bg-subtle)"
              stroke="var(--border-strong)"
            />

            <text x="32" y="191" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {scenario.telemetryAKey}
            </text>
            <text x="166" y="191" fontSize="9.5" fontWeight="600" fontFamily="var(--font-mono)" fill="var(--text)">
              {scenario.telemetryAVal}
            </text>

            <text x="32" y="212" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {scenario.telemetryBKey}
            </text>
            <text
              x="166"
              y="212"
              fontSize="9.5"
              fontFamily="var(--font-mono)"
              fill={showStage2 ? (isSuccess ? 'var(--ok)' : 'var(--warn)') : 'var(--text-muted)'}
            >
              {showStage2 ? scenario.telemetryBVal : 'Advance to Step 2 to inspect parse / dispatch'}
            </text>

            <text x="32" y="233" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {scenario.telemetryCKey}
            </text>
            <text
              x="166"
              y="233"
              fontSize="9.5"
              fontFamily="var(--font-mono)"
              fill={showStage3 ? (isSuccess ? 'var(--ok)' : 'var(--danger)') : 'var(--text-muted)'}
            >
              {showStage3 ? scenario.telemetryCVal : 'Advance to Step 3 to inspect sanitizer / object check'}
            </text>

            <text x="32" y="254" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {scenario.telemetryDKey}
            </text>
            <text
              x="166"
              y="254"
              fontSize="9.5"
              fontWeight="650"
              fontFamily="var(--font-mono)"
              fill={showVerdict ? (isSuccess ? 'var(--ok)' : 'var(--danger)') : 'var(--text-muted)'}
            >
              {showVerdict ? scenario.telemetryDVal : 'Advance to Step 4 to inspect final impact'}
            </text>

            <text x="32" y="276" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              VERDICT:
            </text>
            <text
              x="166"
              y="276"
              fontSize="9.8"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill={!showVerdict ? 'var(--text-muted)' : isSuccess ? 'var(--ok)' : 'var(--danger)'}
            >
              {showVerdict ? scenario.verdictLabel : 'Pick a prediction above, then step forward to verify'}
            </text>

            <rect x="32" y="288" width="776" height="8" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
            {showVerdict && (
              <rect
                x="32"
                y="288"
                width={Math.max(18, (scenario.assurancePct / 100) * 776)}
                height="8"
                rx="4"
                fill={isSuccess ? 'var(--ok)' : 'var(--danger)'}
                className="api-lab-node"
              />
            )}
          </svg>
        </div>

        <div className={`state-step-summary ${bannerClass}`}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
            {showVerdict && isSuccess ? (
              <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
            ) : showVerdict ? (
              <AlertTriangle size={17} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
            ) : (
              <ShieldCheck size={17} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
            )}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', fontSize: '0.84rem' }}>
              <div>
                <strong>{STEP_LABELS[step]}:</strong> {scenario.stepSummaries[step]}
              </div>
              {showVerdict && (
                <div style={{ color: 'var(--text-secondary)' }}>
                  <strong>Explanation:</strong> {scenario.verdictDetail}
                  {prediction !== null && (
                    <span className="mono" style={{ marginLeft: '0.5rem', fontWeight: 700 }}>
                      {predictionMatched
                        ? '· Your prediction matched!'
                        : `· You predicted "${PREDICTION_OPTIONS.find((o) => o.id === prediction)?.label}".`}
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
