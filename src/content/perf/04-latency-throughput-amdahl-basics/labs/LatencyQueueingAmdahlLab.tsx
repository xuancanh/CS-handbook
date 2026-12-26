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
  | 'amdahl-serial-wall'
  | 'usl-coherence-collapse'
  | 'littles-law-accumulation'
  | 'mm1-queueing-knee';

type OptionId = 'a' | 'b' | 'c';

interface LabOption {
  id: OptionId;
  label: string;
}

interface CurvePoint {
  xLabel: string;
  yValue: number;
  yDisplay: string;
  tone: 'accent' | 'ok' | 'warn' | 'danger';
}

interface BreakdownCard {
  label: string;
  detail: string;
  metric: string;
  tone: 'accent' | 'ok' | 'warn' | 'danger';
}

interface MetricRow {
  label: string;
  sublabel: string;
  pct: number;
  display: string;
  tone: 'accent' | 'ok' | 'warn' | 'danger';
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  modeTag: string;
  chartTitle: string;
  yAxisMax: number;
  yUnitLabel: string;
  questionStem: string;
  options: [LabOption, LabOption, LabOption];
  truth: OptionId;
  tone: 'danger' | 'warn' | 'ok';
  points: CurvePoint[];
  cards: [BreakdownCard, BreakdownCard, BreakdownCard];
  metrics: [MetricRow, MetricRow, MetricRow];
  stepSummaries: [string, string, string, string];
  verdictTitle: string;
  verdictDetail: string;
}

function amdahlSpeedup(p: number, n: number): number {
  return 1 / ((1 - p) + p / n);
}

function uslSpeedup(alpha: number, beta: number, n: number): number {
  return n / (1 + alpha * (n - 1) + beta * n * (n - 1));
}

function mm1ResponseMs(serviceMs: number, rho: number): number {
  return serviceMs / (1 - rho);
}

