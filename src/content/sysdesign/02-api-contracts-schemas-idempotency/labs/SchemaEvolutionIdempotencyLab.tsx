import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  RotateCcw,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type PresetId =
  | 'expand-contract-safe'
  | 'unsafe-rename-notnull'
  | 'idempotency-retry-race'
  | 'dual-write-vs-outbox';

type PredictionChoice = 'safe-zero-downtime' | 'in-flight-conflict' | 'silent-corruption';

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  family: 'ddl' | 'workflow';
  subtitle: string;
  predictPrompt: string;
  truth: PredictionChoice;
  stepSummaries: [string, string, string, string];
  verdictDetail: string;
}

const PRESETS: Record<PresetId, LabPreset> = {
  'expand-contract-safe': {
    id: 'expand-contract-safe',
    shortLabel: '1. Expand–Contract (Safe)',
    title: 'Expand–Contract Column Migration: phone → phone_e164',
    family: 'ddl',
    subtitle: 'Rolling deploy with App v1 (reads/writes phone) and App v2 (reads/writes phone_e164) running side-by-side',
    predictPrompt:
      'What happens during a 4-phase Expand–Contract Data Definition Language (DDL) rollout while App v1 and App v2 overlap?',
    truth: 'safe-zero-downtime',
    stepSummaries: [
      'App v1 pods serve live traffic using users.phone. Lock in your prediction above before stepping through the 4-phase rollout.',
      'Phase 1–2 (Expand + Dual-Write): Add nullable phone_e164 (metadata-only lock), deploy dual-writing code/trigger, and backfill older rows in throttled 1,000-row batches.',
      'Phase 3 (Switch Reads + Validate): App v2 reads phone_e164 and writes both columns. NOT VALID check constraint validates asynchronously without blocking reads or writes.',
      'Phase 4 (Contract): Once App v1 pods drain to 0%, drop legacy column phone. Zero failed queries and zero table-rewrite downtime!',
    ],
    verdictDetail:
      'Zero-downtime invariant held: at every instant, both App v1 and App v2 saw a backward- and forward-compatible table schema.',
  },
  'unsafe-rename-notnull': {
    id: 'unsafe-rename-notnull',
    shortLabel: '2. Unsafe Single-Step DDL',
    title: 'Single-Step RENAME COLUMN + NOT NULL Without Expand–Contract',
    family: 'ddl',
    subtitle: 'Running ALTER TABLE users RENAME COLUMN phone TO phone_e164 while App v1 instances are still live',
    predictPrompt:
      'App v1 pods are mid-rollout while an engineer runs a single-step RENAME COLUMN + strict NOT NULL. What happens to live traffic?',
    truth: 'silent-corruption',
    stepSummaries: [
      'Inspect the mixed App v1 / v2 fleet above and lock in your prediction before executing the single-step DDL.',
      'Lock Acquisition: ALTER TABLE acquires ACCESS EXCLUSIVE lock, queuing behind long-running analytics queries and stalling all OLTP reads/writes.',
      'Rolling Deploy Skew: Once committed, surviving App v1 pods execute SELECT phone ... and immediately fail with column "phone" does not exist (500 Internal Server Error).',
      'Outage Confirmed: If App v2 deploys BEFORE the DDL, v2 fails; if DDL runs BEFORE v1 drains, v1 fails. Single-step breaking DDL has zero safe deployment order!',
    ],
    verdictDetail:
      'Breaking DDL creates an unresolvable version skew deadlock between App v1 and App v2 plus table-lock stalls.',
  },
  'idempotency-retry-race': {
    id: 'idempotency-retry-race',
    shortLabel: '3. Idempotency-Key Retry Race',
    title: 'Stripe-Style Idempotency-Key Under Concurrent Timeout Retries',
    family: 'workflow',
    subtitle: 'Client times out at 2000 ms and retries POST /v1/charges with the same Idempotency-Key while Request 1 is still IN_PROGRESS',
    predictPrompt:
      'Request 1 holds status = IN_PROGRESS while Retry 2 arrives with the same Idempotency-Key. How should the state machine respond?',
    truth: 'in-flight-conflict',
    stepSummaries: [
      'Request 1 acquires an atomic lease (status = IN_PROGRESS, request_hash = H1) and begins charging the card processor. Commit a prediction above before stepping.',
      'Concurrent Conflict Guard: Retry 2 runs INSERT ... ON CONFLICT DO NOTHING and sees an active IN_PROGRESS lease! Server immediately rejects Retry 2 with 409 Conflict + Retry-After.',
      'Completion & Replay: Request 1 finishes charging $50, atomically updates status = COMPLETED with cached 200 JSON body. Retry 3 arrives 4 s later and receives the cached 200 response.',
      'Zero Double-Charge: Concurrent in-flight retries hit 409 Conflict (never spawning a second charge), mismatched payloads hit 422, and post-commit retries replay identically.',
    ],
    verdictDetail:
      'State machine guarantees at-most-once side effect execution across both concurrent race retries (409) and post-commit retries (cached 200).',
  },
  'dual-write-vs-outbox': {
    id: 'dual-write-vs-outbox',
    shortLabel: '4. Dual-Write vs. Outbox CDC',
    title: 'Naive Dual-Write Crash vs. Transactional Outbox + Debezium CDC',
    family: 'workflow',
    subtitle: 'Order service must commit an order row in PostgreSQL AND publish OrderCreated to Kafka reliably',
    predictPrompt:
      'If the Order pod crashes right after DB COMMIT, what happens under Transactional Outbox + WAL CDC (vs. naive Dual-Write)?',
    truth: 'safe-zero-downtime',
    stepSummaries: [
      'Compare naive Dual-Write vs. Transactional Outbox + Write-Ahead Log (WAL) Change Data Capture (CDC). Commit your prediction above (and toggle the crash simulation to compare).',
      'Naive Dual-Write Hazard: Pod commits orders row in Postgres, then crashes before Kafka ack -> Order exists in DB, but billing/email downstream never receives OrderCreated (silent data loss)!',
      'Transactional Outbox Fix: Same ACID transaction inserts into orders AND outbox_events. Debezium tails PostgreSQL WAL (pgoutput) and publishes to Kafka even if the app pod dies immediately.',
      'At-Least-Once + Consumer Dedup: If Debezium restarts before committing its WAL offset, it replays the event; downstream consumer INSERT ... ON CONFLICT DO NOTHING on processed_events achieves effectively-once state.',
    ],
    verdictDetail:
      'Atomic DB+Outbox commit eliminates dual-write split-brain; WAL tailing + consumer deduplication guarantees durable end-to-end delivery.',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Execute Concurrent Flow',
  '3. Fault / Skew Injection',
  '4. Invariant & Verdict',
] as const;

const PREDICTION_OPTIONS: Array<{ id: PredictionChoice; label: string }> = [
  { id: 'safe-zero-downtime', label: 'Safe / Zero Data Loss' },
  { id: 'in-flight-conflict', label: '409 Guard → Safe Replay' },
  { id: 'silent-corruption', label: '500 Outage / Split-Brain' },
];

export function SchemaEvolutionIdempotencyLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('expand-contract-safe');
  const [step, setStep] = useState<number>(0); // Must initialize at Step 0 for POE
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);
  const [showDualWriteFailure, setShowDualWriteFailure] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
    setShowDualWriteFailure(false);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.sysd-lab-anim',
        { opacity: 0.58, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, showDualWriteFailure, reducedMotion] }
  );

  const isVerdict = step >= 3;
  const predictionMatched = prediction !== null && prediction === preset.truth;

  const bannerClass = !isVerdict
    ? ''
    : preset.truth === 'silent-corruption'
    ? 'lab-banner--danger'
    : preset.truth === 'in-flight-conflict'
    ? 'lab-banner--warn'
    : 'lab-banner--ok';

  // Compute dynamic state values for DDL family
  const renderDdlSvg = () => {
    const isSafe = presetId === 'expand-contract-safe';
    const v1Ok = isSafe ? true : step < 2;
    const v2Ok = isSafe ? step >= 1 : step >= 2;
    const lockMode = isSafe
      ? step === 0
        ? 'NONE'
        : step === 1
        ? 'BRIEF METADATA LOCK (ms)'
        : 'SHARE UPDATE EXCLUSIVE (non-blocking)'
      : step >= 1
      ? 'ACCESS EXCLUSIVE (BLOCKS ALL R/W)'
      : 'NONE';

    const dbCols = isSafe
      ? step === 0
        ? 'id | phone (NOT NULL)'
        : step < 3
        ? 'id | phone | phone_e164 (NULLABLE)'
        : 'id | phone_e164 (NOT NULL VALIDATED)'
      : step < 2
      ? 'id | phone (NOT NULL)'
      : 'id | phone_e164 (RENAMED + LOCKED)';

    return (
      <svg
        viewBox="0 0 840 306"
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
        role="img"
        aria-label={`Schema migration simulation for ${preset.title}`}
      >
        <defs>
          <marker id="lab-ddl-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
          </marker>
          <marker id="lab-ddl-bad" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
          </marker>
          <marker id="lab-ddl-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
          </marker>
        </defs>

        {/* App v1 Pod */}
        <g className="sysd-lab-anim">
          <rect
            x="24"
            y="20"
            width="230"
            height="68"
            rx="8"
            fill={v1Ok ? 'var(--accent-soft)' : 'var(--danger-soft)'}
            stroke={v1Ok ? 'var(--accent)' : 'var(--danger)'}
            strokeWidth="1.8"
          />
          <text x="139" y="43" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            App v1 Pods ({isSafe && step === 3 ? '0% drained' : 'live'})
          </text>
          <text x="139" y="61" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            SELECT/INSERT (phone)
          </text>
          <text
            x="139"
            y="78"
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="700"
            fill={v1Ok ? 'var(--ok)' : 'var(--danger)'}
          >
            {v1Ok ? 'HTTP 200 OK' : 'HTTP 500: column "phone" missing!'}
          </text>
        </g>

        {/* App v2 Pod */}
        <g className="sysd-lab-anim">
          <rect
            x="586"
            y="20"
            width="230"
            height="68"
            rx="8"
            fill={!isSafe && step === 1 ? 'var(--danger-soft)' : v2Ok ? 'var(--ok-soft)' : 'var(--bg-subtle)'}
            stroke={!isSafe && step === 1 ? 'var(--danger)' : v2Ok ? 'var(--ok)' : 'var(--border-strong)'}
            strokeWidth="1.8"
          />
          <text x="701" y="43" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            App v2 Pods ({step === 0 ? 'canary idle' : 'rolling out'})
          </text>
          <text x="701" y="61" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {isSafe && step < 3 ? 'Dual-Write (phone, phone_e164)' : 'SELECT/INSERT (phone_e164)'}
          </text>
          <text
            x="701"
            y="78"
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="700"
            fill={!isSafe && step === 1 ? 'var(--danger)' : v2Ok ? 'var(--ok)' : 'var(--text-muted)'}
          >
            {step === 0 ? 'Waiting for Expand DDL' : !isSafe && step === 1 ? 'STALLED ON DB LOCK' : 'HTTP 200 OK'}
          </text>
        </g>

        {/* Connectors from v1 / v2 to DB */}
        <line
          x1="139"
          y1="88"
          x2="288"
          y2="148"
          stroke={v1Ok ? 'var(--ok)' : 'var(--danger)'}
          strokeWidth="2"
          markerEnd={v1Ok ? 'url(#lab-ddl-ok)' : 'url(#lab-ddl-bad)'}
        />
        <line
          x1="701"
          y1="88"
          x2="552"
          y2="148"
          stroke={v2Ok ? 'var(--ok)' : 'var(--text-muted)'}
          strokeWidth="2"
          strokeDasharray={step === 0 ? '4 3' : undefined}
          markerEnd={v2Ok ? 'url(#lab-ddl-ok)' : 'url(#lab-ddl-muted)'}
        />

        {/* Edge-label pills positioned cleanly inside the vertical gap (y=104..126), clear of y=88 and y=148 */}
        <rect x="64" y="105" width="166" height="21" rx="5" fill="var(--bg-elevated)" stroke={v1Ok ? 'var(--ok-border)' : 'var(--danger-border)'} />
        <text x="147" y="119" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill={v1Ok ? 'var(--ok)' : 'var(--danger)'}>
          {v1Ok ? 'v1 R/W phone ✓' : 'v1 R/W FAILS ✗'}
        </text>

        <rect x="610" y="105" width="166" height="21" rx="5" fill="var(--bg-elevated)" stroke={v2Ok ? 'var(--ok-border)' : 'var(--border-strong)'} />
        <text x="693" y="119" textAnchor="middle" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill={v2Ok ? 'var(--ok)' : 'var(--text-muted)'}>
          {step === 0 ? 'v2 standby' : isSafe && step < 3 ? 'v2 dual-write ✓' : v2Ok ? 'v2 phone_e164 ✓' : 'blocked'}
        </text>

        {/* PostgreSQL Database Table Box */}
        <g className="sysd-lab-anim">
          <rect
            x="170"
            y="148"
            width="500"
            height="92"
            rx="10"
            fill="var(--bg-elevated)"
            stroke={!isSafe && step >= 1 ? 'var(--danger)' : 'var(--accent)'}
            strokeWidth="2"
          />
          <text x="420" y="171" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">
            PostgreSQL Table: public.users
          </text>
          <text x="420" y="193" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
            {dbCols}
          </text>
          <text x="420" y="213" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {isSafe
              ? step === 1
                ? 'Backfill worker: UPDATE users SET phone_e164=normalize(phone) LIMIT 1000'
                : step === 2
                ? 'ADD CONSTRAINT chk_e164 CHECK (phone_e164 IS NOT NULL) NOT VALID → VALIDATE'
                : step === 3
                ? 'Contract complete: ALTER TABLE users DROP COLUMN phone'
                : 'Baseline table before Expand DDL'
              : step >= 1
              ? 'ALTER TABLE users RENAME COLUMN phone TO phone_e164; (Table Lock!)'
              : 'Baseline table before destructive rename'}
          </text>
          <text x="420" y="231" textAnchor="middle" fontSize="9.3" fontWeight="700" fill={!isSafe && step >= 1 ? 'var(--danger)' : 'var(--ok)'}>
            Lock Mode: {lockMode}
          </text>
          <title>
            ACCESS EXCLUSIVE blocks all reads/writes; SHARE UPDATE EXCLUSIVE allows concurrent reads/writes during validation.
          </title>
        </g>

        {/* Bottom Invariant Readout */}
        <rect
          x="24"
          y="254"
          width="792"
          height="40"
          rx="8"
          fill={!isSafe && step >= 1 ? 'var(--danger-soft)' : 'var(--ok-soft)'}
          stroke={!isSafe && step >= 1 ? 'var(--danger-border)' : 'var(--ok-border)'}
        />
        <text
          x="420"
          y="278"
          textAnchor="middle"
          fontSize="10.2"
          fontWeight="700"
          fontFamily="var(--font-mono)"
          fill={!isSafe && step >= 1 ? 'var(--danger)' : 'var(--ok)'}
        >
          {isSafe
            ? `Phase ${step + 1}/4: Both App v1 and App v2 remain compatible · Active Queries Blocked = 0`
            : step === 0
            ? 'Baseline: App v1 healthy before single-step DDL'
            : `Hazard at Step ${step + 1}: Skew + ACCESS EXCLUSIVE (blocks all R/W) causes 500 errors`}
        </text>
      </svg>
    );
  };

  // Render Workflow SVG (Idempotency-Key OR Dual-Write vs Outbox CDC)
  const renderWorkflowSvg = () => {
    const isIdemp = presetId === 'idempotency-retry-race';

    if (isIdemp) {
      const keyStatus =
        step === 0
          ? 'EMPTY (new key k=9f3a)'
          : step === 1
          ? 'IN_PROGRESS (locked_at=t₀)'
          : 'COMPLETED (http=200 cached)';
      const retry2Result =
        step === 0
          ? 'Waiting for Step 2'
          : step === 1
          ? '409 Conflict + Retry-After: 2s'
          : '200 OK (Cached Replay!)';

      return (
        <svg
          viewBox="0 0 840 310"
          style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
          role="img"
          aria-label="Idempotency-Key state machine under concurrent timeout retry"
        >
          <defs>
            <marker id="lab-idemp-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
            </marker>
            <marker id="lab-idemp-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)" />
            </marker>
          </defs>

          {/* 4 Nodes spaced cleanly at y=74..164 */}
          <g className="sysd-lab-anim">
            <rect x="18" y="74" width="162" height="90" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
            <text x="99" y="98" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
              Client Retries
            </text>
            <text x="99" y="117" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              Key: k=9f3a
            </text>
            <text x="99" y="135" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {step === 0 ? 'Req 1: $50' : step === 1 ? 'Retry 2 (t=2s)' : 'Retry 3 (t=6s)'}
            </text>
            <text x="99" y="153" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--accent)">
              hash = sha256(body)
            </text>
          </g>

          <g className="sysd-lab-anim">
            <rect x="232" y="74" width="166" height="90" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.7" />
            <text x="315" y="98" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
              API Gateway / Lease
            </text>
            <text x="315" y="117" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              INSERT ON CONFLICT
            </text>
            <text x="315" y="135" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill={step === 1 ? 'var(--warn)' : 'var(--ok)'}>
              {step === 1 ? 'Lease busy → 409' : step >= 2 ? 'Hit cache → replay' : 'Acquires lease'}
            </text>
            <text x="315" y="153" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
              Hash mismatch → 422
            </text>
          </g>

          <g className="sysd-lab-anim">
            <rect x="450" y="74" width="166" height="90" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.7" />
            <text x="533" y="98" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
              Postgres Key Table
            </text>
            <text x="533" y="118" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
              {step === 0 ? 'status: NEW' : step === 1 ? 'IN_PROGRESS' : 'COMPLETED'}
            </text>
            <text x="533" y="136" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              {step >= 2 ? 'resp_code: 200' : 'resp_code: NULL'}
            </text>
            <text x="533" y="153" textAnchor="middle" fontSize="9.2" fill="var(--teal)">
              ACID atomic row
            </text>
            <title>ACID: Atomicity, Consistency, Isolation, Durability — all-or-nothing database transaction guarantee.</title>
          </g>

          <g className="sysd-lab-anim">
            <rect x="668" y="74" width="154" height="90" rx="8" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.7" />
            <text x="745" y="98" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
              Card Processor
            </text>
            <text x="745" y="118" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
              Charges = {step === 0 ? '0' : '1'}
            </text>
            <text x="745" y="136" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
              Total debited: {step === 0 ? '$0' : '$50'}
            </text>
            <text x="745" y="153" textAnchor="middle" fontSize="9.2" fill="var(--ok)">
              Never double-charged
            </text>
          </g>

          {/* Connector Lines at y=119 */}
          <line x1="180" y1="119" x2="226" y2="119" stroke={step === 1 ? 'var(--warn)' : 'var(--ok)'} strokeWidth="2" markerEnd={step === 1 ? 'url(#lab-idemp-warn)' : 'url(#lab-idemp-ok)'} />
          <line x1="398" y1="119" x2="444" y2="119" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#lab-idemp-ok)" />
          <line x1="616" y1="119" x2="662" y2="119" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#lab-idemp-ok)" />

          {/* Edge-label pills routed ABOVE (y=42) and BELOW (y=176) connectors, clear of node boxes */}
          <rect x="132" y="40" width="148" height="22" rx="5" fill="var(--bg-elevated)" stroke={step === 1 ? 'var(--warn-border)' : 'var(--ok-border)'} />
          <text x="206" y="54" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill={step === 1 ? 'var(--warn)' : 'var(--ok)'}>
            {step === 1 ? 'Retry 2 → 409' : step >= 2 ? 'Retry 3 → 200' : 'POST + key=9f3a'}
          </text>

          <rect x="348" y="176" width="152" height="22" rx="5" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
          <text x="424" y="190" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            SELECT / UPDATE row
          </text>

          <rect x="568" y="40" width="148" height="22" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
          <text x="642" y="54" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
            {step >= 1 ? '1x charge ($50)' : 'pending charge'}
          </text>

          {/* Bottom live state bar */}
          <rect x="18" y="216" width="804" height="74" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
          <text x="34" y="241" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
            idempotency_keys[9f3a] = {keyStatus}
          </text>
          <text x="34" y="261" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            Retry Behavior: {retry2Result} · recovery_point = {step === 0 ? 'INIT' : step === 1 ? 'CHARGE_PENDING' : 'DONE'}
          </text>
          <text x="34" y="279" fontSize="9.6" fill="var(--ok)" fontWeight="700">
            Invariant: Side-effect count == 1 regardless of client timeout retries or payload-tampering attempts (422).
          </text>
        </svg>
      );
    }

    // Dual-write vs Outbox CDC
    const naiveBroken = showDualWriteFailure || step === 1;
    return (
      <svg
        viewBox="0 0 840 310"
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
        role="img"
        aria-label="Comparison of naive Dual-Write failure versus Transactional Outbox and Debezium Change Data Capture"
      >
        <defs>
          <marker id="lab-cdc-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
          </marker>
          <marker id="lab-cdc-bad" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
          </marker>
        </defs>

        {/* 4 Nodes */}
        <g className="sysd-lab-anim">
          <rect x="18" y="74" width="162" height="90" rx="8" fill={naiveBroken ? 'var(--danger-soft)' : 'var(--accent-soft)'} stroke={naiveBroken ? 'var(--danger)' : 'var(--accent)'} strokeWidth="1.7" />
          <text x="99" y="98" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
            Order Service Pod
          </text>
          <text x="99" y="118" textAnchor="middle" fontSize="9.4" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {naiveBroken ? 'Dual-Write Mode' : 'Single ACID Tx'}
          </text>
          <text x="99" y="136" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill={naiveBroken ? 'var(--danger)' : 'var(--ok)'}>
            {naiveBroken ? 'Crash before Kafka!' : 'Orders + Outbox'}
          </text>
          <text x="99" y="153" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
            {naiveBroken ? 'Split-brain risk' : 'Pod crash is safe'}
          </text>
          <title>
            Split-brain: database and event broker disagree on whether an order exists; ACID: Atomicity, Consistency, Isolation, Durability.
          </title>
        </g>

        <g className="sysd-lab-anim">
          <rect x="232" y="74" width="166" height="90" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.7" />
          <text x="315" y="98" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
            PostgreSQL + WAL
          </text>
          <text x="315" y="118" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
            orders: committed
          </text>
          <text x="315" y="136" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill={naiveBroken ? 'var(--danger)' : 'var(--ok)'}>
            {naiveBroken ? 'outbox: NONE' : 'outbox_events: 1 row'}
          </text>
          <text x="315" y="153" textAnchor="middle" fontSize="8.8" fill="var(--text-muted)">
            WAL (pgoutput decoder)
          </text>
          <title>pgoutput: PostgreSQL built-in logical replication decoder plugin streaming committed Write-Ahead Log (WAL) changes.</title>
        </g>

        <g className="sysd-lab-anim">
          <rect x="450" y="74" width="166" height="90" rx="8" fill={naiveBroken ? 'var(--danger-soft)' : 'var(--ok-soft)'} stroke={naiveBroken ? 'var(--danger)' : 'var(--ok)'} strokeWidth="1.7" />
          <text x="533" y="98" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
            {naiveBroken ? 'Direct Kafka Call' : 'Debezium CDC'}
          </text>
          <text x="533" y="118" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
            {naiveBroken ? 'SKIPPED ON CRASH' : 'Tails WAL stream'}
          </text>
          <text x="533" y="136" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill={naiveBroken ? 'var(--danger)' : 'var(--ok)'}>
            {naiveBroken ? '0 events emitted' : step >= 3 ? 'Replayed on restart' : 'Emits OrderCreated'}
          </text>
          <text x="533" y="153" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
            At-least-once broker
          </text>
        </g>

        <g className="sysd-lab-anim">
          <rect x="668" y="74" width="154" height="90" rx="8" fill={naiveBroken ? 'var(--danger-soft)' : 'var(--ok-soft)'} stroke={naiveBroken ? 'var(--danger)' : 'var(--ok)'} strokeWidth="1.7" />
          <text x="745" y="98" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
            Downstream Consumer
          </text>
          <text x="745" y="118" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text)">
            {naiveBroken ? 'NEVER NOTIFIED!' : 'processed_events'}
          </text>
          <text x="745" y="136" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill={naiveBroken ? 'var(--danger)' : 'var(--ok)'}>
            {naiveBroken ? 'Silent Data Loss' : 'ON CONFLICT DO NOTHING'}
          </text>
          <text x="745" y="153" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
            Effectively-once state
          </text>
        </g>

        {/* Connectors */}
        <line x1="180" y1="119" x2="226" y2="119" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#lab-cdc-ok)" />
        <line
          x1="398"
          y1="119"
          x2="444"
          y2="119"
          stroke={naiveBroken ? 'var(--danger)' : 'var(--ok)'}
          strokeWidth="2"
          strokeDasharray={naiveBroken ? '4 3' : undefined}
          markerEnd={naiveBroken ? 'url(#lab-cdc-bad)' : 'url(#lab-cdc-ok)'}
        />
        <line
          x1="616"
          y1="119"
          x2="662"
          y2="119"
          stroke={naiveBroken ? 'var(--danger)' : 'var(--ok)'}
          strokeWidth="2"
          strokeDasharray={naiveBroken ? '4 3' : undefined}
          markerEnd={naiveBroken ? 'url(#lab-cdc-bad)' : 'url(#lab-cdc-ok)'}
        />

        {/* Edge-label pills routed ABOVE (y=40) and BELOW (y=176) */}
        <rect x="136" y="40" width="140" height="22" rx="5" fill="var(--bg-elevated)" stroke="var(--ok-border)" />
        <text x="206" y="54" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
          {naiveBroken ? 'COMMIT orders' : 'ACID (orders+outbox)'}
        </text>

        <rect x="352" y="176" width="144" height="22" rx="5" fill="var(--bg-elevated)" stroke={naiveBroken ? 'var(--danger-border)' : 'var(--ok-border)'} />
        <text x="424" y="190" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill={naiveBroken ? 'var(--danger)' : 'var(--ok)'}>
          {naiveBroken ? 'POD CRASHED ✗' : 'WAL pgoutput stream'}
        </text>

        <rect x="572" y="40" width="140" height="22" rx="5" fill="var(--bg-elevated)" stroke={naiveBroken ? 'var(--danger-border)' : 'var(--ok-border)'} />
        <text x="642" y="54" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill={naiveBroken ? 'var(--danger)' : 'var(--ok)'}>
          {naiveBroken ? 'Lost event!' : 'Kafka (at-least-once)'}
        </text>

        {/* Bottom Invariant Readout */}
        <rect x="18" y="216" width="804" height="74" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
        <text x="34" y="241" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill={naiveBroken ? 'var(--danger)' : 'var(--ok)'}>
          Pipeline Mode: {naiveBroken ? 'NAIVE DUAL-WRITE (UNSAFE — SPLIT-BRAIN)' : 'TRANSACTIONAL OUTBOX + DEBEZIUM CDC (DURABLE)'}
        </text>
        <text x="34" y="261" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
          DB State: orders={naiveBroken ? '1' : '1'} | outbox_events={naiveBroken ? '0' : '1'} | Consumer processed_events={naiveBroken ? '0 (DESYNC!)' : '1 (DEDUPED)'}
        </text>
        <text x="34" y="279" fontSize="9.6" fill="var(--text-muted)">
          {naiveBroken
            ? 'Failure: DB committed but Kafka never received OrderCreated. Downstream inventory/billing permanently diverges.'
            : 'Invariant: Because outbox_events lives in the same DB WAL, any committed order is eventually published and safely deduplicated.'}
        </text>
      </svg>
    );
  };

  return (
    <CustomLab
      title="Interactive Lab: Expand–Contract Schema Safety & Idempotent Outbox State Machines"
      badge="Predict → Observe → Explain (POE)"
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
              setShowDualWriteFailure(false);
            }}
            title="Reset to Step 0"
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {/* Scenario Presets */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
          <div className="step-pills">
            {(Object.keys(PRESETS) as PresetId[]).map((id) => (
              <button
                key={id}
                type="button"
                className={`step-pill ${presetId === id ? 'active' : ''}`}
                onClick={() => selectPreset(id)}
              >
                {PRESETS[id].shortLabel}
              </button>
            ))}
          </div>

          {presetId === 'dual-write-vs-outbox' && (
            <button
              type="button"
              className={`step-btn ${showDualWriteFailure ? 'danger-active' : 'active'}`}
              onClick={() => setShowDualWriteFailure((v) => !v)}
            >
              {showDualWriteFailure ? 'Showing: Broken Dual-Write' : 'Toggle: Simulate Dual-Write Crash'}
            </button>
          )}
        </div>

        {/* Step Pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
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
        </div>

        {/* Step-0 POE Prediction Question Directly Above Predict Buttons */}
        <div
          className="panel-box"
          style={{
            padding: '0.6rem 0.75rem',
            borderColor: prediction ? 'var(--accent-border)' : 'var(--border-strong)',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.45rem', marginBottom: '0.35rem' }}>
            <span
              className="mono"
              style={{
                fontSize: '0.76rem',
                fontWeight: 700,
                color: 'var(--accent)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.3rem',
              }}
            >
              <HelpCircle size={14} /> Predict Before Stepping:
            </span>
            <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
              {preset.subtitle}
            </span>
          </div>

          <div style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--text)', marginBottom: '0.45rem' }}>
            {preset.predictPrompt}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
            <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)', marginRight: '0.15rem' }}>
              Predict:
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

        {/* Main SVG Stage */}
        <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem', flexWrap: 'wrap', gap: '0.4rem' }}>
            <strong className="mono" style={{ fontSize: '0.79rem', color: 'var(--text)' }}>
              {preset.title}
            </strong>
            <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
              {preset.subtitle}
            </span>
          </div>

          {preset.family === 'ddl' ? renderDdlSvg() : renderWorkflowSvg()}
        </div>

        {/* Plain-English Abbreviation Legend inside Lab UI */}
        <div
          className="panel-box"
          style={{ padding: '0.5rem 0.75rem', background: 'var(--bg-subtle)' }}
          title="Quick plain-English definitions for every abbreviation shown in this simulator"
        >
          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
            <strong>Key Terms:</strong>{' '}
            <span title="Predict -> Observe -> Explain">
              <strong>POE</strong> (Predict → Observe → Explain)
            </span>{' '}
            ·{' '}
            <span title="Online Transaction Processing — live user-facing reads and writes">
              <strong>OLTP</strong> (Online Transaction Processing — live user queries)
            </span>{' '}
            ·{' '}
            <span title="Atomicity, Consistency, Isolation, Durability">
              <strong>ACID</strong> (Atomicity, Consistency, Isolation, Durability)
            </span>{' '}
            ·{' '}
            <span title="PostgreSQL built-in logical replication output plugin">
              <strong>pgoutput</strong> (PostgreSQL logical replication decoder)
            </span>{' '}
            ·{' '}
            <span title="Strictest PostgreSQL table lock blocking every read and write">
              <strong>ACCESS EXCLUSIVE</strong> (table lock blocking all reads &amp; writes)
            </span>{' '}
            ·{' '}
            <span title="Two storage systems disagreeing on whether a committed record exists">
              <strong>Split-brain</strong> (DB and event broker disagreeing on order state)
            </span>
          </div>
        </div>

        {/* POE Step Summary & Verdict */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {isVerdict && preset.truth === 'safe-zero-downtime' && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {isVerdict && preset.truth !== 'safe-zero-downtime' && (
                <AlertTriangle
                  size={17}
                  style={{ color: preset.truth === 'in-flight-conflict' ? 'var(--warn)' : 'var(--danger)', flexShrink: 0, marginTop: 2 }}
                />
              )}
              <div>
                <strong>{STEP_LABELS[step]}:</strong> {preset.stepSummaries[step]}
              </div>
            </div>

            {isVerdict && (
              <div className="mono" style={{ fontSize: '0.77rem', paddingTop: '0.25rem', borderTop: '1px solid var(--border)', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.5rem' }}>
                <span>
                  <strong>Verdict:</strong> {preset.verdictDetail}
                </span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched ? 'Prediction matched ✓' : 'Your prediction differed — inspect Step 2–3'}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
