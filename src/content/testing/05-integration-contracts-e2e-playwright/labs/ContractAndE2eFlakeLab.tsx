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
  ShieldAlert,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type PresetId =
  | 'pact-schema-drift'
  | 'ephemeral-db-vs-mock'
  | 'playwright-sleep-vs-auto'
  | 'shared-account-isolation';

type PredictionChoice = 'drift-escapes' | 'timing-flake' | 'state-collision';
type ProbeOutcome = 'pass' | 'caught' | 'escaped' | 'flaked';

interface TraceRow {
  id: string;
  label: string;
  detail: string;
  baseOutcome: ProbeOutcome;
  enhancedOutcome: ProbeOutcome;
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  sutLabel: string;
  setupLines: { head: string; body: string }[];
  faultTrigger: string;
  enhancedToggleLabel: string;
  questionStem: string;
  truth: PredictionChoice;
  rows: TraceRow[];
  stepSummaries: [string, string, string, string];
  baseVerdict: string;
  enhancedVerdict: string;
}

const PRESETS: Record<PresetId, LabPreset> = {
  'pact-schema-drift': {
    id: 'pact-schema-drift',
    shortLabel: '1. Pact Schema Drift',
    title: 'Provider Rename vs. Consumer-Driven Contract (Pact)',
    sutLabel: 'GET /v1/orders/ord-9',
    setupLines: [
      { head: 'Consumer (orders-web)', body: 'Expects JSON key "totalCents": int' },
      { head: 'Provider (orders-api)', body: 'Renames field to "total_cents"' },
      { head: 'Base CI Gate', body: 'Isolated unit mocks; no Pact Broker' },
    ],
    faultTrigger: 'Provider updates its own unit mock to "total_cents"',
    enhancedToggleLabel: '+ Pact Broker & can-i-deploy Matrix',
    questionStem:
      'Provider orders-api renames JSON field "totalCents" to "total_cents" and updates its own unit mocks. Under the Base suite (no Pact Broker), what happens in Continuous Integration (CI)?',
    truth: 'drift-escapes',
    rows: [
      {
        id: 'c1',
        label: 't=0.1s Consumer Unit Suite',
        detail: 'Stub returns "totalCents": 4500 -> GREEN',
        baseOutcome: 'pass',
        enhancedOutcome: 'pass',
      },
      {
        id: 'c2',
        label: 't=0.3s Provider Unit Suite',
        detail: 'Local mock checks "total_cents" -> GREEN',
        baseOutcome: 'pass',
        enhancedOutcome: 'pass',
      },
      {
        id: 'c3',
        label: 't=0.9s Pact Broker Replay',
        detail: 'Expected "totalCents", got "total_cents"',
        baseOutcome: 'escaped',
        enhancedOutcome: 'caught',
      },
      {
        id: 'c4',
        label: 't=1.2s Production Deploy Gate',
        detail: 'orders-web NaN total in prod vs. blocked',
        baseOutcome: 'escaped',
        enhancedOutcome: 'caught',
      },
    ],
    stepSummaries: [
      'Inspect the Consumer expectation ("totalCents") and Provider refactor ("total_cents"). Notice both services pass their own isolated mocks. Commit to a prediction before stepping.',
      'Step 1 (Isolated Suites Run): orders-web passes against its handwritten stub; orders-api passes against its updated local mock. Neither test executes the real cross-service contract.',
      'Step 2 (Schema Verification): Without a Pact Broker, orders-api merges cleanly and breaks checkout totals in production. With Pact, the Broker replays Consumer pacts directly against orders-api.',
      'Verdict: Handwritten mocks drift silently! Toggle "+ Pact Broker & can-i-deploy Matrix" to fail Provider CI asynchronously in 1.2s without spinning up a shared staging cluster.',
    ],
    baseVerdict: 'Base mocked suites both pass GREEN — breaking field rename ESCAPES to production.',
    enhancedVerdict: 'Pact Broker verification fails on missing "totalCents" — can-i-deploy BLOCKS release.',
  },
  'ephemeral-db-vs-mock': {
    id: 'ephemeral-db-vs-mock',
    shortLabel: '2. Ephemeral DB vs. Mock',
    title: 'In-Memory Mock Repo vs. Testcontainers PostgreSQL',
    sutLabel: 'create_charge(tenant, key, amt)',
    setupLines: [
      { head: 'SQL Migration 004', body: 'UNIQUE(tenant_id, idempotency_key)' },
      { head: 'Query Semantics', body: 'ON CONFLICT DO NOTHING -> NULL row' },
      { head: 'Base Test Double', body: 'Python dict / SQLite mock repo' },
    ],
    faultTrigger: 'Duplicate retry triggers NULL return + missing currency',
    enhancedToggleLabel: '+ Testcontainers PostgreSQL (tmpfs)',
    questionStem:
      'A payment handler relies on PostgreSQL "ON CONFLICT DO NOTHING" returning NULL on duplicate idempotency keys and a NOT NULL currency column. What happens under the Base in-memory dict mock?',
    truth: 'drift-escapes',
    rows: [
      {
        id: 'd1',
        label: 't=2ms Mock Repo Insert #1',
        detail: 'dict[key] = row -> returns dict entry',
        baseOutcome: 'pass',
        enhancedOutcome: 'pass',
      },
      {
        id: 'd2',
        label: 't=4ms Mock Repo Duplicate',
        detail: 'Mock overwrites key; ignores ON CONFLICT',
        baseOutcome: 'escaped',
        enhancedOutcome: 'caught',
      },
      {
        id: 'd3',
        label: 't=6ms NOT NULL Constraint',
        detail: 'Mock accepts currency=None silently',
        baseOutcome: 'escaped',
        enhancedOutcome: 'caught',
      },
      {
        id: 'd4',
        label: 't=180ms Transaction Rollback',
        detail: 'Testcontainers tmpfs schema resets cleanly',
        baseOutcome: 'pass',
        enhancedOutcome: 'pass',
      },
    ],
    stepSummaries: [
      'Examine the PostgreSQL migration constraints and the in-memory dict mock used in unit tests. Predict whether the Base mock catches duplicate-key NULL and NOT NULL bugs.',
      'Step 1 (Happy Path): First insert succeeds in both the in-memory dict and real PostgreSQL. No schema or dialect divergence is visible yet.',
      'Step 2 (Dialect & Constraint Execution): On retry, real PostgreSQL triggers ON CONFLICT DO NOTHING (returning 0 rows -> TypeError in caller) and rejects currency=NULL (23502). The dict mock skips both!',
      'Verdict: Mocked repositories lie about SQL constraints, NULLs, and MVCC locks! Toggle "+ Testcontainers PostgreSQL (tmpfs)" to catch both defects against the real engine.',
    ],
    baseVerdict: 'Base in-memory mock passes silently — IntegrityError & NULL dereference ESCAPE to prod.',
    enhancedVerdict: 'Testcontainers PostgreSQL (tmpfs) executes Migration 004 and CAUGHT both bugs in 180ms.',
  },
  'playwright-sleep-vs-auto': {
    id: 'playwright-sleep-vs-auto',
    shortLabel: '3. Sleep vs. Auto-Wait',
    title: 'Fixed sleep(500) Race vs. Playwright Actionability',
    sutLabel: 'page.getByRole("button", { name: "Pay" })',
    setupLines: [
      { head: 'CI CPU Load Factor', body: 'SSR hydration finishes at t=680ms' },
      { head: 'UI Overlay Banner', body: 'Toast intercepts pointer until t=740ms' },
      { head: 'Base E2E Script', body: 'waitForTimeout(500) -> click({force})' },
    ],
    faultTrigger: 'Click fires at t=500ms before hydration & toast exit',
    enhancedToggleLabel: '+ Playwright Actionability & Auto-Wait',
    questionStem:
      'Under CI CPU load, Server-Side Rendering (SSR) hydration completes at 680 ms and a toast banner clears the Pay button at 740 ms. What happens to a Base E2E test calling waitForTimeout(500)?',
    truth: 'timing-flake',
    rows: [
      {
        id: 'p1',
        label: 't=0ms Document Loaded',
        detail: 'SSR HTML painted; JS handlers not bound',
        baseOutcome: 'pass',
        enhancedOutcome: 'pass',
      },
      {
        id: 'p2',
        label: 't=500ms Fixed Sleep Expires',
        detail: 'Base clicks unhydrated DOM -> lost event!',
        baseOutcome: 'flaked',
        enhancedOutcome: 'pass',
      },
      {
        id: 'p3',
        label: 't=680ms Hydration + Toast',
        detail: 'Actionability detects toast hit-test block',
        baseOutcome: 'flaked',
        enhancedOutcome: 'pass',
      },
      {
        id: 'p4',
        label: 't=745ms Stable & Receives Events',
        detail: 'Web-first locator clicks & asserts receipt',
        baseOutcome: 'flaked',
        enhancedOutcome: 'caught',
      },
    ],
    stepSummaries: [
      'Inspect the browser timeline: SSR HTML arrives at t=0ms, JS hydration finishes at 680ms, and a toast overlay clears at 740ms. Predict what happens with Base waitForTimeout(500).',
      'Step 1 (t=500ms Sleep Boundary): The Base script wakes up after 500ms. Because JS event listeners attach at 680ms, clicking at 500ms is either dropped or hits the toast overlay.',
      'Step 2 (Actionability Pipeline): Playwright polls Attached -> Visible -> Stable (2 animation frames) -> Receives Events (elementFromPoint) -> Enabled, automatically waiting past t=740ms.',
      'Verdict: Fixed sleeps race CI CPU jitter! Toggle "+ Playwright Actionability & Auto-Wait" to eliminate the timing flake without arbitrary sleeps.',
    ],
    baseVerdict: 'Base waitForTimeout(500) races hydration & toast overlay — intermittent E2E TIMING FLAKE.',
    enhancedVerdict: 'Playwright Actionability waits until t=745ms (Receives Events) — deterministic PASS.',
  },
  'shared-account-isolation': {
    id: 'shared-account-isolation',
    shortLabel: '4. Shared Account Flake',
    title: 'Shared Staging User vs. Isolated BrowserContext',
    sutLabel: 'parallel workers W1 & W2',
    setupLines: [
      { head: 'Worker 1 (Checkout)', body: 'Adds item -> clicks Pay at t=410ms' },
      { head: 'Worker 2 (Cart Clear)', body: 'Resets cart at t=320ms on same user' },
      { head: 'Base Isolation', body: 'Shared qa-demo@acme.test + shared cookie' },
    ],
    faultTrigger: 'W2 DELETE /cart wipes W1 state mid-checkout',
    enhancedToggleLabel: '+ Isolated BrowserContext + Ephemeral User',
    questionStem:
      'Two parallel Playwright workers share the same qa-demo@acme.test account and storage state. Worker 2 clears its cart at 320 ms while Worker 1 is checking out at 410 ms. What happens in the Base run?',
    truth: 'state-collision',
    rows: [
      {
        id: 's1',
        label: 't=100ms W1 Adds Item',
        detail: 'POST /cart -> 1 item for qa-demo',
        baseOutcome: 'pass',
        enhancedOutcome: 'pass',
      },
      {
        id: 's2',
        label: 't=320ms W2 Clears Cart',
        detail: 'Shared session wipes cart vs. W2 own context',
        baseOutcome: 'flaked',
        enhancedOutcome: 'pass',
      },
      {
        id: 's3',
        label: 't=410ms W1 Submits Order',
        detail: 'Base sees EmptyCartError (409) vs. 201 OK',
        baseOutcome: 'flaked',
        enhancedOutcome: 'caught',
      },
      {
        id: 's4',
        label: 't=430ms Trace Artifact Saved',
        detail: 'Network waterfall shows foreign DELETE /cart',
        baseOutcome: 'flaked',
        enhancedOutcome: 'pass',
      },
    ],
    stepSummaries: [
      'Two parallel E2E workers execute against the same backend account without BrowserContext or tenant isolation. Predict what happens when Worker 2 resets the cart at 320ms.',
      'Step 1 (Concurrent Mutation): Worker 1 populates the cart at 100ms. At 320ms, Worker 2 runs its cleanup hook against the shared qa-demo user.',
      'Step 2 (Cross-Worker Contamination): At 410ms, Worker 1 clicks Checkout and receives EmptyCartError! Playwright Trace Viewer exposes the interleaved DELETE /cart from Worker 2.',
      'Verdict: Shared accounts turn parallel CI into a race condition! Toggle "+ Isolated BrowserContext + Ephemeral User" to isolate cookies, storage, and tenant IDs per test.',
    ],
    baseVerdict: 'Shared user state causes cross-worker cart wipe — parallel CI STATE COLLISION FLAKE.',
    enhancedVerdict: 'Isolated BrowserContext + ephemeral per-test user keeps W1 and W2 100% hermetic.',
  },
};

