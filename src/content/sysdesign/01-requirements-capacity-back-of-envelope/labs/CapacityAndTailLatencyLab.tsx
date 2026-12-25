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

type PresetId = 'mm1-cliff' | 'fanout-tail' | 'hedged-budget';
type ChoiceId = 'a' | 'b' | 'c';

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
  'mm1-cliff': {
    id: 'mm1-cliff',
    shortLabel: '1. M/M/1 Saturation Cliff',
    title: 'Little’s Law (L = λW) & M/M/1 Queueing Knee',
    subtitle: 'Worker pool capacity μ = 1,000 RPS (mean service time S = 1.0 ms)',
    question:
      'If arrival rate λ rises from 50% (500 RPS) to 95% (950 RPS) of capacity (< 2× traffic), how much does M/M/1 mean response time W grow?',
    options: [
      { id: 'a', label: 'Roughly 1.9× (scales linearly with arrival rate)' },
      { id: 'b', label: 'Exactly 10× (2.0 ms → 20.0 ms via S / (1 − ρ))' },
      { id: 'c', label: 'Stays near 1.0 ms until utilization reaches 100%' },
    ],
    correctChoice: 'b',
    stepSummaries: [
      'Inspect the baseline pool (μ = 1,000 RPS, S = 1.0 ms). Lock in your prediction above before stepping into the queueing curve.',
      'Utilization ρ = λ / μ measures how busy the server is. At ρ = 0.50, spare headroom is 50%; at ρ = 0.95, headroom shrinks 10× to just 5%.',
      'By M/M/1 queueing theory, mean sojourn time W = S / (1 − ρ). Queueing delay dominates once ρ passes ~0.75–0.80, blowing W from 2.0 ms to 20.0 ms and Little’s Law concurrency L from 1 to 19 in-flight requests.',
      'Verdict: Keep steady-state utilization below 70–75% so transient 3×–5× traffic bursts or garbage-collection pauses do not push ρ → 1.',
    ],
    verdictText:
      'At ρ = 0.95, W = 1.0 / (1 − 0.95) = 20.0 ms (10× baseline at ρ = 0.50), and L = 950 × 0.020 = 19 concurrent requests.',
  },
  'fanout-tail': {
    id: 'fanout-tail',
    shortLabel: '2. Fan-Out P99 Amplification',
    title: 'Parallel Scatter–Gather Tail Amplification: 1 − (1 − p)^k',
    subtitle: 'Parent waits for ALL k leaf backends; each leaf has p = 1% slow tail (120 ms vs. 8 ms)',
    question:
      'With k = 100 parallel shards each having a 1% chance (p = 0.01) of a 120 ms tail response, what % of parent requests hit the 120 ms tail?',
    options: [
      { id: 'a', label: 'Still 1.0% (because the 100 shard calls run in parallel)' },
      { id: 'b', label: 'About 10.0% (tail probability grows sublinearly)' },
      { id: 'c', label: 'About 63.4% (computed from 1 − 0.99¹⁰⁰)' },
    ],
    correctChoice: 'c',
    stepSummaries: [
      'A search aggregator fans out synchronously to k leaf shards in parallel and cannot reply until the slowest shard finishes. Make your prediction first.',
      'Even though shards execute concurrently, the parent latency equals max(T₁, T₂, …, Tₖ). The parent is fast ONLY if ALL k shards stay under the tail threshold.',
      'Probability all k shards are fast is (1 − p)^k. For p = 0.01 and k = 100: 0.99¹⁰⁰ ≈ 0.366, so 1 − 0.366 = 63.4% of parent requests experience the 120 ms tail!',
      'Verdict: High fan-out turns rare leaf P99 jitter into the common-case parent median/P65. Cutting tail amplification requires hedged requests, partial results, or shallower fan-out.',
    ],
    verdictText:
      '1 − (1 − 0.01)^100 = 63.4% of parent requests hit ≥ 1 slow shard; even k = 10 turns P99 into 9.6%.',
  },
  'hedged-budget': {
    id: 'hedged-budget',
    shortLabel: '3. Hedged Request Budget',
    title: 'Dean & Barroso Hedged Requests: Tail Trimming vs. Overload',
    subtitle: 'Single read service: P50 = 8 ms, P95 = 22 ms, P99 = 140 ms at ρ₀ = 0.65 baseline utilization',
    question:
      'If an engineer lowers the hedge delay from P95 (22 ms) down to P50 (8 ms) at 65% baseline load, what happens?',
    options: [
      { id: 'a', label: 'P99 drops safely with almost zero extra backend CPU' },
      { id: 'b', label: 'Extra +50% duplicate traffic drives ρ to 0.975, triggering a queue cliff' },
      { id: 'c', label: 'Backend utilization drops by 50% due to faster cancellations' },
    ],
    correctChoice: 'b',
    stepSummaries: [
      'Hedged requests send a backup read to another replica if the primary has not answered by a delay threshold. Predict the effect of hedging at P50 vs. P95.',
      'Compare the extra traffic overhead: hedging after P95 fires only on the slowest 5% of requests (+5% load: ρ = 0.65 → 0.683), whereas hedging at P50 duplicates half of all requests (+50% load).',
      'At P95, the backup sees an uncontended replica and trims P99 from 140 ms down to ~30 ms. At P50, +50% extra RPS pushes ρ = 0.65 × 1.50 = 0.975—driving M/M/1 response time W = S / (1 − ρ) 14× higher!',
      'Verdict: Always cap hedged/tied request budgets at ≤ 2%–5% (trigger at P95 or higher) and disable hedging immediately when backend utilization rises.',
    ],
    verdictText:
      'Hedging at P95 adds +5% load (ρ = 0.683) and cuts P99 by ~79%; hedging at P50 adds +50% load (ρ = 0.975) and explodes queue delay.',
  },
};

