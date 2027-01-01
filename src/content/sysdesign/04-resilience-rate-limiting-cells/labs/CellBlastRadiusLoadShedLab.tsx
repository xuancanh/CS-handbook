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

type PresetId = 'retry-storm' | 'load-shedding' | 'shuffle-sharding';
type ChoiceId = 'a' | 'b' | 'c';
type RetryPolicy = 'blind' | 'exp-no-jitter' | 'full-jitter-budget';
type ShedPolicy = 'fifo-none' | 'static-cb' | 'aimd-priority';
type TopoMode = 'shared-pool' | 'fixed-shards' | 'shuffle-c8-2';

interface PredictOption {
  id: ChoiceId;
  label: string;
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  subtitle: string;
  question: string;
  options: PredictOption[];
  correctChoice: ChoiceId;
  stepSummaries: [string, string, string, string];
  verdictText: string;
}

const PRESETS: Record<PresetId, LabPreset> = {
  'retry-storm': {
    id: 'retry-storm',
    shortLabel: '1. Metastable Retry Storm',
    title: 'Metastable Retry Amplification: R^D vs. Full Jitter + Retry Budget',
    subtitle: 'Baseline = 1,000 RPS; Server Cap = 1,500 RPS; 2 microservice hops each retry R = 3 times',
    question:
      'A downstream database hiccups for 500 ms. Two synchronous hops each immediately retry failed calls 3 times with zero jitter (R = 3, D = 2). What happens after the database recovers?',
    options: [
      { id: 'a', label: 'Traffic doubles briefly (2×), then heals immediately when the database recovers' },
      { id: 'b', label: 'Load amplifies 9× (R^D = 3²), trapping the fleet in a metastable failure loop' },
      { id: 'c', label: 'Traffic drops 3× because upstream timeouts drain the queue automatically' },
    ],
    correctChoice: 'b',
    stepSummaries: [
      'Inspect the 2-hop topology (1,000 RPS baseline vs. 1,500 RPS ceiling). Lock in your Predict → Observe → Explain (POE) hypothesis before stepping.',
      'Retry Amplification: When timeouts trigger at Hop 1 and Hop 2 simultaneously, each failed user call spawns R^D = 3² = 9 backend attempts—turning 1,000 RPS into 9,000 RPS.',
      'Metastable Trap: Even after the initial 500 ms database blip ends, the backlogged 9,000 RPS keeps queues saturated above 100%, creating new timeouts that self-sustain the outage until load is shed or jittered.',
      'Verdict: Pair Exponential Backoff + Full Jitter with a per-client Retry Budget (cap retries at ≤ 10% of active traffic) so retries spread out instead of forming synchronized waves.',
    ],
    verdictText:
      'Blind retries multiply load by R^D = 9× (goodput collapses to 4%); Full Jitter + a 10% Retry Budget holds effective load at 1,100 RPS with 98% goodput.',
  },
  'load-shedding': {
    id: 'load-shedding',
    shortLabel: '2. AIMD & Priority Shedding',
    title: 'Adaptive Concurrency (AIMD / CoDel) & Priority-Based Load Shedding',
    subtitle: '2× traffic surge (2,400 RPS vs. 1,200 RPS capacity): 600 CRITICAL_PLUS + 600 IMPORTANT + 1,200 SHEDDABLE',
    question:
      'During a 2× overload surge, how does Additive Increase, Multiplicative Decrease (AIMD) + Priority Shedding compare against a static Circuit Breaker?',
    options: [
      { id: 'a', label: 'A static Circuit Breaker drops 100% of calls once tripped, preserving payment writes' },
      { id: 'b', label: 'First-In, First-Out (FIFO) queuing serves all tiers evenly with zero dropped work' },
      { id: 'c', label: 'AIMD + Priority Shedding drops SHEDDABLE calls first, keeping CRITICAL_PLUS at 100%' },
    ],
    correctChoice: 'c',
    stepSummaries: [
      'Traffic arrives at 2,400 RPS across three criticality tiers while workers can clear only 1,200 RPS. Predict which overload defense preserves checkout payments.',
      'Static Failure Modes: Unbounded FIFO queues explode latency to 2,800 ms (timeouts waste CPU on expired requests); a coarse Circuit Breaker trips open and kills even CRITICAL_PLUS checkout calls.',
      'Adaptive Gate: AIMD measures Controlled Delay (CoDel) min-RTT and shrinks the concurrency window (w ← 0.8w) when queue delay exceeds target, while shedding SHEDDABLE analytics first.',
      'Verdict: Combine AIMD concurrency limits with priority queues and Last-In, First-Out (LIFO) / CoDel queue eviction so 100% of CRITICAL_PLUS payments stay fast under 2× overload.',
    ],
    verdictText:
      'AIMD + Priority Shedding sustains 100% of CRITICAL_PLUS (600 RPS) and 100% of IMPORTANT (600 RPS) at 14 ms queue delay while cleanly shedding excess SHEDDABLE traffic.',
  },
  'shuffle-sharding': {
    id: 'shuffle-sharding',
    shortLabel: '3. Shuffle Sharding C(N, K)',
    title: 'Bulkhead Blast-Radius Isolation: Shared Fleet vs. Shuffle Sharding C(8, 2)',
    subtitle: 'N = 8 isolated backend cells; each tenant maps deterministically to K = 2 cells',
    question:
      'Tenant A sends a deterministic poison-pill query that crashes any cell handling it. Under C(8, 2) = 28 Shuffle Shards, how many other tenants lose BOTH cells?',
    options: [
      { id: 'a', label: 'Only 1 / 28 (3.6% exact pair overlap) — 96.4% of tenants stay operational' },
      { id: 'b', label: 'Exactly 25.0% — because 2 cells out of 8 total cells are poisoned' },
      { id: 'c', label: '100% — a poison pill in one cell always propagates across all 8 cells' },
    ],
    correctChoice: 'a',
    stepSummaries: [
      'Tenant A triggers a deterministic bug (crash loop / Out-of-Memory (OOM)) on every worker cell it touches. Predict the blast radius across the remaining tenants.',
      'Combinatorics of Isolation: Choosing K = 2 cells out of N = 8 yields C(8, 2) = (8 × 7) / 2 = 28 distinct two-cell virtual shards without provisioning 28 separate clusters.',
      'Blast Radius Math: Tenant A poisons {Cell 1, Cell 5}. Any tenant sharing 0 or 1 cell (e.g., {Cell 1, Cell 3}) fails over cleanly to its healthy cell. Only tenants hashed to the exact pair {1, 5} fail completely.',
      'Verdict: Deterministic Shuffle Sharding shrinks full-outage blast radius from 100% (shared pool) or 25% (4 fixed partitions) down to 1 / C(8, 2) = 3.6%!',
    ],
    verdictText:
      'With N = 8, K = 2, C(8, 2) = 28: poisoning 2 cells leaves 27/28 (96.4%) of virtual shards with at least one healthy cell and 15/28 (53.6%) completely untouched.',
  },
};