const PRESETS: Record<PresetId, LabPreset> = {
  'amdahl-serial-wall': {
    id: 'amdahl-serial-wall',
    shortLabel: '1. Amdahl Serial Wall',
    title: 'Amdahl’s Law: 20% Serial Bottleneck vs. 64 CPU Cores',
    modeTag: 'Fixed-Workload Ceiling',
    chartTitle: 'Speedup S(N) = 1 / ((1 - p) + p/N), p = 0.80',
    yAxisMax: 6,
    yUnitLabel: 'Speedup (×)',
    questionStem:
      'Prediction: A request pipeline has an 80% parallelizable portion (p = 0.80) and a 20% serialized global lock/merge step (1 - p = 0.20). You scale from N = 1 to N = 64 Central Processing Unit (CPU) cores. What speedup S(64) does Amdahl’s Law deliver?',
    options: [
      { id: 'a', label: '~51.2× speedup (80% of 64 cores)' },
      { id: 'b', label: '~4.71× speedup (capped below 5.0× wall)' },
      { id: 'c', label: '~12.8× speedup (logarithmic scaling)' },
    ],
    truth: 'b',
    tone: 'warn',
    points: [
      { xLabel: 'N=1', yValue: amdahlSpeedup(0.8, 1), yDisplay: '1.00×', tone: 'accent' },
      { xLabel: 'N=2', yValue: amdahlSpeedup(0.8, 2), yDisplay: '1.67×', tone: 'accent' },
      { xLabel: 'N=4', yValue: amdahlSpeedup(0.8, 4), yDisplay: '2.50×', tone: 'ok' },
      { xLabel: 'N=8', yValue: amdahlSpeedup(0.8, 8), yDisplay: '3.33×', tone: 'warn' },
      { xLabel: 'N=16', yValue: amdahlSpeedup(0.8, 16), yDisplay: '4.00×', tone: 'warn' },
      { xLabel: 'N=64', yValue: amdahlSpeedup(0.8, 64), yDisplay: '4.71×', tone: 'danger' },
    ],
    cards: [
      {
        label: '1. Serial Fraction (1 - p)',
        detail: '20% locked/single-thread stage never shrinks',
        metric: '0.200 × T(1) floor',
        tone: 'danger',
      },
      {
        label: '2. Parallel Fraction (p / N)',
        detail: '80% parallel stage shrinks 64× to 0.0125 × T(1)',
        metric: '0.80 / 64 = 0.0125',
        tone: 'ok',
      },
      {
        label: '3. Asymptotic Ceiling (N → ∞)',
        detail: 'Even infinite cores leave 20% runtime untouched',
        metric: 'S_max = 1 / 0.20 = 5.00×',
        tone: 'warn',
      },
    ],
    metrics: [
      {
        label: 'Speedup at N = 8 cores',
        sublabel: '1 / (0.20 + 0.80/8) = 1 / 0.30',
        pct: 55,
        display: '3.33×',
        tone: 'accent',
      },
      {
        label: 'Speedup at N = 64 cores',
        sublabel: '8× more hardware yields only +41% speedup',
        pct: 78,
        display: '4.71×',
        tone: 'warn',
      },
      {
        label: 'Core Efficiency at N = 64',
        sublabel: '4.71 / 64 cores productively utilized',
        pct: 7,
        display: '7.4% eff.',
        tone: 'danger',
      },
    ],
    stepSummaries: [
      'Inspect the workload split: p = 0.80 parallel work and 1 - p = 0.20 strictly serial work. Predict S(64) above before revealing the curve.',
      'Step 2 reveals the formula breakdown: at N = 64, parallel time collapses from 0.80 to 0.0125, leaving the 0.20 serial term as 94% of total latency.',
      'Step 3 compares scaling efficiency: moving from 8 cores to 64 cores (8× hardware spend) improves speedup only from 3.33× to 4.71× (7.4% core efficiency).',
      'Verdict: Beyond ~8–16 cores, buying bigger servers hits Amdahl’s wall. Attack the serial fraction (1 - p) first via lock sharding or batching.',
    ],
    verdictTitle: 'Amdahl Ceiling Confirmed: S(64) = 4.71× < 5.00× Asymptote',
    verdictDetail:
      'Every 1% reduction in the serial fraction (1 - p) raises the ceiling dramatically more than doubling CPU core counts.',
  },
  'usl-coherence-collapse': {
    id: 'usl-coherence-collapse',
    shortLabel: '2. USL Retrograde Collapse',
    title: 'Gunther’s Universal Scalability Law (USL): Contention + Coherence Chatter',
    modeTag: 'Retrograde Peak N* = 22',
    chartTitle: 'Throughput C(N) = N / (1 + α(N-1) + βN(N-1)), α=0.03, β=0.002',
    yAxisMax: 12,
    yUnitLabel: 'Capacity (×)',
    questionStem:
      'Prediction: Adding to serial contention (α = 0.03), cross-core cache-coherency invalidations introduce quadratic pairwise chatter (β = 0.002). As you scale from N = 16 to N = 64 cores, what happens to total throughput C(N)?',
    options: [
      { id: 'a', label: 'Plateaus flat near ~33× (Amdahl limit)' },
      { id: 'b', label: 'Peaks near N* = 22 (~8.61×) then drops at N = 64 (~5.84×)' },
      { id: 'c', label: 'Grows linearly as long as CPU < 100%' },
    ],
    truth: 'b',
    tone: 'danger',
    points: [
      { xLabel: 'N=1', yValue: uslSpeedup(0.03, 0.002, 1), yDisplay: '1.00×', tone: 'accent' },
      { xLabel: 'N=8', yValue: uslSpeedup(0.03, 0.002, 8), yDisplay: '6.05×', tone: 'ok' },
      { xLabel: 'N=16', yValue: uslSpeedup(0.03, 0.002, 16), yDisplay: '8.29×', tone: 'ok' },
      { xLabel: 'N*=22', yValue: uslSpeedup(0.03, 0.002, 22), yDisplay: '8.61×', tone: 'accent' },
      { xLabel: 'N=32', yValue: uslSpeedup(0.03, 0.002, 32), yDisplay: '8.12×', tone: 'warn' },
      { xLabel: 'N=64', yValue: uslSpeedup(0.03, 0.002, 64), yDisplay: '5.84×', tone: 'danger' },
    ],
    cards: [
      {
        label: '1. Contention Term α(N - 1)',
        detail: 'Linear queueing on shared locks (α = 0.03)',
        metric: '1.89 at N = 64',
        tone: 'warn',
      },
      {
        label: '2. Coherence Term β·N(N - 1)',
        detail: 'Quadratic O(N²) MESI RFO / consensus sync (β = 0.002)',
        metric: '8.06 at N = 64!',
        tone: 'danger',
      },
      {
        label: '3. Optimal Peak N*',
        detail: 'N* = √((1 - α) / β) = √(0.97 / 0.002) ≈ 22',
        metric: 'C(22) = 8.61× peak',
        tone: 'ok',
      },
    ],
    metrics: [
      {
        label: 'Peak Throughput (N* = 22)',
        sublabel: 'Maximum safe concurrency before coherence dominates',
        pct: 86,
        display: '8.61×',
        tone: 'ok',
      },
      {
        label: 'Overscaled (N = 64 cores)',
        sublabel: '32% LESS throughput than N = 22 despite 3× cores!',
        pct: 58,
        display: '5.84×',
        tone: 'danger',
      },
      {
        label: 'Coherence Penalty at N = 64',
        sublabel: 'β·N(N-1) = 8.064 dominates denominator 10.954',
        pct: 74,
        display: '73.6% overhead',
        tone: 'warn',
      },
    ],
    stepSummaries: [
      'Inspect the USL parameters: linear contention α = 0.03 and quadratic cross-core coherence β = 0.002. Predict whether C(N) plateaus or goes retrograde.',
      'Step 2 isolates the denominator terms at N = 64: linear contention contributes 1.89, while quadratic O(N²) cache-coherence chatter explodes to 8.064.',
      'Step 3 compares N* = 22 (8.61×) vs. N = 64 (5.84×): adding 42 extra cores destroys 32% of system throughput!',
      'Verdict: Retrograde scaling explains why pinning threads to one Non-Uniform Memory Access (NUMA) socket or sharding shared 64 B cache lines can double throughput by using FEWER cores.',
    ],
    verdictTitle: 'Retrograde Collapse: N = 64 (5.84×) Performs Worse Than N = 8 (6.05×)',
    verdictDetail:
      'Unlike Amdahl’s monotone plateau, USL proves nonzero β (cache-line ping-pong, cross-node quorum sync) forces an optimal peak N*.',
  },
  'littles-law-accumulation': {
    id: 'littles-law-accumulation',
    shortLabel: '3. Little’s Law Accumulation',
    title: 'Little’s Law (L = λ·W): How Slow Downstream Latency Exhausts Pools',
    modeTag: 'Conservation Law',
    chartTitle: 'In-Flight Concurrency L = λ · W at Constant λ = 500 RPS',
    yAxisMax: 150,
    yUnitLabel: 'In-Flight L',
    questionStem:
      'Prediction: A service sustains λ = 500 Requests Per Second (RPS). A database regression increases average response time from W = 10 ms to W = 250 ms while arrival rate λ remains 500 RPS. What happens to average in-flight concurrency L?',
    options: [
      { id: 'a', label: 'L stays at 5 requests (λ did not increase)' },
      { id: 'b', label: 'L jumps 25× from 5 to 125 in-flight requests' },
      { id: 'c', label: 'L drops to 2 because work finishes slower' },
    ],
    truth: 'b',
    tone: 'warn',
    points: [
      { xLabel: '10ms', yValue: 5, yDisplay: 'L = 5', tone: 'ok' },
      { xLabel: '25ms', yValue: 12.5, yDisplay: 'L = 12.5', tone: 'ok' },
      { xLabel: '50ms', yValue: 25, yDisplay: 'L = 25', tone: 'accent' },
      { xLabel: '100ms', yValue: 50, yDisplay: 'L = 50', tone: 'warn' },
      { xLabel: '150ms', yValue: 75, yDisplay: 'L = 75', tone: 'warn' },
      { xLabel: '250ms', yValue: 125, yDisplay: 'L = 125', tone: 'danger' },
    ],
    cards: [
      {
        label: '1. Healthy Baseline (W = 10 ms)',
        detail: '500 req/s × 0.010 s = 5 active slots',
        metric: 'L = 5 / 64 pool',
        tone: 'ok',
      },
      {
        label: '2. Pool Saturation (W = 128 ms)',
        detail: '500 req/s × 0.128 s = 64 active slots',
        metric: 'L = 64 (100% pool!)',
        tone: 'warn',
      },
      {
        label: '3. Regression State (W = 250 ms)',
        detail: '500 req/s × 0.250 s = 125 active slots',
        metric: 'L = 125 (61 queued!)',
        tone: 'danger',
      },
    ],
    metrics: [
      {
        label: 'Baseline Concurrency (10 ms)',
        sublabel: '500 RPS × 0.010 s (8% of 64-slot pool)',
        pct: 4,
        display: 'L = 5',
        tone: 'ok',
      },
      {
        label: 'Degraded Concurrency (250 ms)',
        sublabel: '500 RPS × 0.250 s (195% of 64-slot pool)',
        pct: 100,
        display: 'L = 125',
        tone: 'danger',
      },
      {
        label: 'Concurrency Amplification',
        sublabel: 'Zero traffic spike — pure latency slowdown',
        pct: 80,
        display: '25× jump',
        tone: 'warn',
      },
    ],
    stepSummaries: [
      'Inspect the scenario: traffic rate λ = 500 RPS is flat, yet downstream W rises from 10 ms to 250 ms. Predict how L changes above.',
      'Step 2 traces Little’s Law L = λ · W: even without extra traffic, slower completions cause requests to overlap in flight 25× longer.',
      'Step 3 compares against a 64-thread pool: at W = 128 ms the pool hits 100% occupancy; at W = 250 ms, 64 threads block and 61 requests queue up.',
      'Verdict: Latency regressions masquerade as traffic spikes in thread/connection pools! Size pools with L_max = λ · W_target and enforce fast timeouts.',
    ],
    verdictTitle: 'Little’s Law Verified: L = 500 × 0.250 s = 125 Concurrent Requests (25×)',
    verdictDetail:
      'Because L = λ · W holds for ANY stable distribution, a 25× latency regression consumes 25× memory, sockets, and worker threads at constant RPS.',
  },
  'mm1-queueing-knee': {
    id: 'mm1-queueing-knee',
    shortLabel: '4. M/M/1 Queueing Knee',
    title: 'M/M/1 Queueing Physics: Non-Linear Blowup Past ρ = 80% Utilization',
    modeTag: '1 / (1 - ρ) Cliff',
    chartTitle: 'Mean Response Time W = S / (1 - ρ), S = 5 ms (μ = 200 RPS)',
    yAxisMax: 110,
    yUnitLabel: 'Latency (ms)',
    questionStem:
      'Prediction: A single M/M/1 worker has mean service time S = 5 ms (capacity μ = 200 RPS). Arrival rate rises from λ = 100 RPS (ρ = 50%) to λ = 190 RPS (ρ = 95%). By what factor does mean response time W = S / (1 - ρ) increase?',
    options: [
      { id: 'a', label: '1.9× slower (10 ms → 19 ms, linear with load)' },
      { id: 'b', label: '10× slower (10 ms → 100 ms, queueing knee cliff)' },
      { id: 'c', label: '38× slower (5 ms → 190 ms)' },
    ],
    truth: 'b',
    tone: 'danger',
    points: [
      { xLabel: 'ρ=20%', yValue: mm1ResponseMs(5, 0.2), yDisplay: '6.3ms', tone: 'ok' },
      { xLabel: 'ρ=50%', yValue: mm1ResponseMs(5, 0.5), yDisplay: '10ms', tone: 'ok' },
      { xLabel: 'ρ=70%', yValue: mm1ResponseMs(5, 0.7), yDisplay: '16.7ms', tone: 'accent' },
      { xLabel: 'ρ=80%', yValue: mm1ResponseMs(5, 0.8), yDisplay: '25ms', tone: 'warn' },
      { xLabel: 'ρ=90%', yValue: mm1ResponseMs(5, 0.9), yDisplay: '50ms', tone: 'danger' },
      { xLabel: 'ρ=95%', yValue: mm1ResponseMs(5, 0.95), yDisplay: '100ms', tone: 'danger' },
    ],
    cards: [
      {
        label: '1. Comfort Zone (ρ = 50%)',
        detail: 'S = 5 ms + Queue Wait W_q = 5 ms',
        metric: 'W = 10.0 ms (2× S)',
        tone: 'ok',
      },
      {
        label: '2. Queueing Knee (ρ = 80%)',
        detail: 'S = 5 ms + Queue Wait W_q = 20 ms',
        metric: 'W = 25.0 ms (5× S)',
        tone: 'warn',
      },
      {
        label: '3. Knee Explosion (ρ = 95%)',
        detail: 'S = 5 ms + Queue Wait W_q = 95 ms (95% waiting!)',
        metric: 'W = 100.0 ms (20× S)',
        tone: 'danger',
      },
    ],
    metrics: [
      {
        label: 'Response Time at ρ = 50%',
        sublabel: '5 ms service + 5 ms queue wait (L_q = 0.5)',
        pct: 10,
        display: '10.0 ms',
        tone: 'ok',
      },
      {
        label: 'Response Time at ρ = 80%',
        sublabel: '5 ms service + 20 ms queue wait (L_q = 3.2)',
        pct: 25,
        display: '25.0 ms',
        tone: 'warn',
      },
      {
        label: 'Response Time at ρ = 95%',
        sublabel: '10× worse than ρ = 50%! (L_q = 18.05)',
        pct: 100,
        display: '100.0 ms',
        tone: 'danger',
      },
    ],
    stepSummaries: [
      'Inspect the M/M/1 worker: service time S = 5 ms (μ = 200 RPS). Load increases from ρ = 50% to ρ = 95%. Make your prediction above.',
      'Step 2 reveals the queue wait split: at ρ = 50%, half of total time is waiting (5 ms); at ρ = 95%, 95% of response time is pure queue wait (95 ms)!',
      'Step 3 compares the curve: W jumps from 10 ms at ρ = 50% to 100 ms at ρ = 95%—a 10× latency explosion from a 1.9× traffic increase.',
      'Verdict: Never target 95% utilization on latency-sensitive services. Keep steady-state fleet utilization under 65–70% so burst variance does not trigger the 1/(1 - ρ) cliff.',
    ],
    verdictTitle: 'M/M/1 Cliff Confirmed: +45% Utilization (50% → 95%) = 10× Latency',
    verdictDetail:
      'Random Poisson arrivals cluster into micro-bursts; as ρ → 1, the server lacks idle slack to drain micro-bursts, turning queue wait into the dominant term.',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Model Breakdown',
  '3. Curve & Metrics',
  '4. Staff Verdict',
] as const;

function toneColors(tone: 'accent' | 'ok' | 'warn' | 'danger') {
  if (tone === 'ok') return { fill: 'var(--ok-soft)', stroke: 'var(--ok)' };
  if (tone === 'warn') return { fill: 'var(--warn-soft)', stroke: 'var(--warn)' };
  if (tone === 'danger') return { fill: 'var(--danger-soft)', stroke: 'var(--danger)' };
  return { fill: 'var(--accent-soft)', stroke: 'var(--accent)' };
}

export function LatencyQueueingAmdahlLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('amdahl-serial-wall');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<OptionId | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];
  const showTrace = step >= 1;
  const showMetrics = step >= 2;
  const showVerdict = step >= 3;
  const predictionMatched = prediction === preset.truth;

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.lqa-anim-target',
        { opacity: 0.65, y: 5 },
        {
          opacity: 1,
          y: 0,
          duration: 0.24,
          stagger: 0.04,
          ease: 'power2.out',
          overwrite: 'auto',
        }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const bannerClass = !showVerdict
    ? ''
    : preset.tone === 'ok'
    ? 'lab-banner--ok'
    : preset.tone === 'warn'
    ? 'lab-banner--warn'
    : 'lab-banner--danger';

  // Chart geometry inside left SVG panel (x: 14..464, y: 10..220)
  const plotLeft = 68;
  const plotRight = 440;
  const plotTop = 46;
  const plotBottom = 186;
  const plotW = plotRight - plotLeft;
  const plotH = plotBottom - plotTop;

  const pointCoords = preset.points.map((pt, idx) => {
    const px = plotLeft + (idx / Math.max(1, preset.points.length - 1)) * plotW;
    const py = plotBottom - Math.min(1, pt.yValue / preset.yAxisMax) * plotH;
    return { ...pt, px, py };
  });

  const polylineStr = pointCoords.map((p) => `${p.px.toFixed(1)},${p.py.toFixed(1)}`).join(' ');

  return (
    <CustomLab
      title="Scalability Laws, Little’s Law & M/M/1 Queueing Knee Lab"
      badge="Step-0 POE Simulator"
      actions={
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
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
            title="Reset current scenario"
          >
            <RotateCcw size={13} />
          </button>
        </div>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        {/* Scenario Presets */}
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

        {/* Visual 1: Interactive SVG Curve & Stage Decomposition */}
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
            viewBox="0 0 820 230"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
            role="img"
            aria-label={`Interactive scalability and queueing curve for ${preset.title}`}
          >
            {/* Left Panel: Curve Plot */}
            <rect
              x="14"
              y="10"
              width="450"
              height="210"
              rx="9"
              fill="var(--bg-subtle)"
              stroke="var(--border)"
              strokeWidth="1.2"
            />
            <text x="28" y="29" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {preset.chartTitle}
            </text>

            {/* Horizontal grid lines */}
            {[0, 0.5, 1].map((frac) => {
              const gy = plotBottom - frac * plotH;
              const val = Math.round(frac * preset.yAxisMax * 10) / 10;
              return (
                <g key={frac}>
                  <line
                    x1={plotLeft}
                    y1={gy}
                    x2={plotRight}
                    y2={gy}
                    stroke="var(--border)"
                    strokeDasharray={frac === 0 ? undefined : '3 3'}
                  />
                  <text
                    x={plotLeft - 8}
                    y={gy + 3.5}
                    textAnchor="end"
                    fontSize="8.8"
                    fontFamily="var(--font-mono)"
                    fill="var(--text-muted)"
                  >
                    {val}
                  </text>
                </g>
              );
            })}

            {/* Y-axis label */}
            <text
              x="26"
              y={(plotTop + plotBottom) / 2}
              transform={`rotate(-90 26 ${(plotTop + plotBottom) / 2})`}
              textAnchor="middle"
              fontSize="8.8"
              fontFamily="var(--font-mono)"
              fill="var(--text-muted)"
            >
              {preset.yUnitLabel}
            </text>

            {/* Curve line (revealed at Step >= 2, or dimmed preview at Step 0-1) */}
            <polyline
              points={polylineStr}
              fill="none"
              stroke={showMetrics ? 'var(--accent)' : 'var(--border-strong)'}
              strokeWidth={showMetrics ? 2.4 : 1.5}
              strokeDasharray={showMetrics ? undefined : '4 4'}
              opacity={showMetrics ? 1 : 0.45}
            />

            {/* Data points */}
            {pointCoords.map((pt, idx) => {
              const colors = toneColors(pt.tone);
              const revealed = idx === 0 || showMetrics;
              return (
                <g key={pt.xLabel} className="lqa-anim-target">
                  <circle
                    cx={pt.px}
                    cy={revealed ? pt.py : plotBottom - 16}
                    r={revealed ? 5 : 4}
                    fill={revealed ? colors.stroke : 'var(--bg-elevated)'}
                    stroke="var(--bg-elevated)"
                    strokeWidth="1.5"
                  />
                  <text
                    x={pt.px}
                    y={plotBottom + 16}
                    textAnchor="middle"
                    fontSize="8.8"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="var(--text-muted)"
                  >
                    {pt.xLabel}
                  </text>
                  {revealed && (
                    <text
                      x={pt.px}
                      y={Math.max(plotTop + 10, pt.py - 9)}
                      textAnchor="middle"
                      fontSize="8.6"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill={colors.stroke}
                    >
                      {pt.yDisplay}
                    </text>
                  )}
                </g>
              );
            })}

            {/* Right Panel: 3-Stage Analytical Decomposition */}
            <rect
              x="478"
              y="10"
              width="328"
              height="210"
              rx="9"
              fill="var(--bg-subtle)"
              stroke="var(--border)"
              strokeWidth="1.2"
            />
            <text x="492" y="29" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {showTrace ? 'Analytical Decomposition' : 'Analytical Decomposition (Step 2)'}
            </text>

            {preset.cards.map((card, idx) => {
              const cy = 40 + idx * 58;
              const revealCard = showTrace;
              const c = revealCard
                ? toneColors(card.tone)
                : { fill: 'var(--bg-elevated)', stroke: 'var(--border-strong)' };

              return (
                <g key={card.label} className="lqa-anim-target">
                  <rect
                    x="490"
                    y={cy}
                    width="304"
                    height="50"
                    rx="7"
                    fill={c.fill}
                    stroke={c.stroke}
                    strokeWidth="1.3"
                  />
                  <text x="500" y={cy + 17} fontSize="9.6" fontWeight="700" fill={revealCard ? c.stroke : 'var(--text-muted)'}>
                    {card.label}
                  </text>
                  <text
                    x="784"
                    y={cy + 17}
                    textAnchor="end"
                    fontSize="9.2"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={revealCard ? c.stroke : 'var(--text-faint)'}
                  >
                    {revealCard ? card.metric : '?'}
                  </text>
                  <text x="500" y={cy + 36} fontSize="8.9" fill="var(--text-secondary)">
                    {revealCard ? card.detail : 'Make a prediction above, then click Next →'}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Visual 2: Quantitative Metric Comparison Bars */}
        <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '0.4rem',
              fontSize: '0.76rem',
            }}
          >
            <strong className="mono">
              {showMetrics ? 'Quantitative Impact Comparison' : 'Quantitative Impact Comparison (Advance to Step 3)'}
            </strong>
            <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
              Step {step + 1} of 4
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
                <div key={m.label} className="metric-row lqa-anim-target">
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
                <AlertTriangle
                  size={16}
                  style={{ color: preset.tone === 'warn' ? 'var(--warn)' : 'var(--danger)', flexShrink: 0, marginTop: 2 }}
                />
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
                        {predictionMatched
                          ? 'Matched observed curve!'
                          : 'Diverged — inspect Step 2 decomposition & Step 3 numbers above.'}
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