const STEP_LABELS = [
  '0. Predict (POE)',
  '1. System Parameters',
  '2. Observe Curve / Math',
  '3. Explain & Guardrail',
] as const;

type HedgeMode = 'none' | 'p95' | 'p50';

export function CapacityAndTailLatencyLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('mm1-cliff');
  const [step, setStep] = useState<number>(0); // Initialize cleanly at Step 0 (POE)
  const [prediction, setPrediction] = useState<ChoiceId | null>(null);

  // Interactive parameter controls for Observe step
  const [rhoChoice, setRhoChoice] = useState<number>(0.95);
  const [fanoutK, setFanoutK] = useState<number>(100);
  const [hedgeMode, setHedgeMode] = useState<HedgeMode>('p95');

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
        '.cap-lab-anim',
        { opacity: 0.6, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, rhoChoice, fanoutK, hedgeMode, reducedMotion] }
  );

  // Derived metrics for each preset
  const serviceMs = 1.0;
  const muRps = 1000;
  const activeLambda = Math.round(muRps * rhoChoice);
  const mm1MeanW = serviceMs / (1 - rhoChoice);
  const mm1QueueWait = mm1MeanW - serviceMs;
  const littlesL = (activeLambda * (mm1MeanW / 1000));

  const leafP = 0.01;
  const fanoutTailPct = (1 - Math.pow(1 - leafP, fanoutK)) * 100;
  const allFastPct = 100 - fanoutTailPct;

  const baseRho = 0.65;
  const hedgeStats: Record<
    HedgeMode,
    { label: string; extraLoadPct: number; effRho: number; effW: number; p99Ms: number; tone: 'accent' | 'ok' | 'danger' }
  > = {
    none: {
      label: 'No Hedging (Baseline)',
      extraLoadPct: 0,
      effRho: baseRho,
      effW: 8.0 / (1 - baseRho) * 0.35, // scaled reference
      p99Ms: 140,
      tone: 'accent',
    },
    p95: {
      label: 'Hedge at P95 (22 ms)',
      extraLoadPct: 5,
      effRho: Number((baseRho * 1.05).toFixed(3)),
      effW: 8.0 / (1 - baseRho * 1.05) * 0.35,
      p99Ms: 30,
      tone: 'ok',
    },
    p50: {
      label: 'Hedge at P50 (8 ms)',
      extraLoadPct: 50,
      effRho: Number((baseRho * 1.5).toFixed(3)),
      effW: 8.0 / (1 - baseRho * 1.5) * 0.35,
      p99Ms: 320,
      tone: 'danger',
    },
  };

  const activeHedge = hedgeStats[hedgeMode];
  const showParams = step >= 1;
  const showCurve = step >= 2;
  const showVerdict = step >= 3;
  const predictionMatched = prediction !== null && prediction === preset.correctChoice;

  const bannerClass = !showVerdict
    ? ''
    : prediction === null || predictionMatched
    ? 'lab-banner--ok'
    : 'lab-banner--warn';

  return (
    <CustomLab
      title="Capacity, Queueing Cliffs & Tail-Latency Simulator"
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
              setRhoChoice(0.95);
              setFanoutK(100);
              setHedgeMode('p95');
            }}
            title="Reset to Step 0"
          >
            <RotateCcw size={13} /> Reset
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {/* Preset Selector + Step Pills */}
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

        {/* Interactive Controls + SVG Visualization */}
        <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '0.5rem',
              marginBottom: '0.4rem',
            }}
          >
            <strong className="mono" style={{ fontSize: '0.8rem', color: 'var(--text)' }}>
              {preset.title}
            </strong>

            {presetId === 'mm1-cliff' && (
              <div className="prim-controls">
                <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  Test ρ:
                </span>
                {[0.5, 0.8, 0.95, 0.99].map((r) => (
                  <button
                    key={r}
                    type="button"
                    className={`step-btn ${rhoChoice === r ? 'active' : ''}`}
                    onClick={() => setRhoChoice(r)}
                  >
                    {Math.round(r * 100)}%
                  </button>
                ))}
              </div>
            )}

            {presetId === 'fanout-tail' && (
              <div className="prim-controls">
                <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  Shards k:
                </span>
                {[1, 10, 50, 100, 200].map((k) => (
                  <button
                    key={k}
                    type="button"
                    className={`step-btn ${fanoutK === k ? 'active' : ''}`}
                    onClick={() => setFanoutK(k)}
                  >
                    k={k}
                  </button>
                ))}
              </div>
            )}

            {presetId === 'hedged-budget' && (
              <div className="prim-controls">
                <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  Policy:
                </span>
                {(['none', 'p95', 'p50'] as HedgeMode[]).map((m) => (
                  <button
                    key={m}
                    type="button"
                    className={`step-btn ${hedgeMode === m ? 'active' : ''}`}
                    onClick={() => setHedgeMode(m)}
                  >
                    {m === 'none' ? 'No Hedge' : m === 'p95' ? 'Hedge @ P95' : 'Hedge @ P50'}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Preset-Specific SVG Canvas */}
          {presetId === 'mm1-cliff' && (
            <svg
              viewBox="0 0 840 270"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
              role="img"
              aria-label="M/M/1 queueing latency curve showing response time exploding as utilization approaches 100 percent"
            >
              <defs>
                <marker id="lab-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
                </marker>
              </defs>

              {/* Left Panel: Arrival -> Queue -> Server */}
              <rect x="14" y="14" width="380" height="242" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
              <text x="30" y="38" fontSize="11.5" fontWeight="700" fill="var(--text)">
                Queue Pipeline &amp; Little’s Law (L = λW)
              </text>

              <rect x="28" y="64" width="110" height="48" rx="7" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
              <text x="83" y="84" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                λ = {showParams ? `${activeLambda} RPS` : '? RPS'}
              </text>
              <text x="83" y="101" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">
                ρ = {Math.round(rhoChoice * 100)}% load
              </text>

              <line x1="138" y1="88" x2="178" y2="88" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#lab-arr-accent)" />
              <rect x="184" y="64" width="84" height="48" rx="7" fill={rhoChoice >= 0.9 ? 'var(--danger-soft)' : 'var(--warn-soft)'} stroke={rhoChoice >= 0.9 ? 'var(--danger)' : 'var(--warn)'} strokeWidth="1.5" />
              <text x="226" y="84" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                Queue
              </text>
              <text x="226" y="101" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                {showCurve ? `Wq=${mm1QueueWait.toFixed(1)}ms` : 'Wq = ?'}
              </text>

              <line x1="268" y1="88" x2="296" y2="88" stroke="var(--accent)" strokeWidth="2" markerEnd="url(#lab-arr-accent)" />
              <rect x="302" y="64" width="78" height="48" rx="7" fill="var(--ok-soft)" stroke="var(--ok)" strokeWidth="1.5" />
              <text x="341" y="84" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                μ=1000
              </text>
              <text x="341" y="101" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ok)">
                S=1.0ms
              </text>

              {/* Readout cards */}
              <rect x="28" y="134" width="166" height="106" rx="8" fill="var(--bg-elevated)" stroke="var(--border)" />
              <text x="42" y="156" fontSize="10" fontWeight="700" fill="var(--text-muted)">
                SOJOURN TIME W = S/(1−ρ)
              </text>
              <text x="42" y="186" fontSize="22" fontWeight="700" fontFamily="var(--font-mono)" fill={showCurve && rhoChoice >= 0.9 ? 'var(--danger)' : 'var(--accent)'}>
                {showCurve ? `${mm1MeanW.toFixed(1)} ms` : '— ms'}
              </text>
              <text x="42" y="210" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                {showCurve ? `${(mm1MeanW / 2.0).toFixed(1)}× vs ρ=50% (2.0 ms)` : 'Advance to Step 2 to compute'}
              </text>
              <text x="42" y="226" fontSize="9.2" fill="var(--text-muted)">
                Headroom = {Math.round((1 - rhoChoice) * 100)}%
              </text>

              <rect x="206" y="134" width="174" height="106" rx="8" fill="var(--bg-elevated)" stroke="var(--border)" />
              <text x="220" y="156" fontSize="10" fontWeight="700" fill="var(--text-muted)">
                CONCURRENCY L = λW
              </text>
              <text x="220" y="186" fontSize="22" fontWeight="700" fontFamily="var(--font-mono)" fill={showCurve && littlesL >= 10 ? 'var(--danger)' : 'var(--teal)'}>
                {showCurve ? `${littlesL.toFixed(1)} req` : '— req'}
              </text>
              <text x="220" y="210" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                {showCurve ? `${activeLambda}/s × ${(mm1MeanW / 1000).toFixed(3)}s` : 'In-flight tasks / sockets'}
              </text>
              <text x="220" y="226" fontSize="9.2" fill="var(--text-muted)">
                Holds for ANY arrival dist.
              </text>

              {/* Right Panel: Bar Comparison across utilizations */}
              <rect x="410" y="14" width="416" height="242" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
              <text x="428" y="38" fontSize="11.5" fontWeight="700" fill="var(--text)">
                M/M/1 Latency Explosion Across Utilization Regimes
              </text>

              {[
                { r: 0.5, label: 'ρ = 50% (500 RPS)', w: 2.0, barW: 12, tone: 'var(--ok)' },
                { r: 0.8, label: 'ρ = 80% (800 RPS)', w: 5.0, barW: 26, tone: 'var(--accent)' },
                { r: 0.9, label: 'ρ = 90% (900 RPS)', w: 10.0, barW: 52, tone: 'var(--warn)' },
                { r: 0.95, label: 'ρ = 95% (950 RPS)', w: 20.0, barW: 96, tone: 'var(--danger)' },
                { r: 0.99, label: 'ρ = 99% (990 RPS)', w: 100.0, barW: 152, tone: 'var(--danger)' },
              ].map((row, idx) => {
                const y = 58 + idx * 37;
                const isSelected = Math.abs(row.r - rhoChoice) < 0.005;
                return (
                  <g key={row.label} className="cap-lab-anim">
                    <rect
                      x="426"
                      y={y}
                      width="384"
                      height="30"
                      rx="6"
                      fill={isSelected ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
                      stroke={isSelected ? 'var(--accent)' : 'var(--border)'}
                    />
                    <text x="436" y={y + 19} fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                      {row.label}
                    </text>
                    <rect
                      x="568"
                      y={y + 8}
                      width={showCurve ? row.barW : 10}
                      height="14"
                      rx="3"
                      fill={showCurve ? row.tone : 'var(--border-strong)'}
                    />
                    <text x="802" y={y + 19} textAnchor="end" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill={showCurve ? row.tone : 'var(--text-muted)'}>
                      {showCurve ? `${row.w.toFixed(1)} ms` : '? ms'}
                    </text>
                  </g>
                );
              })}
            </svg>
          )}

          {presetId === 'fanout-tail' && (
            <svg
              viewBox="0 0 840 270"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
              role="img"
              aria-label="Parallel fan-out tail amplification showing parent P99 probability climbing from 1 percent to 63.4 percent at k equals 100 shards"
            >
              <defs>
                <marker id="lab-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
                </marker>
                <marker id="lab-arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--danger)" />
                </marker>
              </defs>

              {/* Left Panel: Fan-Out Topology */}
              <rect x="14" y="14" width="380" height="242" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="1.4" />
              <text x="30" y="38" fontSize="11.5" fontWeight="700" fill="var(--text)">
                Scatter–Gather Barrier (k = {fanoutK} Shards)
              </text>

              <rect x="28" y="100" width="110" height="60" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
              <text x="83" y="125" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                Parent API
              </text>
              <text x="83" y="144" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
                Waits for ALL {fanoutK}
              </text>

              {/* Fan-out lines clear of labels */}
              {[0, 1, 2, 3].map((idx) => {
                const targetY = 66 + idx * 44;
                const isTailShard = idx === 3 && showCurve && fanoutK >= 10;
                return (
                  <g key={idx}>
                    <line
                      x1="138"
                      y1="130"
                      x2="226"
                      y2={targetY + 16}
                      stroke={isTailShard ? 'var(--danger)' : 'var(--ok)'}
                      strokeWidth="1.8"
                      markerEnd={isTailShard ? 'url(#lab-arr-danger)' : 'url(#lab-arr-ok)'}
                    />
                    <rect
                      x="232"
                      y={targetY}
                      width="146"
                      height="32"
                      rx="6"
                      fill={isTailShard ? 'var(--danger-soft)' : 'var(--ok-soft)'}
                      stroke={isTailShard ? 'var(--danger)' : 'var(--ok)'}
                      strokeWidth="1.4"
                    />
                    <text x="305" y={targetY + 20} textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                      {idx < 3
                        ? `Shard ${idx + 1}: 8 ms`
                        : isTailShard
                        ? `Shard ${fanoutK}: 120 ms!`
                        : `Shard ${fanoutK}: 8 ms`}
                    </text>
                  </g>
                );
              })}

              {/* Right Panel: Exact Amplification Table */}
              <rect x="410" y="14" width="416" height="242" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
              <text x="428" y="38" fontSize="11.5" fontWeight="700" fill="var(--text)">
                Parent Tail Probability: 1 − (1 − 0.01)^k
              </text>

              <rect x="428" y="54" width="184" height="76" rx="8" fill="var(--ok-soft)" stroke="var(--ok-border)" />
              <text x="442" y="75" fontSize="9.8" fontWeight="700" fill="var(--ok)">
                ALL {fanoutK} FAST (0.99^{fanoutK})
              </text>
              <text x="442" y="110" fontSize="22" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ok)">
                {showCurve ? `${allFastPct.toFixed(1)}%` : '— %'}
              </text>

              <rect x="624" y="54" width="186" height="76" rx="8" fill="var(--danger-soft)" stroke="var(--danger-border)" />
              <text x="638" y="75" fontSize="9.8" fontWeight="700" fill="var(--danger)">
                ≥ 1 SLOW SHARD (120 ms)
              </text>
              <text x="638" y="110" fontSize="22" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                {showCurve ? `${fanoutTailPct.toFixed(1)}%` : '— %'}
              </text>

              {[
                { k: 1, pct: 1.0 },
                { k: 10, pct: 9.6 },
                { k: 50, pct: 39.5 },
                { k: 100, pct: 63.4 },
              ].map((row, idx) => {
                const y = 144 + idx * 26;
                const active = row.k === fanoutK;
                return (
                  <g key={row.k} className="cap-lab-anim">
                    <rect
                      x="428"
                      y={y}
                      width="382"
                      height="21"
                      rx="4"
                      fill={active ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
                      stroke={active ? 'var(--accent)' : 'var(--border)'}
                    />
                    <text x="438" y={y + 14} fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                      k = {row.k}
                    </text>
                    <rect
                      x="510"
                      y={y + 5}
                      width={showCurve ? Math.max(4, row.pct * 2.8) : 6}
                      height="11"
                      rx="3"
                      fill={showCurve ? (row.pct > 30 ? 'var(--danger)' : 'var(--warn)') : 'var(--border-strong)'}
                    />
                    <text x="802" y={y + 14} textAnchor="end" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                      {showCurve ? `${row.pct.toFixed(1)}% slow` : '? %'}
                    </text>
                  </g>
                );
              })}
            </svg>
          )}

          {presetId === 'hedged-budget' && (
            <svg
              viewBox="0 0 840 270"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 840, margin: '0 auto' }}
              role="img"
              aria-label="Hedged request timeline comparing no hedging, hedging at P95 with 5 percent extra load, and hedging at P50 causing overload"
            >
              <rect x="14" y="14" width="812" height="242" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
              <text x="32" y="38" fontSize="11.5" fontWeight="700" fill="var(--text)">
                Selected Policy: {activeHedge.label} (Baseline ρ₀ = 65%)
              </text>

              {/* Top metric cards */}
              <rect x="32" y="54" width="246" height="72" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="46" y="75" fontSize="10" fontWeight="700" fill="var(--text-muted)">
                EXTRA HEDGE TRAFFIC
              </text>
              <text x="46" y="108" fontSize="21" fontWeight="700" fontFamily="var(--font-mono)" fill={showParams ? (activeHedge.extraLoadPct > 10 ? 'var(--danger)' : 'var(--ok)') : 'var(--text-muted)'}>
                {showParams ? `+${activeHedge.extraLoadPct}% RPS` : '— %'}
              </text>

              <rect x="296" y="54" width="246" height="72" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="310" y="75" fontSize="10" fontWeight="700" fill="var(--text-muted)">
                EFFECTIVE UTILIZATION ρ
              </text>
              <text x="310" y="108" fontSize="21" fontWeight="700" fontFamily="var(--font-mono)" fill={showCurve ? (activeHedge.effRho >= 0.9 ? 'var(--danger)' : 'var(--accent)') : 'var(--text-muted)'}>
                {showCurve ? `${(activeHedge.effRho * 100).toFixed(1)}%` : '— %'}
              </text>

              <rect x="560" y="54" width="248" height="72" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="574" y="75" fontSize="10" fontWeight="700" fill="var(--text-muted)">
                EFFECTIVE PARENT P99
              </text>
              <text x="574" y="108" fontSize="21" fontWeight="700" fontFamily="var(--font-mono)" fill={showCurve ? (activeHedge.p99Ms > 100 ? 'var(--danger)' : 'var(--ok)') : 'var(--text-muted)'}>
                {showCurve ? `${activeHedge.p99Ms} ms` : '— ms'}
              </text>

              {/* Comparison rows */}
              {(['none', 'p95', 'p50'] as HedgeMode[]).map((m, idx) => {
                const stat = hedgeStats[m];
                const y = 142 + idx * 35;
                const selected = m === hedgeMode;
                const toneColor =
                  stat.tone === 'ok' ? 'var(--ok)' : stat.tone === 'danger' ? 'var(--danger)' : 'var(--accent)';
                return (
                  <g key={m} className="cap-lab-anim">
                    <rect
                      x="32"
                      y={y}
                      width="776"
                      height="28"
                      rx="6"
                      fill={selected ? 'var(--accent-soft)' : 'var(--bg-subtle)'}
                      stroke={selected ? 'var(--accent)' : 'var(--border)'}
                    />
                    <text x="46" y={y + 18} fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                      {stat.label}
                    </text>
                    <text x="296" y={y + 18} fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                      {showParams ? `Load +${stat.extraLoadPct}% → ρ=${(stat.effRho * 100).toFixed(1)}%` : 'Load: ?'}
                    </text>
                    <rect
                      x="510"
                      y={y + 8}
                      width={showCurve ? Math.min(185, stat.p99Ms * 0.55) : 10}
                      height="12"
                      rx="3"
                      fill={showCurve ? toneColor : 'var(--border-strong)'}
                    />
                    <text x="794" y={y + 18} textAnchor="end" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill={showCurve ? toneColor : 'var(--text-muted)'}>
                      {showCurve ? `P99 = ${stat.p99Ms} ms` : 'P99 = ?'}
                    </text>
                  </g>
                );
              })}
            </svg>
          )}
        </div>

        {/* Step Explanation & Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && (prediction === null || predictionMatched) && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && prediction !== null && !predictionMatched && (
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
                <span>{preset.verdictText}</span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--warn)', fontWeight: 700 }}>
                    {predictionMatched
                      ? 'Prediction matched ✓'
                      : `You predicted ${prediction.toUpperCase()}; answer is ${preset.correctChoice.toUpperCase()}`}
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
