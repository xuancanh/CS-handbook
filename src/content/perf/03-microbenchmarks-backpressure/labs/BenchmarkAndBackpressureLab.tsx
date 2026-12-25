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

type PresetId = 'bench-dce' | 'bench-thermal' | 'bp-unbounded' | 'bp-bounded';
type OptionId = 'a' | 'b' | 'c';

interface LabOption {
  id: OptionId;
  label: string;
}

interface LabPreset {
  id: PresetId;
  kind: 'benchmark' | 'backpressure';
  shortLabel: string;
  title: string;
  modeTag: string;
  questionStem: string;
  options: [LabOption, LabOption, LabOption];
  truth: OptionId;
  tone: 'danger' | 'warn' | 'ok';
  pipelineNodes: {
    label: string;
    sub: string;
    metric: string;
    tone: 'accent' | 'ok' | 'warn' | 'danger';
  }[];
  queueSeries?: {
    t: string;
    depth: number;
    waitMs: number;
    status: 'ok' | 'warn' | 'danger';
  }[];
  metrics: {
    label: string;
    sublabel: string;
    pct: number;
    display: string;
    tone: 'accent' | 'ok' | 'warn' | 'danger';
  }[];
  stepSummaries: [string, string, string, string];
  verdictTitle: string;
  verdictDetail: string;
}

