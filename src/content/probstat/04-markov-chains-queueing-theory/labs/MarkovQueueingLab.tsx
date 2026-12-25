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

type PresetId = 'mm1-knee' | 'mg1-heavy-cv' | 'spectral-bottleneck' | 'littles-law-pooling';

interface PredictionOption {
  id: 'a' | 'b' | 'c' | 'd';
  label: string;
}

interface QueueRowData {
  label: string;
  sublabel: string;
  serviceMs: number;
  waitMs: number;
  inFlightL: number;
  lambdaPerSec: number;
  stage: 1 | 2 | 3; // step at which this row unlocks
  tone: 'teal' | 'accent' | 'warn' | 'danger' | 'ok';
}

interface LabPreset {
  id: PresetId;
  kind: 'queue' | 'markov';
  title: string;
  shortLabel: string;
  paramSummary: string;
  questionStem: string;
  options: PredictionOption[];
  correctId: 'a' | 'b' | 'c' | 'd';
  stepSummaries: [string, string, string, string];
  verdictDetail: string;
  maxScaleMs?: number;
  queueRows?: QueueRowData[];
}

const PRESETS: Record<PresetId, LabPreset> = {
  'mm1-knee': {
    id: 'mm1-knee',
    kind: 'queue',
    title: 'M/M/1 Utilization Knee: ρ = 0.50 → 0.80 → 0.90 (E[S] = 10 ms)',
    shortLabel: '1. Utilization Knee (ρ=0.9)',
    paramSummary: 'M/M/1 (C_v² = 1) · E[S] = 10 ms (μ = 100 req/s) · λ rises 50 → 80 → 90 req/s',
    questionStem:
      'Traffic on an M/M/1 service (E[S] = 10 ms, μ = 100 req/s) rises less than 2× from ρ = 0.50 to ρ = 0.90. Predict how mean queue wait W_q and total latency W = E[S] + W_q change:',
    options: [
      { id: 'a', label: 'W_q grows ~1.8× (10 → 18 ms) because arrival rate λ grew 1.8×' },
      { id: 'b', label: 'W_q jumps 9× (10 → 90 ms) and total W jumps 5× (20 → 100 ms)' },
      { id: 'c', label: 'W_q stays near 10 ms as long as utilization ρ remains strictly < 1' },
      { id: 'd', label: 'W_q doubles to 20 ms while queue length L stays constant at 2 jobs' },
    ],
    correctId: 'b',
    maxScaleMs: 110,
    queueRows: [
      {
        label: 'Baseline ρ = 0.50',
        sublabel: 'λ = 50 req/s · 1/(1−ρ) = 2×',
        serviceMs: 10,
        waitMs: 10,
        inFlightL: 1.0,
        lambdaPerSec: 50,
        stage: 1,
        tone: 'ok',
      },
      {
        label: 'Busy ρ = 0.80',
        sublabel: 'λ = 80 req/s · 1/(1−ρ) = 5×',
        serviceMs: 10,
        waitMs: 40,
        inFlightL: 4.0,
        lambdaPerSec: 80,
        stage: 2,
        tone: 'warn',
      },
      {
        label: 'Knee ρ = 0.90',
        sublabel: 'λ = 90 req/s · 1/(1−ρ) = 10×',
        serviceMs: 10,
        waitMs: 90,
        inFlightL: 9.0,
        lambdaPerSec: 90,
        stage: 2,
        tone: 'danger',
      },
      {
        label: 'Near-Saturation ρ = 0.95',
        sublabel: 'λ = 95 req/s · W = 200 ms',
        serviceMs: 10,
        waitMs: 190,
        inFlightL: 19.0,
        lambdaPerSec: 95,
        stage: 3,
        tone: 'danger',
      },
    ],
    stepSummaries: [
      'Inspect the M/M/1 baseline: service time E[S] = 10 ms is fixed, and arrival rate λ is always below capacity μ = 100 req/s. Predict how W_q scales from ρ = 0.50 to ρ = 0.90.',
      'Step 1 (Baseline ρ = 0.50): With 50% headroom, detailed balance π_k = (1−ρ)ρ^k gives L = ρ/(1−ρ) = 1.0 job in system, W_q = 10 ms wait, and W = 20 ms total.',
      'Step 2 (Utilization Knee): Moving ρ from 0.50 → 0.90 shrinks spare headroom (1−ρ) by 5× (0.50 → 0.10). M/M/1 wait W_q = [ρ/(1−ρ)]·E[S] explodes 9× (10 → 90 ms) and L jumps to 9.0 jobs!',
      'Verdict: Even a 5% extra push to ρ = 0.95 doubles latency again to W = 200 ms (L = 19 jobs via Little’s Law). Production SLOs cap single-queue utilization near 70–80% for this exact reason.',
    ],
    verdictDetail:
      'M/M/1 W_q = [ρ/(1−ρ)]·E[S] jumps 9× (10 → 90 ms) from ρ = 0.50 to 0.90, and L = λW grows from 1.0 to 9.0 jobs.',
  },
  'mg1-heavy-cv': {
    id: 'mg1-heavy-cv',
    kind: 'queue',
    title: 'M/G/1 Pollaczek–Khinchine: Variance Explosion at Fixed ρ = 0.80 & E[S] = 10 ms',
    shortLabel: '2. Variance Trap (C_v²=6)',
    paramSummary: 'All queues have ρ = 0.80, λ = 80 req/s, E[S] = 10 ms — ONLY service variance C_v² changes',
    questionStem:
      'At fixed ρ = 0.80 and fixed mean E[S] = 10 ms, 96% of requests take 5 ms while 4% hit a 130 ms Garbage Collection (GC) pause (C_v² = 6.0). Predict how M/G/1 wait W_q compares to M/D/1 (C_v² = 0) and M/M/1 (C_v² = 1):',
    options: [
      { id: 'a', label: 'Wait stays ~40 ms because Pollaczek–Khinchine depends only on mean E[S] and ρ' },
      { id: 'b', label: 'Wait increases slightly by +4% (to 41.6 ms) since only 4% of requests pause' },
      { id: 'c', label: 'Wait explodes to 140 ms (3.5× M/M/1 and 7× M/D/1) due to (1 + C_v²)/2' },
      { id: 'd', label: 'Wait drops below M/M/1 because 96% of requests finish in 5 ms' },
    ],
    correctId: 'c',
    maxScaleMs: 165,
    queueRows: [
      {
        label: 'M/D/1 (Deterministic)',
        sublabel: 'S ≡ 10 ms · C_v² = 0.0',
        serviceMs: 10,
        waitMs: 20,
        inFlightL: 2.4,
        lambdaPerSec: 80,
        stage: 1,
        tone: 'teal',
      },
      {
        label: 'M/M/1 (Exponential)',
        sublabel: 'Memoryless · C_v² = 1.0',
        serviceMs: 10,
        waitMs: 40,
        inFlightL: 4.0,
        lambdaPerSec: 80,
        stage: 1,
        tone: 'accent',
      },
      {
        label: 'M/G/1 (4% GC Pause)',
        sublabel: '96% 5 ms + 4% 130 ms · C_v² = 6.0',
        serviceMs: 10,
        waitMs: 140,
        inFlightL: 12.0,
        lambdaPerSec: 80,
        stage: 2,
        tone: 'danger',
      },
      {
        label: 'Bimodal W_q / M/D/1 Ratio',
        sublabel: 'Same λ, same μ, same E[S]!',
        serviceMs: 10,
        waitMs: 140,
        inFlightL: 12.0,
        lambdaPerSec: 80,
        stage: 3,
        tone: 'warn',
      },
    ],
    stepSummaries: [
      'Inspect the three M/G/1 workloads: identical λ = 80 req/s, identical mean E[S] = 10 ms, identical ρ = 0.80. Predict whether a 4% tail of 130 ms GC pauses barely nudges or explodes mean queue wait W_q.',
      'Step 1 (Low-Variance Baselines): Deterministic M/D/1 (C_v² = 0) pays half of M/M/1’s wait: W_q = 4·(1+0)/2·10 = 20 ms (W = 30 ms). Exponential M/M/1 (C_v² = 1) gives W_q = 40 ms (W = 50 ms).',
      'Step 2 (Pollaczek–Khinchine Blowup): E[S²] = 0.96(5²) + 0.04(130²) = 700 ms² → Var(S) = 600 → C_v² = 6.0. PK multiplies wait by (1 + 6)/2 = 3.5× M/M/1: W_q = 140 ms (W = 150 ms, L = 12.0 jobs)!',
      'Verdict: The Inspection Paradox explains why—arriving requests disproportionately land inside those rare 130 ms pauses (residual life E[R] = 35 ms vs. 5 ms in M/D/1). Cutting tail variance cuts queue wait for ALL 96% fast requests!',
    ],
    verdictDetail:
      'PK W_q = [ρ/(1−ρ)]·[(1+C_v²)/2]·E[S]: 20 ms (M/D/1) → 40 ms (M/M/1) → 140 ms (M/G/1, C_v²=6.0) at identical ρ = 0.80!',
  },
  'spectral-bottleneck': {
    id: 'spectral-bottleneck',
    kind: 'markov',
    title: 'Markov Spectral Mixing: Fast Expander (1 − λ₂ = 0.50) vs. Barbell Bottleneck (1 − λ₂ = 0.02)',
    shortLabel: '3. Spectral Gap (1−λ₂)',
    paramSummary: 'Both 4-state chains are ergodic with unique π = (0.25, 0.25, 0.25, 0.25), starting at μ₀ = (1, 0, 0, 0)',
    questionStem:
      'Both 4-state Markov chains share the exact same stationary distribution π = (0.25, 0.25, 0.25, 0.25), but the Barbell has a 1% inter-cluster bridge (1 − λ₂ = 0.02 vs. 0.50). Predict Total Variation distance d_TV(μ₁₀, π) after t = 10 steps:',
    options: [
      { id: 'a', label: 'Expander mixes to <0.1% by t = 10, while Barbell stays >40% away (τ_mix ≈ 194)' },
      { id: 'b', label: 'Both converge at the same rate because both are ergodic with the same π' },
      { id: 'c', label: 'Barbell mixes faster because clusters trap probability mass locally' },
      { id: 'd', label: 'Neither converges from μ₀ = (1,0,0,0) because a 1% bridge makes the chain reducible' },
    ],
    correctId: 'a',
    stepSummaries: [
      'Inspect both 4-state chains starting at μ₀ = (1, 0, 0, 0). Both are irreducible and aperiodic with uniform π = 0.25 per state. Predict how far d_TV(μ_t, π) remains after t = 10 steps.',
      'Step 1 (Short Horizon t = 1): Both chains mix rapidly inside Cluster A = {A₁, A₂}, yet after 1 step Expander moves 25% across the bridge (d_TV = 25%) while Barbell moves only 1% (d_TV = 49%).',
      'Step 2 (Spectral Gap Separation at t = 10): Expander eigenvalue |λ₂| = 0.50 decays as 0.5·(0.50)¹⁰ = 0.05% (already mixed!). Barbell λ₂ = 0.98 decays as 0.5·(0.98)¹⁰ = 40.9% away from π!',
      'Verdict: Mixing time scales as 1/(1 − λ₂): Barbell takes t ≈ 194 steps to hit d_TV ≤ 1% (~21× slower than Expander’s 9 steps). Small spectral gaps trap MCMC samplers in local modes!',
    ],
    verdictDetail:
      'At t = 10: Expander d_TV = 0.05% (mixed in 9 steps) vs. Barbell d_TV = 40.9% (needs τ_mix ≈ 194 steps for 1% TV error).',
  },
  'littles-law-pooling': {
    id: 'littles-law-pooling',
    kind: 'queue',
    title: 'Little’s Law (L = λW) & Server Pooling: 2 Isolated M/M/1 Shards vs. 1 Shared M/M/2',
    shortLabel: '4. Pooling & Little’s Law',
    paramSummary: 'Total arrival rate λ = 80 req/s · Two μ = 50 req/s servers (E[S] = 20 ms) · System ρ = 0.80',
    questionStem:
      'You serve λ = 80 req/s at ρ = 0.80 using two μ = 50 req/s servers (E[S] = 20 ms): either 2 isolated M/M/1 shards (40 req/s each) or 1 shared M/M/2 queue feeding both servers. Predict W_q and total in-flight jobs L:',
    options: [
      { id: 'a', label: 'Wait W_q stays 80 ms in both because total server capacity (100 req/s) is identical' },
      { id: 'b', label: 'Shared M/M/2 doubles W_q to 160 ms because one queue creates contention' },
      { id: 'c', label: 'Shared M/M/2 cuts W_q only by 10% (80 → 72 ms), leaving L ≈ 7.2 jobs' },
      { id: 'd', label: 'Shared M/M/2 cuts W_q >2× (80 → 35.6 ms) and L drops from 8.0 to 4.44 jobs via L = λW' },
    ],
    correctId: 'd',
    maxScaleMs: 115,
    queueRows: [
      {
        label: '2 Isolated M/M/1 Shards',
        sublabel: 'λ/2 = 40/s each · E[S] = 20 ms · ρ = 0.80',
        serviceMs: 20,
        waitMs: 80,
        inFlightL: 8.0,
        lambdaPerSec: 80,
        stage: 1,
        tone: 'danger',
      },
      {
        label: '1 Shared M/M/2 Queue',
        sublabel: 'λ = 80/s · 2 servers (μ=50/s) · C(2,1.6)=0.711',
        serviceMs: 20,
        waitMs: 35.6,
        inFlightL: 4.44,
        lambdaPerSec: 80,
        stage: 2,
        tone: 'ok',
      },
      {
        label: '1 Fast 2μ M/M/1 Server',
        sublabel: 'λ = 80/s · single 100/s core (E[S] = 10 ms)',
        serviceMs: 10,
        waitMs: 40,
        inFlightL: 4.0,
        lambdaPerSec: 80,
        stage: 3,
        tone: 'teal',
      },
    ],
    stepSummaries: [
      'Inspect the two topologies serving λ = 80 req/s with the exact same total hardware (two μ = 50/s servers). Predict how sharing one FIFO queue (M/M/2) changes queue wait W_q and total WIP L = λW.',
      'Step 1 (Isolated Shards): Each M/M/1 shard runs at ρ = 40/50 = 0.80, suffering W_q = 4 × 20 ms = 80 ms (W = 100 ms). Little’s Law gives L = 40×0.1 + 40×0.1 = 8.0 total in-flight jobs.',
      'Step 2 (Shared M/M/2 Pooling): Eliminating the state where Shard 1 has a backlog while Shard 2 sits idle drops Erlang-C wait to W_q = 35.6 ms (W = 55.6 ms) — cutting W_q by 2.25× and shrinking L to 80 × 0.0556 = 4.44 jobs!',
      'Verdict: Compare M/M/2 (W = 55.6 ms) even against one 2×-faster 2μ core (W = 10 + 40 = 50 ms): shared queues unlock most of the single-fast-core gain while preserving Little’s Law L = λW across every architecture.',
    ],
    verdictDetail:
      'Shared M/M/2 cuts W_q 2.25× (80 → 35.6 ms) and reduces total WIP L = λW from 8.0 to 4.44 jobs with zero extra hardware.',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Baseline / Short-Run',
  '3. Variance / Gap Effect',
  '4. Exact Metrics & Verdict',
] as const;

const MARKOV_TIME_POINTS = [
  { t: 't = 1', expTv: 0.25, barTv: 0.49, stage: 1 },
  { t: 't = 10', expTv: 0.00049, barTv: 0.4085, stage: 2 },
  { t: 't = 50', expTv: 0.00001, barTv: 0.1821, stage: 3 },
  { t: 't = 194', expTv: 0.00001, barTv: 0.0099, stage: 3 },
] as const;

export function MarkovQueueingLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('mm1-knee');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<'a' | 'b' | 'c' | 'd' | null>(null);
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
        '.mq-lab-anim',
        { opacity: 0.55, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.035, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const showVerdict = step >= 3;
  const predictionMatched = prediction !== null && prediction === preset.correctId;
  const truthOption = preset.options.find((o) => o.id === preset.correctId);

  const bannerClass = !showVerdict
    ? ''
    : prediction === null
    ? 'lab-banner--warn'
    : predictionMatched
    ? 'lab-banner--ok'
    : 'lab-banner--danger';

  const svgW = 820;
  const svgH = 264;

  const toneVars: Record<QueueRowData['tone'], { stroke: string; fill: string }> = {
    teal: { stroke: 'var(--teal)', fill: 'var(--teal-soft)' },
    accent: { stroke: 'var(--accent)', fill: 'var(--accent-soft)' },
    warn: { stroke: 'var(--warn)', fill: 'var(--warn-soft)' },
    danger: { stroke: 'var(--danger)', fill: 'var(--danger-soft)' },
    ok: { stroke: 'var(--ok)', fill: 'var(--ok-soft)' },
  };

  return (
    <CustomLab
      title="Interactive Lab: Markov Spectral Mixing, Utilization Knee & M/G/1 Pollaczek–Khinchine"
      badge="Markov & Queueing Lab · Predict–Observe–Explain (POE)"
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
        {/* Preset & Step Selectors */}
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

        {/* Prediction Question Stem Directly ABOVE Predict: Buttons */}
        <div
          className="panel-box"
          style={{
            padding: '0.55rem 0.78rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.45rem',
            borderColor: 'var(--accent-border)',
          }}
        >
          <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text)' }}>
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
                <span className="mono" style={{ fontWeight: 700, marginRight: '0.3rem' }}>
                  {opt.id.toUpperCase()}.
                </span>
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Main SVG Visualization */}
        <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '0.3rem',
              fontSize: '0.78rem',
              flexWrap: 'wrap',
              gap: '0.4rem',
            }}
          >
            <strong className="mono" style={{ color: 'var(--text)' }}>
              {preset.title}
            </strong>
            <span className="mono" style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>
              {preset.paramSummary}
            </span>
          </div>

          {preset.kind === 'queue' && preset.queueRows ? (
            <svg
              viewBox={`0 0 ${svgW} ${svgH}`}
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: svgW, margin: '0 auto' }}
              role="img"
              aria-label={`Queueing latency and Little's Law comparison for ${preset.title}`}
            >
              <rect
                x="12"
                y="8"
                width="796"
                height="248"
                rx="10"
                fill="var(--bg-elevated)"
                stroke="var(--border-strong)"
                strokeWidth="1.4"
              />
              <text x="28" y="29" fontSize="11.2" fontWeight="700" fill="var(--text)">
                Mean Total Latency W = E[S] (service) + W_q (queue wait) &amp; In-Flight Jobs L = λW
              </text>
              <text x="28" y="45" fontSize="9.4" fill="var(--text-muted)">
                Teal segment = mean service E[S] · Colored segment = queueing delay W_q
              </text>

              {preset.queueRows.map((row, idx) => {
                const yTop = 58 + idx * 45;
                const visible = step >= row.stage;
                const maxMs = preset.maxScaleMs ?? 150;
                const trackLeft = 228;
                const trackW = 434;
                const totalMs = row.serviceMs + row.waitMs;
                const serviceW = Math.max(8, Math.min(trackW, (row.serviceMs / maxMs) * trackW));
                const waitW = Math.max(0, Math.min(trackW - serviceW, (row.waitMs / maxMs) * trackW));
                const tColor = toneVars[row.tone];

                return (
                  <g key={row.label} className="mq-lab-anim">
                    <text x="28" y={yTop + 14} fontSize="10.4" fontWeight="700" fill="var(--text)">
                      {row.label}
                    </text>
                    <text x="28" y={yTop + 28} fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                      {row.sublabel}
                    </text>

                    {/* Track */}
                    <rect
                      x={trackLeft}
                      y={yTop + 4}
                      width={trackW}
                      height="26"
                      rx="5"
                      fill="var(--bg-subtle)"
                      stroke="var(--border)"
                    />

                    {visible ? (
                      <>
                        {/* Service E[S] segment */}
                        <rect
                          x={trackLeft}
                          y={yTop + 4}
                          width={serviceW}
                          height="26"
                          rx="4"
                          fill="var(--teal-soft)"
                          stroke="var(--teal)"
                          strokeWidth="1.4"
                        />
                        {/* Queue wait W_q segment */}
                        {waitW > 1 && (
                          <rect
                            x={trackLeft + serviceW}
                            y={yTop + 4}
                            width={waitW}
                            height="26"
                            rx="4"
                            fill={tColor.fill}
                            stroke={tColor.stroke}
                            strokeWidth="1.5"
                          />
                        )}
                        {waitW > 70 && (
                          <text
                            x={trackLeft + serviceW + waitW / 2}
                            y={yTop + 20}
                            textAnchor="middle"
                            fontSize="9.2"
                            fontWeight="700"
                            fontFamily="var(--font-mono)"
                            fill={tColor.stroke}
                          >
                            W_q = {row.waitMs} ms
                          </text>
                        )}
                        {/* Right summary pill */}
                        <rect
                          x="674"
                          y={yTop + 2}
                          width="120"
                          height="30"
                          rx="5"
                          fill={tColor.fill}
                          stroke={tColor.stroke}
                        />
                        <text
                          x="734"
                          y={yTop + 15}
                          textAnchor="middle"
                          fontSize="9.6"
                          fontWeight="700"
                          fontFamily="var(--font-mono)"
                          fill={tColor.stroke}
                        >
                          W={totalMs}ms (Wq={row.waitMs})
                        </text>
                        <text
                          x="734"
                          y={yTop + 27}
                          textAnchor="middle"
                          fontSize="8.6"
                          fontFamily="var(--font-mono)"
                          fill="var(--text-secondary)"
                        >
                          L = {row.inFlightL.toFixed(2)} jobs
                        </text>
                      </>
                    ) : (
                      <>
                        <rect
                          x="674"
                          y={yTop + 2}
                          width="120"
                          height="30"
                          rx="5"
                          fill="var(--bg-subtle)"
                          stroke="var(--border)"
                        />
                        <text
                          x="734"
                          y={yTop + 20}
                          textAnchor="middle"
                          fontSize="9.8"
                          fontWeight="600"
                          fontFamily="var(--font-mono)"
                          fill="var(--text-faint)"
                        >
                          ? predict
                        </text>
                      </>
                    )}
                  </g>
                );
              })}

              <text x="228" y="246" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                0 ms
              </text>
              <text x="445" y="246" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                {Math.round((preset.maxScaleMs ?? 150) / 2)} ms
              </text>
              <text x="662" y="246" textAnchor="end" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                {preset.maxScaleMs ?? 150}+ ms (capped)
              </text>
            </svg>
          ) : (
            <svg
              viewBox={`0 0 ${svgW} ${svgH}`}
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: svgW, margin: '0 auto' }}
              role="img"
              aria-label="Comparison of Markov chain spectral gap 1 - lambda_2 and Total Variation distance decay for Fast Expander versus Barbell Bottleneck"
            >
              {/* Left panel: Two Topologies */}
              <rect
                x="12"
                y="8"
                width="368"
                height="248"
                rx="10"
                fill="var(--bg-elevated)"
                stroke="var(--border-strong)"
                strokeWidth="1.4"
              />
              <text x="26" y="28" fontSize="11" fontWeight="700" fill="var(--text)">
                A. Chain Topologies (Both π = 0.25 Uniform)
              </text>

              {/* Fast Expander subcard */}
              <rect x="24" y="40" width="344" height="96" rx="8" fill="var(--bg-subtle)" stroke="var(--teal-border)" />
              <text x="36" y="57" fontSize="9.8" fontWeight="700" fill="var(--teal)">
                Fast Expander (Bridge p = 0.25, λ₂ = 0.50)
              </text>
              {/* Bridges */}
              <line x1="94" y1="80" x2="216" y2="80" stroke="var(--teal)" strokeWidth="2.4" />
              <line x1="94" y1="114" x2="216" y2="114" stroke="var(--teal)" strokeWidth="2.4" />
              <text x="155" y="75" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
                p = 0.25
              </text>
              {/* Intra edges */}
              <line x1="76" y1="80" x2="76" y2="114" stroke="var(--border-strong)" strokeWidth="1.8" />
              <line x1="234" y1="80" x2="234" y2="114" stroke="var(--border-strong)" strokeWidth="1.8" />
              {/* Nodes */}
              {[
                { cx: 76, cy: 80, lbl: 'A1' },
                { cx: 76, cy: 114, lbl: 'A2' },
                { cx: 234, cy: 80, lbl: 'B1' },
                { cx: 234, cy: 114, lbl: 'B2' },
              ].map((n) => (
                <g key={`exp-${n.lbl}`}>
                  <circle cx={n.cx} cy={n.cy} r="13" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
                  <text x={n.cx} y={n.cy + 4} textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
                    {n.lbl}
                  </text>
                </g>
              ))}
              <rect x="266" y="70" width="90" height="48" rx="6" fill="var(--teal-soft)" stroke="var(--teal)" />
              <text x="311" y="90" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
                gap 1−λ₂
              </text>
              <text x="311" y="106" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
                = 0.50
              </text>

              {/* Barbell subcard */}
              <rect x="24" y="148" width="344" height="96" rx="8" fill="var(--bg-subtle)" stroke="var(--danger-border)" />
              <text x="36" y="165" fontSize="9.8" fontWeight="700" fill="var(--danger)">
                Barbell Bottleneck (Bridge p = 0.01, λ₂ = 0.98)
              </text>
              <line x1="94" y1="188" x2="216" y2="188" stroke="var(--danger)" strokeWidth="1.5" strokeDasharray="4 3" />
              <line x1="94" y1="222" x2="216" y2="222" stroke="var(--danger)" strokeWidth="1.5" strokeDasharray="4 3" />
              <text x="155" y="183" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                p = 0.01
              </text>
              <line x1="76" y1="188" x2="76" y2="222" stroke="var(--border-strong)" strokeWidth="2.2" />
              <line x1="234" y1="188" x2="234" y2="222" stroke="var(--border-strong)" strokeWidth="2.2" />
              {[
                { cx: 76, cy: 188, lbl: 'A1' },
                { cx: 76, cy: 222, lbl: 'A2' },
                { cx: 234, cy: 188, lbl: 'B1' },
                { cx: 234, cy: 222, lbl: 'B2' },
              ].map((n) => (
                <g key={`bar-${n.lbl}`}>
                  <circle cx={n.cx} cy={n.cy} r="13" fill="var(--danger-soft)" stroke="var(--danger)" strokeWidth="1.5" />
                  <text x={n.cx} y={n.cy + 4} textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                    {n.lbl}
                  </text>
                </g>
              ))}
              <rect x="266" y="178" width="90" height="48" rx="6" fill="var(--danger-soft)" stroke="var(--danger)" />
              <text x="311" y="198" textAnchor="middle" fontSize="9.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                gap 1−λ₂
              </text>
              <text x="311" y="214" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                = 0.02
              </text>

              {/* Right panel: TV Distance Decay */}
              <rect
                x="392"
                y="8"
                width="416"
                height="248"
                rx="10"
                fill="var(--bg-elevated)"
                stroke="var(--border-strong)"
                strokeWidth="1.4"
              />
              <text x="408" y="28" fontSize="11" fontWeight="700" fill="var(--text)">
                B. Total Variation Distance d_TV(μ_t, π) Over Time
              </text>
              <text x="408" y="44" fontSize="9.2" fill="var(--text-muted)">
                Teal = Expander · Red = Barbell (1% target threshold = dashed line)
              </text>

              {MARKOV_TIME_POINTS.map((pt, idx) => {
                const yTop = 58 + idx * 46;
                const visible = step >= pt.stage;
                const trackX = 466;
                const trackW = 224;
                const expW = Math.max(3, (pt.expTv / 0.5) * trackW);
                const barW = Math.max(3, (pt.barTv / 0.5) * trackW);

                return (
                  <g key={pt.t} className="mq-lab-anim">
                    <text x="408" y={yTop + 17} fontSize="10" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                      {pt.t}
                    </text>
                    <rect x={trackX} y={yTop + 1} width={trackW} height="12" rx="3" fill="var(--bg-subtle)" stroke="var(--border)" />
                    <rect x={trackX} y={yTop + 16} width={trackW} height="12" rx="3" fill="var(--bg-subtle)" stroke="var(--border)" />

                    {visible ? (
                      <>
                        <rect x={trackX} y={yTop + 1} width={expW} height="12" rx="3" fill="var(--teal-soft)" stroke="var(--teal)" />
                        <rect x={trackX} y={yTop + 16} width={barW} height="12" rx="3" fill="var(--danger-soft)" stroke="var(--danger)" />
                        <text x="700" y={yTop + 11} fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
                          Exp: {(pt.expTv * 100).toFixed(2)}%
                        </text>
                        <text x="700" y={yTop + 26} fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                          Bar: {(pt.barTv * 100).toFixed(1)}%
                        </text>
                      </>
                    ) : (
                      <text x="700" y={yTop + 19} fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-faint)">
                        ? predict
                      </text>
                    )}
                  </g>
                );
              })}

              <text x="466" y="246" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                0% TV
              </text>
              <text x="690" y="246" textAnchor="end" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                50% TV
              </text>
            </svg>
          )}
        </div>

        {/* Step Explanation & Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && predictionMatched && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && !predictionMatched && (
                <AlertTriangle
                  size={17}
                  style={{ color: prediction === null ? 'var(--warn)' : 'var(--danger)', flexShrink: 0, marginTop: 2 }}
                />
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
                  <strong>Verdict:</strong> {preset.verdictDetail}
                </span>
                {prediction !== null ? (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched
                      ? 'Prediction matched ✓'
                      : `Predicted outcome differed — truth (${preset.correctId.toUpperCase()}): ${truthOption?.label ?? ''}`}
                  </span>
                ) : (
                  <span style={{ color: 'var(--warn)', fontWeight: 700 }}>
                    Tip: pick a Predict option at Step 1 to test your intuition!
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