const STEP_LABELS = [
  '0. Predict (POE)',
  '1. System Topology',
  '2. Observe Simulation',
  '3. Explain & Guardrail',
] as const;

export function CellBlastRadiusLoadShedLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('retry-storm');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<ChoiceId | null>(null);

  const [retryPolicy, setRetryPolicy] = useState<RetryPolicy>('blind');
  const [shedPolicy, setShedPolicy] = useState<ShedPolicy>('aimd-priority');
  const [topoMode, setTopoMode] = useState<TopoMode>('shuffle-c8-2');

  const containerRef = useRef<HTMLDivElement>(null);
  const preset = PRESETS[presetId];

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.cell-lab-anim',
        { opacity: 0.6, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, retryPolicy, shedPolicy, topoMode, reducedMotion] }
  );

  const retryMetrics: Record<
    RetryPolicy,
    { label: string; effRps: number; goodputPct: number; p99Ms: number; state: string; tone: 'danger' | 'warn' | 'ok' }
  > = {
    blind: {
      label: 'Blind Immediate Retries (3× × 3×)',
      effRps: 9000,
      goodputPct: 4,
      p99Ms: 4200,
      state: 'METASTABLE COLLAPSE',
      tone: 'danger',
    },
    'exp-no-jitter': {
      label: 'Exp Backoff (No Jitter)',
      effRps: 3600,
      goodputPct: 28,
      p99Ms: 1450,
      state: 'SYNCHRONIZED SPIKES',
      tone: 'warn',
    },
    'full-jitter-budget': {
      label: 'Full Jitter + 10% Retry Budget',
      effRps: 1100,
      goodputPct: 98,
      p99Ms: 24,
      state: 'STABLE RECOVERY',
      tone: 'ok',
    },
  };

  const shedMetrics: Record<
    ShedPolicy,
    {
      label: string;
      critPct: number;
      impPct: number;
      shedPct: number;
      queueMs: number;
      inFlight: number;
      tone: 'danger' | 'warn' | 'ok';
    }
  > = {
    'fifo-none': {
      label: 'No Shedding (FIFO Queue)',
      critPct: 14,
      impPct: 10,
      shedPct: 8,
      queueMs: 2800,
      inFlight: 320,
      tone: 'danger',
    },
    'static-cb': {
      label: 'Static Circuit Breaker (Open)',
      critPct: 0,
      impPct: 0,
      shedPct: 0,
      queueMs: 2,
      inFlight: 0,
      tone: 'warn',
    },
    'aimd-priority': {
      label: 'AIMD + CoDel + Priority Shed',
      critPct: 100,
      impPct: 100,
      shedPct: 0,
      queueMs: 14,
      inFlight: 42,
      tone: 'ok',
    },
  };

  const topoMetrics: Record<
    TopoMode,
    {
      label: string;
      affectedCellsLabel: string;
      fullOutageLabel: string;
      healthyAccessLabel: string;
      poisonedCells: number[];
      tone: 'danger' | 'warn' | 'ok';
    }
  > = {
    'shared-pool': {
      label: 'Shared Global Pool (No Cells)',
      affectedCellsLabel: '8 / 8 (100%)',
      fullOutageLabel: '100% of tenants',
      healthyAccessLabel: '0% isolated',
      poisonedCells: [0, 1, 2, 3, 4, 5, 6, 7],
      tone: 'danger',
    },
    'fixed-shards': {
      label: '4 Fixed Partitions (2 Cells/Shard)',
      affectedCellsLabel: '2 / 8 (25%)',
      fullOutageLabel: '25% of tenants',
      healthyAccessLabel: '75% untouched',
      poisonedCells: [0, 1],
      tone: 'warn',
    },
    'shuffle-c8-2': {
      label: 'Shuffle Sharding C(8, 2) = 28',
      affectedCellsLabel: '2 / 8 (25%)',
      fullOutageLabel: '3.6% (1 / 28)',
      healthyAccessLabel: '96.4% (27 / 28)',
      poisonedCells: [1, 5],
      tone: 'ok',
    },
  };

  const activeRetry = retryMetrics[retryPolicy];
  const activeShed = shedMetrics[shedPolicy];
  const activeTopo = topoMetrics[topoMode];

  const showTopology = step >= 1;
  const showObservation = step >= 2;
  const showVerdict = step >= 3;
  const predictionMatched = prediction !== null && prediction === preset.correctChoice;

  const bannerClass = !showVerdict
    ? ''
    : prediction === null || predictionMatched
    ? 'lab-banner--ok'
    : 'lab-banner--warn';

  const toneColor = (tone: 'danger' | 'warn' | 'ok') =>
    tone === 'danger' ? 'var(--danger)' : tone === 'warn' ? 'var(--warn)' : 'var(--ok)';

  const toneSoft = (tone: 'danger' | 'warn' | 'ok') =>
    tone === 'danger' ? 'var(--danger-soft)' : tone === 'warn' ? 'var(--warn-soft)' : 'var(--ok-soft)';

  return (
    <CustomLab
      title="Metastable Overload, Load Shedding & Cell Blast-Radius Simulator"
      badge="Interactive Lab · POE"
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
              setRetryPolicy('blind');
              setShedPolicy('aimd-priority');
              setTopoMode('shuffle-c8-2');
            }}
            title="Reset lab to Step 0"
          >
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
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

        {/* Step 0 POE Prediction Box */}
        <div
          className="panel-box"
          style={{
            padding: '0.6rem 0.75rem',
            borderColor: prediction ? 'var(--accent-border)' : 'var(--border-strong)',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '0.45rem',
              marginBottom: '0.4rem',
            }}
          >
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
            <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
              {preset.subtitle}
            </span>
          </div>

          <div style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--text)', marginBottom: '0.45rem' }}>
            {preset.question}
          </div>

          <div className="lab-grid-3">
            {preset.options.map((opt) => {
              const isChosen = prediction === opt.id;
              const isCorrect = showVerdict && opt.id === preset.correctChoice;
              const isWrong = showVerdict && isChosen && opt.id !== preset.correctChoice;
              return (
                <button
                  key={opt.id}
                  type="button"
                  className={`check-option ${isCorrect ? 'correct' : isWrong ? 'wrong' : ''}`}
                  style={{
                    textAlign: 'left',
                    padding: '0.45rem 0.6rem',
                    borderColor: isChosen && !showVerdict ? 'var(--accent)' : undefined,
                    background: isChosen && !showVerdict ? 'var(--accent-soft)' : undefined,
                  }}
                  onClick={() => setPrediction(opt.id)}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.78rem' }}>
                    <span className="check-opt-badge mono">{opt.id.toUpperCase()}</span>
                    <span style={{ fontWeight: 600 }}>{opt.label}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Controls + SVG Simulation Canvas */}
        <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '0.5rem',
              marginBottom: '0.45rem',
            }}
          >
            <strong className="mono" style={{ fontSize: '0.8rem', color: 'var(--text)' }}>
              {preset.title}
            </strong>

            {presetId === 'retry-storm' && (
              <div className="prim-controls">
                <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  Retry Policy:
                </span>
                {(['blind', 'exp-no-jitter', 'full-jitter-budget'] as RetryPolicy[]).map((pol) => (
                  <button
                    key={pol}
                    type="button"
                    className={`step-btn ${retryPolicy === pol ? 'active' : ''}`}
                    onClick={() => setRetryPolicy(pol)}
                  >
                    {pol === 'blind' ? 'Blind 3×3' : pol === 'exp-no-jitter' ? 'Exp (No Jitter)' : 'Full Jitter + Budget'}
                  </button>
                ))}
              </div>
            )}

            {presetId === 'load-shedding' && (
              <div className="prim-controls">
                <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  Protection:
                </span>
                {(['fifo-none', 'static-cb', 'aimd-priority'] as ShedPolicy[]).map((pol) => (
                  <button
                    key={pol}
                    type="button"
                    className={`step-btn ${shedPolicy === pol ? 'active' : ''}`}
                    onClick={() => setShedPolicy(pol)}
                  >
                    {pol === 'fifo-none'
                      ? 'FIFO (None)'
                      : pol === 'static-cb'
                      ? 'Static Circuit Breaker'
                      : 'AIMD + Priority'}
                  </button>
                ))}
              </div>
            )}

            {presetId === 'shuffle-sharding' && (
              <div className="prim-controls">
                <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  Isolation:
                </span>
                {(['shared-pool', 'fixed-shards', 'shuffle-c8-2'] as TopoMode[]).map((m) => (
                  <button
                    key={m}
                    type="button"
                    className={`step-btn ${topoMode === m ? 'active' : ''}`}
                    onClick={() => setTopoMode(m)}
                  >
                    {m === 'shared-pool' ? 'Shared Fleet' : m === 'fixed-shards' ? '4 Fixed Shards' : 'Shuffle C(8,2)'}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Preset 1 SVG: Retry Storm */}
          {presetId === 'retry-storm' && (
            <svg
              viewBox="0 0 840 270"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
              role="img"
              aria-label="Two-hop retry storm simulator comparing blind immediate retries against exponential backoff with full jitter and retry budgets"
            >
              <defs>
                <marker id="celllab-retry-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
                </marker>
                <marker id="celllab-retry-bad" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
                </marker>
                <marker id="celllab-retry-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
                </marker>
              </defs>

              {/* Left Panel: Pipeline */}
              <rect x="14" y="14" width="468" height="242" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
              <text x="30" y="38" fontSize="11.5" fontWeight="700" fill="var(--text)">
                Synchronous 2-Hop Retry Amplification (R = 3, D = 2)
              </text>

              {/* Node 1: Clients */}
              <rect x="28" y="96" width="112" height="58" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
              <text x="84" y="119" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                Clients
              </text>
              <text x="84" y="137" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent)">
                1,000 RPS
              </text>

              {/* Node 2: API Gateway */}
              <rect x="192" y="96" width="118" height="58" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
              <text x="251" y="119" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                Gateway
              </text>
              <text x="251" y="137" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                Hop 1 + Hop 2
              </text>

              {/* Node 3: Backend DB */}
              <rect
                x="358"
                y="96"
                width="110"
                height="58"
                rx="8"
                fill={showObservation ? toneSoft(activeRetry.tone) : 'var(--bg-elevated)'}
                stroke={showObservation ? toneColor(activeRetry.tone) : 'var(--border-strong)'}
                strokeWidth="1.7"
              />
              <text x="413" y="119" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                Backend Pool
              </text>
              <text x="413" y="137" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                Cap: 1,500 RPS
              </text>

              {/* Connectors at y=125 */}
              <line x1="140" y1="125" x2="186" y2="125" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#celllab-retry-acc)" />
              <line
                x1="310"
                y1="125"
                x2="352"
                y2="125"
                stroke={showObservation ? toneColor(activeRetry.tone) : 'var(--accent)'}
                strokeWidth="2.2"
                markerEnd={
                  showObservation && activeRetry.tone === 'ok'
                    ? 'url(#celllab-retry-ok)'
                    : showObservation && activeRetry.tone === 'danger'
                    ? 'url(#celllab-retry-bad)'
                    : 'url(#celllab-retry-acc)'
                }
              />

              {/* Edge-label pills strictly ABOVE/BELOW node boxes (y=60 and y=170) */}
              <rect x="112" y="58" width="114" height="22" rx="5" fill="var(--bg-elevated)" stroke="var(--accent-border)" />
              <text x="169" y="73" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                {showTopology ? (retryPolicy === 'blind' ? '3× Hop 1' : retryPolicy === 'exp-no-jitter' ? '2× Wave' : '1.05× Jitter') : 'Hop 1 Load'}
              </text>

              <rect x="274" y="170" width="136" height="22" rx="5" fill="var(--bg-elevated)" stroke={showObservation ? toneColor(activeRetry.tone) : 'var(--border-strong)'} />
              <text x="342" y="185" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill={showObservation ? toneColor(activeRetry.tone) : 'var(--text-secondary)'}>
                {showObservation ? `${activeRetry.effRps.toLocaleString()} eff RPS` : 'Predict R^D load'}
              </text>

              <text x="248" y="232" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="var(--text-muted)">
                {showObservation
                  ? `Policy: ${activeRetry.label}`
                  : 'Step 2 reveals effective RPS, goodput %, and recovery state'}
              </text>

              {/* Right Panel: Telemetry */}
              <rect x="496" y="14" width="330" height="242" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
              <text x="514" y="38" fontSize="11.5" fontWeight="700" fill="var(--text)">
                Observed Queue &amp; Goodput Metrics
              </text>

              {/* Metric rows */}
              <rect x="514" y="54" width="294" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="528" y="72" fontSize="9.5" fill="var(--text-muted)">Effective Arrival Rate vs. 1,500 Cap</text>
              <text x="528" y="89" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill={showObservation ? toneColor(activeRetry.tone) : 'var(--text)'}>
                {showObservation ? `${activeRetry.effRps.toLocaleString()} RPS (${(activeRetry.effRps / 1500).toFixed(1)}× cap)` : '? RPS'}
              </text>

              <rect x="514" y="106" width="294" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="528" y="124" fontSize="9.5" fill="var(--text-muted)">Useful Goodput &amp; P99 Latency</text>
              <text x="528" y="141" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill={showObservation ? toneColor(activeRetry.tone) : 'var(--text)'}>
                {showObservation ? `${activeRetry.goodputPct}% Goodput · P99 ${activeRetry.p99Ms} ms` : '? % Goodput'}
              </text>

              <rect
                x="514"
                y="162"
                width="294"
                height="40"
                rx="7"
                fill={showObservation ? toneSoft(activeRetry.tone) : 'var(--bg-subtle)'}
                stroke={showObservation ? toneColor(activeRetry.tone) : 'var(--border)'}
              />
              <text x="661" y="186" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill={showObservation ? toneColor(activeRetry.tone) : 'var(--text-muted)'}>
                {showObservation ? activeRetry.state : 'Awaiting Step 2 Observation'}
              </text>

              <text x="661" y="232" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
                Retry Budget ≤ 10% prevents positive-feedback saturation
              </text>
            </svg>
          )}

          {/* Preset 2 SVG: AIMD & Priority Load Shedding */}
          {presetId === 'load-shedding' && (
            <svg
              viewBox="0 0 840 270"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
              role="img"
              aria-label="Priority-based load shedding and Adaptive Concurrency AIMD under 2x overload surge"
            >
              <defs>
                <marker id="celllab-shed-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
                </marker>
                <marker id="celllab-shed-acc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
                </marker>
              </defs>

              <rect x="14" y="14" width="468" height="242" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
              <text x="30" y="38" fontSize="11.5" fontWeight="700" fill="var(--text)">
                2× Overload Surge (2,400 RPS Incoming → 1,200 RPS Capacity)
              </text>

              {/* Incoming Priority Tiers */}
              <rect x="28" y="58" width="154" height="44" rx="7" fill="var(--ok-soft)" stroke="var(--ok-border)" />
              <text x="105" y="77" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                CRITICAL_PLUS (600)
              </text>
              <text x="105" y="92" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
                Checkout / Auth writes
              </text>

              <rect x="28" y="112" width="154" height="44" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
              <text x="105" y="131" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                IMPORTANT (600)
              </text>
              <text x="105" y="146" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
                Cart &amp; profile updates
              </text>

              <rect x="28" y="166" width="154" height="44" rx="7" fill="var(--warn-soft)" stroke="var(--warn-border)" />
              <text x="105" y="185" textAnchor="middle" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--warn)">
                SHEDDABLE (1,200)
              </text>
              <text x="105" y="200" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">
                Recommendations / Logs
              </text>

              {/* Gate */}
              <rect x="228" y="88" width="114" height="92" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.7" />
              <text x="285" y="114" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                Ingress Gate
              </text>
              <text x="285" y="133" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--accent)">
                {showTopology ? (shedPolicy === 'fifo-none' ? 'Unbounded FIFO' : shedPolicy === 'static-cb' ? 'Trip @ 10% err' : 'AIMD + CoDel') : 'Select Policy'}
              </text>
              <text x="285" y="155" textAnchor="middle" fontSize="9" fill="var(--text-muted)">
                {showObservation ? `In-flight: ${activeShed.inFlight}` : 'Window: ?'}
              </text>

              {/* Worker Pool */}
              <rect
                x="376"
                y="94"
                width="92"
                height="80"
                rx="8"
                fill={showObservation ? toneSoft(activeShed.tone) : 'var(--bg-elevated)'}
                stroke={showObservation ? toneColor(activeShed.tone) : 'var(--border-strong)'}
                strokeWidth="1.6"
              />
              <text x="422" y="122" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                Workers
              </text>
              <text x="422" y="140" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                1,200 RPS
              </text>
              <text x="422" y="158" textAnchor="middle" fontSize="9" fill={showObservation ? toneColor(activeShed.tone) : 'var(--text-muted)'}>
                {showObservation ? `${activeShed.queueMs} ms Q` : '? ms Q'}
              </text>

              {/* Arrows */}
              <line x1="182" y1="80" x2="222" y2="112" stroke="var(--ok)" strokeWidth="1.8" markerEnd="url(#celllab-shed-ok)" />
              <line x1="182" y1="134" x2="222" y2="134" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#celllab-shed-acc)" />
              <line x1="182" y1="188" x2="222" y2="156" stroke="var(--warn)" strokeWidth="1.6" strokeDasharray="4 3" />
              <line x1="342" y1="134" x2="370" y2="134" stroke="var(--ok)" strokeWidth="2" markerEnd="url(#celllab-shed-ok)" />

              <text x="248" y="238" textAnchor="middle" fontSize="9.3" fontWeight="600" fill="var(--text-muted)">
                {showObservation ? `Active Mode: ${activeShed.label}` : 'Step 2 shows per-tier survival rate and queue delay'}
              </text>

              {/* Right Panel: Survival Bars */}
              <rect x="496" y="14" width="330" height="242" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
              <text x="514" y="38" fontSize="11.5" fontWeight="700" fill="var(--text)">
                Success Rate by Priority Tier
              </text>

              {[
                { label: 'CRITICAL_PLUS (600 RPS)', pct: activeShed.critPct, y: 60, color: 'var(--ok)' },
                { label: 'IMPORTANT (600 RPS)', pct: activeShed.impPct, y: 112, color: 'var(--accent)' },
                { label: 'SHEDDABLE (1,200 RPS)', pct: activeShed.shedPct, y: 164, color: 'var(--warn)' },
              ].map((row) => (
                <g key={row.label}>
                  <text x="514" y={row.y + 12} fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                    {row.label}
                  </text>
                  <text x="808" y={row.y + 12} textAnchor="end" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill={showObservation ? row.color : 'var(--text-muted)'}>
                    {showObservation ? `${row.pct}% served` : '? %'}
                  </text>
                  <rect x="514" y={row.y + 20} width="294" height="14" rx="5" fill="var(--bg-subtle)" stroke="var(--border)" />
                  {showObservation && (
                    <rect
                      x="514"
                      y={row.y + 20}
                      width={Math.max(4, Math.round((row.pct / 100) * 294))}
                      height="14"
                      rx="5"
                      fill={row.color}
                    />
                  )}
                </g>
              ))}

              <text x="661" y="236" textAnchor="middle" fontSize="9.2" fill="var(--text-muted)">
                {showObservation
                  ? `Queue Delay: ${activeShed.queueMs} ms · In-Flight Concurrency: ${activeShed.inFlight}`
                  : 'Shed excess low-priority calls before worker queues saturate'}
              </text>
            </svg>
          )}

          {/* Preset 3 SVG: Shuffle Sharding */}
          {presetId === 'shuffle-sharding' && (
            <svg
              viewBox="0 0 840 270"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
              role="img"
              aria-label="8-cell shuffle sharding blast radius diagram showing poisoned cells versus unaffected tenants"
            >
              <rect x="14" y="14" width="468" height="242" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
              <text x="30" y="38" fontSize="11.5" fontWeight="700" fill="var(--text)">
                8-Cell Fleet Status (Tenant A Poison Pill Injected)
              </text>

              {[0, 1, 2, 3, 4, 5, 6, 7].map((cellIdx) => {
                const col = cellIdx % 4;
                const row = Math.floor(cellIdx / 4);
                const x = 32 + col * 110;
                const y = 58 + row * 82;
                const isPoisoned = showObservation && activeTopo.poisonedCells.includes(cellIdx);
                return (
                  <g key={cellIdx}>
                    <rect
                      x={x}
                      y={y}
                      width="96"
                      height="66"
                      rx="8"
                      fill={isPoisoned ? 'var(--danger-soft)' : 'var(--ok-soft)'}
                      stroke={isPoisoned ? 'var(--danger)' : 'var(--ok)'}
                      strokeWidth="1.6"
                    />
                    <text x={x + 48} y={y + 26} textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                      Cell {cellIdx}
                    </text>
                    <text x={x + 48} y={y + 46} textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill={isPoisoned ? 'var(--danger)' : 'var(--ok)'}>
                      {showObservation ? (isPoisoned ? 'POISONED' : 'HEALTHY') : 'ACTIVE'}
                    </text>
                  </g>
                );
              })}

              <text x="248" y="238" textAnchor="middle" fontSize="9.3" fontWeight="600" fill="var(--text-muted)">
                {showObservation ? `Topology: ${activeTopo.label}` : 'Step 2 shows which cells fail when Tenant A triggers a poison pill'}
              </text>

              {/* Right Panel: Tenant Impact */}
              <rect x="496" y="14" width="330" height="242" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
              <text x="514" y="38" fontSize="11.5" fontWeight="700" fill="var(--text)">
                Tenant Blast-Radius Breakdown
              </text>

              <rect x="514" y="54" width="294" height="44" rx="7" fill="var(--danger-soft)" stroke="var(--danger-border)" />
              <text x="526" y="72" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                Tenant A (Poison Sender)
              </text>
              <text x="526" y="88" fontSize="9.1" fill="var(--text-secondary)">
                {topoMode === 'shuffle-c8-2' ? 'Mapped to {Cell 1, Cell 5} → 100% isolated' : topoMode === 'fixed-shards' ? 'Mapped to Partition 0 {Cell 0, 1}' : 'Shares all 8 cells with everyone'}
              </text>

              <rect x="514" y="106" width="294" height="44" rx="7" fill={topoMode === 'shared-pool' && showObservation ? 'var(--danger-soft)' : 'var(--ok-soft)'} stroke={topoMode === 'shared-pool' && showObservation ? 'var(--danger-border)' : 'var(--ok-border)'} />
              <text x="526" y="124" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill={topoMode === 'shared-pool' && showObservation ? 'var(--danger)' : 'var(--ok)'}>
                Tenant B (1-Cell Overlap Example)
              </text>
              <text x="526" y="140" fontSize="9.1" fill="var(--text-secondary)">
                {topoMode === 'shuffle-c8-2' ? 'Mapped to {Cell 1, Cell 3} → Failover to Cell 3' : topoMode === 'fixed-shards' ? 'Mapped to {Cell 2, Cell 3} → 100% healthy' : 'Both pools dead → Total outage'}
              </text>

              <rect
                x="514"
                y="160"
                width="294"
                height="56"
                rx="7"
                fill={showObservation ? toneSoft(activeTopo.tone) : 'var(--bg-subtle)'}
                stroke={showObservation ? toneColor(activeTopo.tone) : 'var(--border)'}
              />
              <text x="526" y="180" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {showObservation ? `Full Outage Blast Radius: ${activeTopo.fullOutageLabel}` : 'Blast Radius: ?'}
              </text>
              <text x="526" y="200" fontSize="9.4" fontFamily="var(--font-mono)" fill={showObservation ? toneColor(activeTopo.tone) : 'var(--text-muted)'}>
                {showObservation ? `Cells Impacted: ${activeTopo.affectedCellsLabel} · Up: ${activeTopo.healthyAccessLabel}` : 'Advance to Step 2 to measure overlap'}
              </text>

              <text x="661" y="238" textAnchor="middle" fontSize="9.1" fill="var(--text-muted)">
                C(8, 2) = 28 virtual shards using only 8 physical cells
              </text>
            </svg>
          )}
        </div>

        {/* Plain-English Glossary Strip */}
        <div className="panel-box" style={{ padding: '0.45rem 0.75rem', borderColor: 'var(--border)' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
            <strong>Lab Key:</strong> <strong>RPS</strong> = Requests Per Second; <strong>P99</strong> = 99th-percentile
            latency; <strong>Static Circuit Breaker</strong> = coarse all-or-nothing error cutoff;{' '}
            <strong>AIMD</strong> = Additive Increase, Multiplicative Decrease concurrency cap;{' '}
            <strong>CoDel</strong> = Controlled Delay (drops stale queued requests exceeding target delay);{' '}
            <strong>AZ</strong> = Availability Zone (isolated datacenter).
          </div>
        </div>

        {/* Step Narrative & Verdict Banner */}
        <div className={`lab-banner cell-lab-anim ${bannerClass}`}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
            {showVerdict ? (
              prediction === null || predictionMatched ? (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              ) : (
                <AlertTriangle size={17} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
              )
            ) : null}
            <div style={{ fontSize: '0.84rem' }}>
              <strong>{STEP_LABELS[step]}:</strong> {preset.stepSummaries[step]}
              {showVerdict && (
                <div style={{ marginTop: '0.35rem', fontWeight: 600 }}>
                  {prediction !== null &&
                    (predictionMatched
                      ? `Prediction Confirmed (${prediction.toUpperCase()}) — `
                      : `Prediction Revised (${prediction.toUpperCase()} → ${preset.correctChoice.toUpperCase()}) — `)}
                  {preset.verdictText}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </CustomLab>
  );
}