const PRESETS: Record<PresetId, LabPreset> = {
  'bench-dce': {
    id: 'bench-dce',
    kind: 'benchmark',
    shortLabel: '1. Naive Loop (DCE)',
    title: 'Microbenchmark Trap: Dead-Code Elimination (DCE) & Constant Folding',
    modeTag: 'Compiler Trap · DCE',
    questionStem:
      'Prediction: A Rust benchmark loops 10,000 times calling hash_u64(42) without std::hint::black_box and discards the return value. What will the timer report compared to the true 48 ns/op steady-state cost?',
    options: [
      { id: 'a', label: '~0.2 ns/op (loop erased by DCE)' },
      { id: 'b', label: '~48 ns/op (true work measured)' },
      { id: 'c', label: '~190 ns/op (cache miss overhead)' },
    ],
    truth: 'a',
    tone: 'danger',
    pipelineNodes: [
      {
        label: '1. Source Loop',
        sub: '10,000x hash_u64(42)',
        metric: 'Unused return value',
        tone: 'accent',
      },
      {
        label: '2. Constant Fold',
        sub: 'Input 42 is compile-time',
        metric: 'Pure function proven',
        tone: 'warn',
      },
      {
        label: '3. Dead-Code Elim.',
        sub: 'No observable side effect',
        metric: 'Loop body deleted',
        tone: 'danger',
      },
      {
        label: '4. Emitted x86-64',
        sub: 'xor eax, eax; ret',
        metric: '0.2 ns/op timer noise',
        tone: 'danger',
      },
    ],
    metrics: [
      {
        label: 'Reported Latency',
        sublabel: 'Naive loop (DCE erased)',
        pct: 2,
        display: '0.2 ns/op',
        tone: 'danger',
      },
      {
        label: 'True Steady-State',
        sublabel: 'With black_box(in) + black_box(out)',
        pct: 64,
        display: '48.0 ns/op',
        tone: 'ok',
      },
      {
        label: 'Measurement Bias',
        sublabel: '240x artificial speedup',
        pct: 100,
        display: '-99.6% error',
        tone: 'warn',
      },
    ],
    stepSummaries: [
      'Inspect the benchmark setup: a pure function hash_u64(42) runs inside a 10,000-iteration timing loop, but its output is never passed to an opaque sink. Make your prediction above.',
      'Compiler trace: LLVM proves hash_u64(42) has no side effects and constant-folds the loop out of the Control Flow Graph, emitting an empty return instruction.',
      'Metric comparison: the harness measures 0.2 ns/op (empty timer delta) while the true hash work with std::hint::black_box on both input and output is 48.0 ns/op.',
      'Verdict: Without black_box, Dead-Code Elimination turns any pure computation into timer noise—producing a 240x illusion that disappears in production.',
    ],
    verdictTitle: 'Dead-Code Elimination Erased the Benchmark (0.2 ns vs. 48.0 ns)',
    verdictDetail:
      'Fix: Wrap inputs with black_box(&input) to defeat constant folding and pass accumulated results to black_box(acc) to force side-effect observability.',
  },
  'bench-thermal': {
    id: 'bench-thermal',
    kind: 'benchmark',
    shortLabel: '2. Cold JIT + Turbo Drift',
    title: 'Runtime & Silicon Drift: Cold On-Stack Replacement (OSR) + Turbo Boost Throttling',
    modeTag: 'JIT & DVFS Drift',
    questionStem:
      'Prediction: You time a parser with only 50 warmup iterations on a Central Processing Unit (CPU) whose Turbo Boost throttles from 4.8 GHz (PL2) to 2.9 GHz (PL1) under powersave Dynamic Voltage and Frequency Scaling (DVFS). What happens to ns/op?',
    options: [
      { id: 'a', label: 'Stable ~48 ns/op across epochs' },
      { id: 'b', label: 'Wild variance: 410 -> 31 -> 52 ns/op' },
      { id: 'c', label: 'Strictly faster on every epoch' },
    ],
    truth: 'b',
    tone: 'warn',
    pipelineNodes: [
      {
        label: '1. Cold + Powersave',
        sub: 'Interpreter + 1.4 GHz ramp',
        metric: '410 ns/op (8.5x slow)',
        tone: 'danger',
      },
      {
        label: '2. OSR Mid-Loop',
        sub: 'Tier-1 JIT without full inline',
        metric: '95 ns/op (2.0x slow)',
        tone: 'warn',
      },
      {
        label: '3. Peak Turbo (PL2)',
        sub: 'C2 JIT at 4.8 GHz burst',
        metric: '31 ns/op (optimistic)',
        tone: 'accent',
      },
      {
        label: '4. Thermal PL1',
        sub: 'Sustained 2.9 GHz throttle',
        metric: '52 ns/op (real floor)',
        tone: 'ok',
      },
    ],
    metrics: [
      {
        label: 'Epoch 1 (Cold/Ramp)',
        sublabel: 'Interpreter + DVFS lag',
        pct: 100,
        display: '410 ns/op',
        tone: 'danger',
      },
      {
        label: 'Epoch 3 (PL2 Burst)',
        sublabel: '4.8 GHz single-core Turbo',
        pct: 14,
        display: '31 ns/op',
        tone: 'accent',
      },
      {
        label: 'Epoch 4 (PL1 Steady)',
        sublabel: '2.9 GHz thermally throttled',
        pct: 23,
        display: '52 ns/op',
        tone: 'ok',
      },
    ],
    stepSummaries: [
      'Inspect the 4 runtime and silicon regimes: insufficient warmup mixes cold interpretation, On-Stack Replacement (OSR), short PL2 Turbo bursts, and thermal throttling. Predict above.',
      'Execution trace: Epoch 1 pays interpreter + 1.4 GHz frequency ramp (410 ns); Epoch 3 enjoys unsustainable 4.8 GHz Turbo (31 ns) before thermal limits force 2.9 GHz (52 ns).',
      'Metric breakdown: mixing cold JIT + Turbo burst + throttled clock yields a 68% Coefficient of Variation—making small 5% optimizations statistically invisible.',
      'Verdict: Fork fresh processes with adequate C2 warmup, pin to one core (taskset), set governor=performance, and disable Turbo Boost for reproducible A/B comparisons.',
    ],
    verdictTitle: 'JIT Tiers & DVFS Drift Create a 13x Span (31 ns to 410 ns)',
    verdictDetail:
      'Fix: Discard cold/OSR iterations via steady-state warmup, lock CPU frequency with cpupower frequency-set -g performance, and disable Turbo Boost during A/B runs.',
  },
  'bp-unbounded': {
    id: 'bp-unbounded',
    kind: 'backpressure',
    shortLabel: '3. Unbounded Queue Collapse',
    title: 'Backpressure Failure: Unbounded FIFO Queue + 2,000 ms Timeout + 1x Retries',
    modeTag: 'Metastable Collapse',
    questionStem:
      'Prediction: Service capacity is mu = 200 Requests Per Second (RPS) (S = 5 ms), SLO is 50 ms, queue is unbounded First-In First-Out (FIFO), and clients time out at 2,000 ms with 1x retry. Traffic spikes to 260 RPS for 10 s. What happens to useful goodput?',
    options: [
      { id: 'a', label: 'Goodput holds at 200 RPS; P99 ticks up' },
      { id: 'b', label: 'Queue grows; W > 2,000 ms -> 0 RPS goodput' },
      { id: 'c', label: 'Queue auto-caps at 10 requests' },
    ],
    truth: 'b',
    tone: 'danger',
    pipelineNodes: [
      {
        label: '1. Burst + Retries',
        sub: '260 -> 520 RPS arrival',
        metric: 'lambda = 2.6x capacity',
        tone: 'danger',
      },
      {
        label: '2. Unbounded FIFO',
        sub: 'Accepts all arrivals',
        metric: 'L grows to 1,200+ reqs',
        tone: 'warn',
      },
      {
        label: '3. Little’s Law Wait',
        sub: 'W = L / mu = 1,200 / 200',
        metric: 'W = 6,000 ms (> 2,000 ms)',
        tone: 'danger',
      },
      {
        label: '4. Zombie CPU Burn',
        sub: '100% CPU on expired work',
        metric: '0 RPS useful goodput',
        tone: 'danger',
      },
    ],
    queueSeries: [
      { t: 't=0s', depth: 2, waitMs: 10, status: 'ok' },
      { t: 't=2s', depth: 120, waitMs: 600, status: 'warn' },
      { t: 't=4s', depth: 360, waitMs: 1800, status: 'warn' },
      { t: 't=6s', depth: 680, waitMs: 3400, status: 'danger' },
      { t: 't=8s', depth: 1020, waitMs: 5100, status: 'danger' },
      { t: 't=10s', depth: 1240, waitMs: 6200, status: 'danger' },
    ],
    metrics: [
      {
        label: 'CPU Utilization',
        sublabel: '100% busy processing expired zombies',
        pct: 100,
        display: '100% busy',
        tone: 'warn',
      },
      {
        label: 'Useful Goodput',
        sublabel: 'Completed before 2,000 ms client timeout',
        pct: 2,
        display: '0 RPS (0%)',
        tone: 'danger',
      },
      {
        label: 'Queue Wait (W)',
        sublabel: 'Little’s Law W = L / 200 at t=10s',
        pct: 100,
        display: '6,200 ms',
        tone: 'danger',
      },
    ],
    stepSummaries: [
      'Inspect the overload scenario: mu = 200 RPS, burst lambda = 260 RPS, unbounded FIFO queue, and 2,000 ms client timeouts with 1x retry. Predict goodput above.',
      'Queue trace: Excess arrivals (+60 RPS, then +320 RPS once timeouts trigger retries) stack in the FIFO queue. By t=5s, L passes 400 so W = L/mu exceeds the 2,000 ms timeout.',
      'Metric breakdown: CPU Utilization stays pegged at 100%, yet Useful Goodput collapses to 0 RPS because every request completes after its caller already timed out!',
      'Verdict: Unbounded queues + generous timeouts create metastable collapse—even after the traffic burst stops, draining 1,240 zombie requests prolongs the outage.',
    ],
    verdictTitle: 'Metastable Collapse: 100% CPU Utilization, 0 RPS Useful Goodput',
    verdictDetail:
      'Little’s Law proves why: without bounding L, W = L / mu inevitably exceeds client timeouts, turning 100% of server cycles into wasted zombie work.',
  },
  'bp-bounded': {
    id: 'bp-bounded',
    kind: 'backpressure',
    shortLabel: '4. Bounded L<=10 (503 Shed)',
    title: 'Bounded Backpressure: Little’s Law Permit Cap (L_max = mu · W_max = 10) + Fast-Fail',
    modeTag: 'Little’s Law · SLO Safe',
    questionStem:
      'Prediction: Same mu = 200 RPS service and 260 RPS burst, but an admission semaphore caps in-flight concurrency at L_max = 10 (Little’s Law for W_max = 50 ms) and rejects excess in 0.1 ms with HTTP 503. What happens to goodput and accepted P99?',
    options: [
      { id: 'a', label: 'Goodput collapses to 0 RPS from 503s' },
      { id: 'b', label: 'Goodput holds 200 RPS; accepted P99 <= 50 ms' },
      { id: 'c', label: 'Accepted latency still hits 2,000 ms' },
    ],
    truth: 'b',
    tone: 'ok',
    pipelineNodes: [
      {
        label: '1. Burst Arrival',
        sub: '260 RPS hits admission gate',
        metric: '60 RPS above capacity',
        tone: 'warn',
      },
      {
        label: '2. Semaphore Cap',
        sub: 'L_max = mu * W_max = 10',
        metric: 'try_acquire() O(1)',
        tone: 'accent',
      },
      {
        label: '3. Fast-Fail Shed',
        sub: '60 RPS get HTTP 503 in 0.1 ms',
        metric: 'Zero zombie queue buildup',
        tone: 'ok',
      },
      {
        label: '4. Healthy Goodput',
        sub: '200 RPS finish inside SLO',
        metric: 'P99 = 48 ms (<= 50 ms)',
        tone: 'ok',
      },
    ],
    queueSeries: [
      { t: 't=0s', depth: 2, waitMs: 10, status: 'ok' },
      { t: 't=2s', depth: 10, waitMs: 48, status: 'ok' },
      { t: 't=4s', depth: 10, waitMs: 50, status: 'ok' },
      { t: 't=6s', depth: 10, waitMs: 49, status: 'ok' },
      { t: 't=8s', depth: 10, waitMs: 50, status: 'ok' },
      { t: 't=10s', depth: 10, waitMs: 48, status: 'ok' },
    ],
    metrics: [
      {
        label: 'Useful Goodput',
        sublabel: '100% of server capacity preserved',
        pct: 100,
        display: '200 RPS (100%)',
        tone: 'ok',
      },
      {
        label: 'Accepted P99',
        sublabel: 'Capped by L_max / mu = 10 / 200 = 50 ms',
        pct: 25,
        display: '48 ms (<= SLO)',
        tone: 'ok',
      },
      {
        label: 'Shed Latency',
        sublabel: '60 RPS rejected at admission gate',
        pct: 4,
        display: '0.1 ms (503)',
        tone: 'accent',
      },
    ],
    stepSummaries: [
      'Inspect the bounded admission controller: L_max = mu * W_max = 200 * 0.050 = 10 permits. Any request arriving when 10 permits are held fails fast in 0.1 ms. Predict above.',
      'Queue trace: Queue depth L plateaus immediately at 10 across t=2..10s instead of growing unboundedly. Admitted requests wait at most 50 ms.',
      'Metric breakdown: 200 RPS complete cleanly inside the 50 ms SLO (P99 = 48 ms), while the 60 RPS surplus receives instant HTTP 503 backpressure signals.',
      'Verdict: Bounding concurrency via Little’s Law converts catastrophic 0-goodput failure into graceful partial shedding—and recovers instantaneously when the burst ends.',
    ],
    verdictTitle: 'Little’s Law Cap Holds 200 RPS Goodput & P99 <= 50 ms Under Overload',
    verdictDetail:
      'Setting L_max = mu * W_max guarantees W <= W_max for every admitted request, while O(1) fast-fail shedding protects upstream callers from timeout amplification.',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Execution / Queue Trace',
  '3. Metric Breakdown',
  '4. Verdict & Law',
] as const;

function toneColors(tone: 'accent' | 'ok' | 'warn' | 'danger') {
  if (tone === 'ok') return { fill: 'var(--ok-soft)', stroke: 'var(--ok)' };
  if (tone === 'warn') return { fill: 'var(--warn-soft)', stroke: 'var(--warn)' };
  if (tone === 'danger') return { fill: 'var(--danger-soft)', stroke: 'var(--danger)' };
  return { fill: 'var(--accent-soft)', stroke: 'var(--accent)' };
}

export function BenchmarkAndBackpressureLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('bench-dce');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<OptionId | null>(null);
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
        '.bp-anim-target',
        { opacity: 0.55, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const showTrace = step >= 1;
  const showMetrics = step >= 2;
  const showVerdict = step >= 3;

  const predictionMatched = prediction !== null && prediction === preset.truth;

  const bannerClass = !showVerdict
    ? ''
    : preset.tone === 'ok'
    ? 'lab-banner--ok'
    : preset.tone === 'warn'
    ? 'lab-banner--warn'
    : 'lab-banner--danger';

  return (
    <CustomLab
      title="Microbenchmark Traps & Little’s Law Backpressure Simulator"
      badge="Perf Lab · POE"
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
            title="Reset to Step 0"
          >
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        {/* Scenario Preset Selector */}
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

        {/* Step Navigation Pills */}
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
        <div
          className="panel-box"
          style={{
            padding: '0.55rem 0.75rem',
            borderColor: prediction === null ? 'var(--accent-border)' : 'var(--border-strong)',
          }}
        >
          <div style={{ fontSize: '0.8rem', color: 'var(--text)', fontWeight: 600, marginBottom: '0.4rem' }}>
            {preset.questionStem}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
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
            {preset.options.map((opt) => (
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

        {/* Visual 1: Pipeline / Queue Execution Trace SVG */}
        <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '0.35rem',
              marginBottom: '0.35rem',
              fontSize: '0.76rem',
            }}
          >
            <strong className="mono" style={{ color: 'var(--text)' }}>
              {preset.title}
            </strong>
            <span className="status-pill">{preset.modeTag}</span>
          </div>

          <svg
            viewBox={preset.queueSeries ? '0 0 820 206' : '0 0 820 132'}
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
            role="img"
            aria-label={`Execution trace diagram for ${preset.title}`}
          >
            <defs>
              <marker id="bp-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)" />
              </marker>
            </defs>

            {/* 4-Stage Pipeline Row */}
            {preset.pipelineNodes.map((node, idx) => {
              const x = 18 + idx * 200;
              const y = 14;
              const w = 182;
              const h = 92;
              const reveal = idx === 0 || showTrace;
              const colors = reveal
                ? toneColors(node.tone)
                : { fill: 'var(--bg-subtle)', stroke: 'var(--border-strong)' };

              return (
                <g key={node.label} className="bp-anim-target">
                  <rect
                    x={x}
                    y={y}
                    width={w}
                    height={h}
                    rx={8}
                    fill={colors.fill}
                    stroke={colors.stroke}
                    strokeWidth="1.5"
                  />
                  <text
                    x={x + w / 2}
                    y={y + 22}
                    textAnchor="middle"
                    fontSize="10.4"
                    fontWeight="700"
                    fill={reveal ? colors.stroke : 'var(--text-muted)'}
                  >
                    {node.label}
                  </text>
                  <text
                    x={x + w / 2}
                    y={y + 42}
                    textAnchor="middle"
                    fontSize="9.1"
                    fill="var(--text-secondary)"
                  >
                    {reveal ? node.sub : 'Advance to Step 2'}
                  </text>
                  <rect
                    x={x + 10}
                    y={y + 56}
                    width={w - 20}
                    height={24}
                    rx={5}
                    fill="var(--bg-elevated)"
                    stroke="var(--border)"
                  />
                  <text
                    x={x + w / 2}
                    y={y + 72}
                    textAnchor="middle"
                    fontSize="9.2"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={reveal ? colors.stroke : 'var(--text-faint)'}
                  >
                    {reveal ? node.metric : '?'}
                  </text>
                  {idx < 3 && (
                    <line
                      x1={x + w + 2}
                      y1={y + h / 2}
                      x2={x + w + 16}
                      y2={y + h / 2}
                      stroke="var(--text-muted)"
                      strokeWidth="1.5"
                      markerEnd="url(#bp-arr)"
                    />
                  )}
                </g>
              );
            })}

            {/* Optional Queue Depth L(t) vs Time Strip for Backpressure Presets */}
            {preset.queueSeries && (
              <g transform="translate(18, 120)">
                <rect
                  x="0"
                  y="0"
                  width="784"
                  height="74"
                  rx="8"
                  fill="var(--bg-subtle)"
                  stroke="var(--border)"
                />
                <text x="14" y="19" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  In-Flight Queue Depth L(t) &amp; Wait W = L / 200 RPS (Client Timeout = 2,000 ms, SLO = 50 ms)
                </text>
                {preset.queueSeries.map((pt, idx) => {
                  const cx = 20 + idx * 127;
                  const c = showTrace
                    ? toneColors(pt.status)
                    : { fill: 'var(--bg-elevated)', stroke: 'var(--border-strong)' };
                  return (
                    <g key={pt.t} className="bp-anim-target">
                      <rect
                        x={cx}
                        y="28"
                        width="116"
                        height="36"
                        rx="5"
                        fill={c.fill}
                        stroke={c.stroke}
                        strokeWidth="1.2"
                      />
                      <text
                        x={cx + 58}
                        y="43"
                        textAnchor="middle"
                        fontSize="9.2"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                        fill="var(--text)"
                      >
                        {pt.t}: {showTrace ? `L=${pt.depth}` : 'L=?'}
                      </text>
                      <text
                        x={cx + 58}
                        y="57"
                        textAnchor="middle"
                        fontSize="8.8"
                        fontFamily="var(--font-mono)"
                        fill={showTrace ? c.stroke : 'var(--text-faint)'}
                      >
                        {showTrace ? `W=${pt.waitMs} ms` : 'W=?'}
                      </text>
                    </g>
                  );
                })}
              </g>
            )}
          </svg>
        </div>

        {/* Visual 2: Quantitative Metric Breakdown */}
        <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem', fontSize: '0.76rem' }}>
            <strong className="mono">
              {showMetrics ? 'Measured Impact Breakdown' : 'Measured Impact Breakdown (Advance to Step 3 to reveal)'}
            </strong>
            <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
              {preset.kind === 'benchmark' ? 'Steady-state target: 48 ns/op' : 'Target capacity: 200 RPS, SLO <= 50 ms'}
            </span>
          </div>

          <div className="metric-bars">
            {preset.metrics.map((m) => {
              const barColor =
                m.tone === 'ok'
                  ? 'var(--ok)'
                  : m.tone === 'warn'
                  ? 'var(--warn)'
                  : m.tone === 'danger'
                  ? 'var(--danger)'
                  : 'var(--accent)';
              return (
                <div key={m.label} className="metric-row bp-anim-target">
                  <div>
                    <div className="metric-label">{m.label}</div>
                    <div className="metric-sub">{m.sublabel}</div>
                  </div>
                  <div className="metric-track">
                    <div
                      className="metric-fill"
                      style={{
                        width: showMetrics ? `${m.pct}%` : '4%',
                        background: showMetrics ? barColor : 'var(--border-strong)',
                      }}
                    />
                  </div>
                  <div className="metric-value mono">{showMetrics ? m.display : '?'}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Narrative Step Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.82rem' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
            {showVerdict ? (
              preset.tone === 'ok' ? (
                <CheckCircle2 size={16} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              ) : (
                <AlertTriangle size={16} style={{ color: preset.tone === 'warn' ? 'var(--warn)' : 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
              )
            ) : null}
            <div>
              <strong>{STEP_LABELS[step]}:</strong> {preset.stepSummaries[step]}
              {showVerdict && (
                <div style={{ marginTop: '0.35rem', paddingTop: '0.35rem', borderTop: '1px solid var(--border)' }}>
                  <div className="mono" style={{ fontWeight: 700, fontSize: '0.78rem' }}>
                    {preset.verdictTitle}
                  </div>
                  <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
                    {preset.verdictDetail}
                  </div>
                  {prediction !== null && (
                    <div style={{ marginTop: '0.25rem', fontSize: '0.78rem', fontWeight: 600 }}>
                      Your prediction:{' '}
                      <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)' }}>
                        {predictionMatched ? 'Matched observed behavior!' : 'Diverged — compare Step 2 & Step 3 metrics above.'}
                      </span>
                    </div>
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