const STEP_LABELS = [
  '0. Inspect & Predict',
  '1. Initial Execution',
  '2. Fault / Race Point',
  '3. Diagnosis & Verdict',
] as const;

const CHOICE_LABELS: Record<PredictionChoice, string> = {
  'drift-escapes': 'Mock / Schema Drift Escapes',
  'timing-flake': 'Fixed-Sleep Timing Race Flakes',
  'state-collision': 'Parallel Shared-State Flake',
};

const OUTCOME_STYLE: Record<
  ProbeOutcome,
  { badge: string; fill: string; stroke: string; text: string }
> = {
  pass: {
    badge: 'PASS',
    fill: 'var(--ok-soft)',
    stroke: 'var(--ok)',
    text: 'var(--ok)',
  },
  caught: {
    badge: 'VERIFIED',
    fill: 'var(--ok-soft)',
    stroke: 'var(--ok)',
    text: 'var(--ok)',
  },
  escaped: {
    badge: 'ESCAPED',
    fill: 'var(--danger-soft)',
    stroke: 'var(--danger)',
    text: 'var(--danger)',
  },
  flaked: {
    badge: 'FLAKED',
    fill: 'var(--warn-soft)',
    stroke: 'var(--warn)',
    text: 'var(--warn)',
  },
};

export function ContractAndE2eFlakeLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('pact-schema-drift');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);
  const [useEnhanced, setUseEnhanced] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
    setUseEnhanced(false);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.ce2e-anim-target',
        { opacity: 0.58, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, useEnhanced, reducedMotion] }
  );

  const showRun = step >= 1;
  const showFault = step >= 2;
  const showVerdict = step >= 3;

  const bannerClass = !showVerdict
    ? ''
    : useEnhanced
    ? 'lab-banner--ok'
    : preset.truth === 'drift-escapes'
    ? 'lab-banner--danger'
    : 'lab-banner--warn';

  const predictionMatched = prediction !== null && prediction === preset.truth;

  return (
    <CustomLab
      title="Interactive Lab: Contract Gates, Ephemeral DBs & Playwright Flake Diagnostics"
      badge="Step-0 POE · Integration & E2E"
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
              setUseEnhanced(false);
            }}
            title="Reset to Step 0"
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {/* Preset Selector + Remediation Toggle */}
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

          <button
            type="button"
            className={`step-btn ${useEnhanced ? 'active' : ''}`}
            onClick={() => setUseEnhanced((v) => !v)}
          >
            {preset.enhancedToggleLabel}
          </button>
        </div>

        {/* Step Pills */}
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

        {/* Prediction Question Stem Directly Above Predict: Buttons */}
        <div className="panel-box" style={{ padding: '0.55rem 0.8rem', background: 'var(--bg-subtle)' }}>
          <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text)', marginBottom: '0.4rem' }}>
            {preset.questionStem}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
            <span
              className="mono"
              style={{
                fontSize: '0.74rem',
                color: 'var(--text-muted)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
              }}
            >
              <HelpCircle size={13} /> Predict:
            </span>
            {(['drift-escapes', 'timing-flake', 'state-collision'] as PredictionChoice[]).map((choice) => (
              <button
                key={choice}
                type="button"
                className={`step-btn ${prediction === choice ? 'active' : ''}`}
                onClick={() => setPrediction(choice)}
              >
                {CHOICE_LABELS[choice]}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive SVG Pipeline */}
        <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '0.4rem',
              marginBottom: '0.35rem',
              fontSize: '0.76rem',
            }}
          >
            <strong className="mono" style={{ color: 'var(--text)' }}>
              {preset.title} — <span style={{ color: 'var(--accent)' }}>{preset.sutLabel}</span>
            </strong>
            <span className="mono" style={{ color: 'var(--text-muted)', fontSize: '0.71rem' }}>
              Mode: {useEnhanced ? 'Hardened Gate / Isolation' : 'Base Suite'}
            </span>
          </div>

          <svg
            viewBox="0 0 820 264"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
            role="img"
            aria-label={`Verification trace diagram for ${preset.title}`}
          >
            <defs>
              <marker id="ce2e-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
              </marker>
            </defs>

            {/* Left Container */}
            <rect
              x="12"
              y="10"
              width="290"
              height="244"
              rx="10"
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
              strokeWidth="1.5"
            />
            <text x="26" y="31" fontSize="11" fontWeight="700" fill="var(--text)">
              1. System &amp; Environment Setup
            </text>

            {preset.setupLines.map((line, idx) => (
              <g key={line.head} transform={`translate(24, ${44 + idx * 46})`}>
                <rect
                  x="0"
                  y="0"
                  width="266"
                  height="38"
                  rx="6"
                  fill="var(--bg-subtle)"
                  stroke="var(--border)"
                />
                <text x="10" y="15" fontSize="9.3" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                  {line.head}
                </text>
                <text x="10" y="29" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                  {line.body}
                </text>
              </g>
            ))}

            {/* Fault / Race Pill */}
            <rect
              x="24"
              y="186"
              width="266"
              height="54"
              rx="7"
              fill={showFault ? 'var(--warn-soft)' : 'var(--bg-subtle)'}
              stroke={showFault ? 'var(--warn)' : 'var(--border)'}
              strokeWidth={showFault ? '1.6' : '1.1'}
            />
            <text
              x="34"
              y="205"
              fontSize="9.3"
              fontWeight="700"
              fill={showFault ? 'var(--warn)' : 'var(--text-muted)'}
            >
              {showFault ? 'Active Fault / Race Trigger:' : 'Pending Fault / Race Trigger:'}
            </text>
            <text x="34" y="224" fontSize="8.9" fontFamily="var(--font-mono)" fill="var(--text)">
              {preset.faultTrigger}
            </text>

            {/* Connecting Arrow */}
            <line
              x1="302"
              y1="132"
              x2="332"
              y2="132"
              stroke="var(--accent)"
              strokeWidth="2"
              markerEnd="url(#ce2e-arr)"
            />

            {/* Right Container */}
            <rect
              x="338"
              y="10"
              width="470"
              height="244"
              rx="10"
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
              strokeWidth="1.5"
            />
            <text x="354" y="31" fontSize="11" fontWeight="700" fill="var(--text)">
              2. {useEnhanced ? 'Hardened Verification' : 'Base Suite'} Timeline
            </text>

            {preset.rows.map((row, idx) => {
              const y = 44 + idx * 50;
              const outcome = useEnhanced ? row.enhancedOutcome : row.baseOutcome;
              const st = OUTCOME_STYLE[outcome];
              const revealStatus = showVerdict || (showFault && outcome !== 'pass');
              const cardFill = !showRun
                ? 'var(--bg-subtle)'
                : revealStatus
                ? st.fill
                : 'var(--accent-soft)';
              const cardStroke = !showRun
                ? 'var(--border)'
                : revealStatus
                ? st.stroke
                : 'var(--accent-border)';

              return (
                <g key={row.id} className="ce2e-anim-target" transform={`translate(352, ${y})`}>
                  <rect
                    x="0"
                    y="0"
                    width="442"
                    height="42"
                    rx="7"
                    fill={cardFill}
                    stroke={cardStroke}
                    strokeWidth="1.4"
                  />
                  <text x="12" y="17" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    {row.label}
                  </text>
                  <text x="12" y="33" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                    {row.detail}
                  </text>
                  <rect
                    x="344"
                    y="9"
                    width="88"
                    height="24"
                    rx="5"
                    fill="var(--bg-elevated)"
                    stroke={revealStatus ? st.stroke : 'var(--border-strong)'}
                  />
                  <text
                    x="388"
                    y="25"
                    textAnchor="middle"
                    fontSize="9"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={revealStatus ? st.text : 'var(--text-muted)'}
                  >
                    {revealStatus ? st.badge : showRun ? 'RUNNING' : 'READY'}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Step Explanation & Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && useEnhanced && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && !useEnhanced && preset.truth === 'drift-escapes' && (
                <ShieldAlert size={17} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && !useEnhanced && preset.truth !== 'drift-escapes' && (
                <AlertTriangle size={17} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
              )}
              <div>
                <strong>{STEP_LABELS[step]}:</strong> {preset.stepSummaries[step]}
              </div>
            </div>

            {showVerdict && (
              <div
                className="mono"
                style={{
                  fontSize: '0.78rem',
                  paddingTop: '0.25rem',
                  borderTop: '1px solid var(--border)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                }}
              >
                <span>
                  <strong>Verdict:</strong>{' '}
                  {useEnhanced ? preset.enhancedVerdict : preset.baseVerdict}
                </span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched
                      ? 'Prediction matched ✓'
                      : `Your prediction (${CHOICE_LABELS[prediction]}) differed`}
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
