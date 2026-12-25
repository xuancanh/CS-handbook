import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Flame,
  HelpCircle,
  RotateCcw,
} from 'lucide-react';
import { CustomLab } from '@/primitives';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

type PresetId = 'cache-miss-backend' | 'mutex-offcpu' | 'branch-mispredict' | 'runq-saturation';
type PredictionChoice = 'backend-mem' | 'offcpu-futex' | 'bad-spec' | 'ebpf-runqlat';
type FlameView = 'on-cpu' | 'off-cpu';

interface FlameFrame {
  id: string;
  label: string;
  level: number; // 0 = bottom root, 1, 2, 3 = top leaf
  xPct: number; // 0..100
  wPct: number; // 0..100
  tone: 'accent' | 'ok' | 'warn' | 'danger' | 'purple' | 'teal';
  hot?: boolean;
}

interface TmaBreakdown {
  retiring: number;
  badSpec: number;
  frontend: number;
  backend: number;
  l2Highlight: string;
}

interface EbpfMetrics {
  runqlatP99: string;
  runqlatTone: 'ok' | 'warn' | 'danger';
  biolatencyP99: string;
  biolatencyTone: 'ok' | 'warn' | 'danger';
  offcpuTop: string;
}

interface DiagnosticPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  questionStem: string;
  truth: PredictionChoice;
  symptoms: {
    cpuUtil: string;
    ipc: string;
    p99Latency: string;
    activeWork: string;
  };
  onCpuPct: number;
  offCpuPct: number;
  onCpuFrames: FlameFrame[];
  offCpuFrames: FlameFrame[];
  tma: TmaBreakdown;
  ebpf: EbpfMetrics;
  stepSummaries: [string, string, string, string];
  verdictSummary: string;
  fixAction: string;
}

const PREDICTION_LABELS: Record<PredictionChoice, string> = {
  'backend-mem': 'Backend Memory Bound (TMA)',
  'offcpu-futex': 'Off-CPU Futex Sleep',
  'bad-spec': 'Bad Speculation (TMA)',
  'ebpf-runqlat': 'eBPF runqlat (CPU Wait W)',
};

const PRESETS: Record<PresetId, DiagnosticPreset> = {
  'cache-miss-backend': {
    id: 'cache-miss-backend',
    shortLabel: '1. DRAM Pointer Chase',
    title: 'In-Memory Index Lookup Regression After Shard Growth',
    questionStem:
      'Central Processing Unit (CPU) utilization is 98% busy, yet Instructions Per Cycle (IPC) collapsed to 0.38. Predict the dominant bottleneck:',
    truth: 'backend-mem',
    symptoms: {
      cpuUtil: '98% busy',
      ipc: '0.38 (4-wide core)',
      p99Latency: '19 ms',
      activeWork: 'hash_probe() shard growth beyond L3 cache',
    },
    onCpuPct: 96,
    offCpuPct: 4,
    onCpuFrames: [
      { id: 'r', label: 'worker_loop (96%)', level: 0, xPct: 2, wPct: 96, tone: 'accent' },
      { id: 'a1', label: 'alloc (14%)', level: 1, xPct: 2, wPct: 14, tone: 'teal' },
      { id: 'a2', label: 'handle_req (82%)', level: 1, xPct: 16, wPct: 82, tone: 'accent' },
      { id: 'b1', label: 'lookup_shard (70%)', level: 2, xPct: 16, wPct: 70, tone: 'warn' },
      { id: 'b2', label: 'ser (12%)', level: 2, xPct: 86, wPct: 12, tone: 'ok' },
      { id: 'c1', label: 'hash_probe (64%)', level: 3, xPct: 16, wPct: 64, tone: 'danger', hot: true },
    ],
    offCpuFrames: [
      { id: 'or', label: 'worker_loop (4% off-CPU)', level: 0, xPct: 2, wPct: 24, tone: 'teal' },
      { id: 'o1', label: 'epoll_wait (4%)', level: 1, xPct: 2, wPct: 24, tone: 'teal' },
    ],
    tma: {
      retiring: 10,
      badSpec: 4,
      frontend: 7,
      backend: 79,
      l2Highlight: 'Memory Bound: 71% (Last-Level Cache / Dynamic Random-Access Memory loads)',
    },
    ebpf: {
      runqlatP99: '18 us',
      runqlatTone: 'ok',
      biolatencyP99: '90 us',
      biolatencyTone: 'ok',
      offcpuTop: '4% idle epoll_wait',
    },
    stepSummaries: [
      'Inspect the symptom telemetry above: CPU is saturated (98%), P99 service time tripled, and IPC fell to 0.38. Select your prediction before revealing the profiler views.',
      'On-CPU Flame Graph shows hash_probe() consuming 64% of sampled cycles; Off-CPU time is negligible (4%). Why is a simple hash lookup taking 64% of CPU?',
      'TMA pins 79% of pipeline slots in Backend Bound (71% Memory Bound: Reorder Buffer full waiting on 220-cycle DRAM loads). eBPF runqlat (18 us) and biolatency (90 us) confirm zero OS/disk stalls.',
      'Backend Memory Bound confirmed! Switching from linked-bucket pointer chasing to a flat SwissTable + software prefetch cuts DRAM misses and restores IPC.',
    ],
    verdictSummary:
      'On-CPU Flame Graph finds WHERE cycles went (hash_probe), and TMA explains WHY (79% Backend Bound on DRAM pointer chasing).',
    fixAction: 'Replace pointer-chasing buckets with cache-line-packed open addressing + __builtin_prefetch.',
  },
  'mutex-offcpu': {
    id: 'mutex-offcpu',
    shortLabel: '2. Global Lock Stall',
    title: 'Low-CPU Service with 410 ms Tail Latency Spike',
    questionStem:
      'P99 latency jumped to 410 ms while CPU stays at 14% and active-cycle IPC looks healthy (1.85). Predict the root cause:',
    truth: 'offcpu-futex',
    symptoms: {
      cpuUtil: '14% busy',
      ipc: '1.85 (active cycles)',
      p99Latency: '410 ms',
      activeWork: 'Shared LRU cache read/update path',
    },
    onCpuPct: 14,
    offCpuPct: 86,
    onCpuFrames: [
      { id: 'r', label: 'http_worker (14% on-CPU)', level: 0, xPct: 2, wPct: 96, tone: 'accent' },
      { id: 'a1', label: 'encode_json (56% of CPU)', level: 1, xPct: 2, wPct: 56, tone: 'ok' },
      { id: 'a2', label: 'lru_get (40% of CPU)', level: 1, xPct: 58, wPct: 40, tone: 'warn' },
      { id: 'b1', label: 'pthread_mutex_lock (24%)', level: 2, xPct: 58, wPct: 24, tone: 'warn' },
    ],
    offCpuFrames: [
      { id: 'or', label: 'http_worker (86% off-CPU)', level: 0, xPct: 2, wPct: 96, tone: 'purple' },
      { id: 'oa', label: 'lru_get (78%)', level: 1, xPct: 2, wPct: 78, tone: 'danger' },
      { id: 'ob', label: 'net_recv (8%)', level: 1, xPct: 80, wPct: 18, tone: 'teal' },
      { id: 'oc', label: 'futex_wait_queue (78%)', level: 2, xPct: 2, wPct: 78, tone: 'danger', hot: true },
    ],
    tma: {
      retiring: 54,
      badSpec: 6,
      frontend: 12,
      backend: 28,
      l2Highlight: 'Core executes efficiently (54% Retiring) when awake—TMA ignores sleeping threads!',
    },
    ebpf: {
      runqlatP99: '42 us',
      runqlatTone: 'ok',
      biolatencyP99: '110 us',
      biolatencyTone: 'ok',
      offcpuTop: '385 ms in futex_wait_queue',
    },
    stepSummaries: [
      'CPU is only 14% busy yet P99 is 410 ms. Remember Ch 1: response time R = W + S. Predict which profiler exposes the missing 86% of wall time.',
      'Trap! The On-CPU Flame Graph normalizes its 14% sample set to 100% width, making encode_json look huge. Flip to the Off-CPU Flame Graph: 78% of wall time sits asleep in futex_wait_queue!',
      'TMA measures unhalted cycles only (54% Retiring—no CPU microarchitecture crisis). eBPF offcputime records 385 ms P99 futex sleep while runqlat/biolatency stay under 110 us.',
      'Off-CPU Futex Contention confirmed! Optimizing encode_json would save <3 ms; sharding the LRU mutex into 64 stripes eliminates the 385 ms futex queue.',
    ],
    verdictSummary:
      'On-CPU Flame Graphs and TMA are blind to sleeping threads. Off-CPU sched_switch tracing reveals the 385 ms futex serialization bottleneck.',
    fixAction: 'Shard the global LRU mutex into 64 cache-line-padded stripes or use lock-free clock/S3-FIFO.',
  },
  'branch-mispredict': {
    id: 'branch-mispredict',
    shortLabel: '3. Random Branch Storm',
    title: 'Pipeline Flushes Under Unsorted Input Keys',
    questionStem:
      'Switching from sorted to random input keys kept CPU at 95% while halving throughput and dropping IPC to 0.72. Predict which TMA slot spiked:',
    truth: 'bad-spec',
    symptoms: {
      cpuUtil: '95% busy',
      ipc: '0.72 (down from 1.95)',
      p99Latency: '28 ms',
      activeWork: 'classify_bucket() threshold branches on random keys',
    },
    onCpuPct: 94,
    offCpuPct: 6,
    onCpuFrames: [
      { id: 'r', label: 'batch_worker (94%)', level: 0, xPct: 2, wPct: 96, tone: 'accent' },
      { id: 'a1', label: 'scan_records (74%)', level: 1, xPct: 2, wPct: 74, tone: 'warn' },
      { id: 'a2', label: 'emit (22%)', level: 1, xPct: 76, wPct: 22, tone: 'ok' },
      { id: 'b1', label: 'classify_bucket (58%)', level: 2, xPct: 2, wPct: 58, tone: 'danger', hot: true },
      { id: 'b2', label: 'crc32 (16%)', level: 2, xPct: 60, wPct: 16, tone: 'teal' },
    ],
    offCpuFrames: [
      { id: 'or', label: 'batch_worker (6% off-CPU)', level: 0, xPct: 2, wPct: 28, tone: 'teal' },
      { id: 'o1', label: 'pipe_wait (6%)', level: 1, xPct: 2, wPct: 28, tone: 'teal' },
    ],
    tma: {
      retiring: 22,
      badSpec: 56,
      frontend: 8,
      backend: 14,
      l2Highlight: 'Branch Mispredicts: 54% (15+ stage pipeline flushed on 50/50 random branches)',
    },
    ebpf: {
      runqlatP99: '24 us',
      runqlatTone: 'ok',
      biolatencyP99: '85 us',
      biolatencyTone: 'ok',
      offcpuTop: '6% idle pipe_wait',
    },
    stepSummaries: [
      'CPU stays at 95% with zero code changes—only key order changed from sorted to random, cutting IPC from 1.95 to 0.72. Predict the TMA bottleneck.',
      'On-CPU Flame Graph highlights classify_bucket() at 58% width, while Off-CPU is just 6%. Both sorted and random inputs spend time in classify_bucket(), so why is random 2x slower?',
      'TMA exposes 56% Bad Speculation: over half of all hardware issue slots are issued speculatively and then squashed by branch mispredictions! Backend Memory Bound is only 14%.',
      'Bad Speculation confirmed! Replacing conditional if/else branches with branchless conditional-move (cmov) or Single Instruction, Multiple Data (SIMD) masks removes pipeline flushes.',
    ],
    verdictSummary:
      'Flame Graphs cannot distinguish retired work from squashed speculative uOps. TMA separates Bad Speculation (56%) from Backend Stalls (14%).',
    fixAction: 'Rewrite data-dependent if/else branches as branchless arithmetic/cmov or SIMD compare masks.',
  },
  'runq-saturation': {
    id: 'runq-saturation',
    shortLabel: '4. CPU Queue Starvation',
    title: 'Thread Oversubscription on 8 Virtual CPUs (vCPUs)',
    questionStem:
      '128 worker threads share 8 vCPUs; each request needs only 2 ms of CPU service time, yet P99 hits 145 ms. Predict which probe isolates the culprit:',
    truth: 'ebpf-runqlat',
    symptoms: {
      cpuUtil: '100% across 8 vCPUs',
      ipc: '1.90 (efficient per core)',
      p99Latency: '145 ms',
      activeWork: '128 runnable threads in Linux CFS run-queue',
    },
    onCpuPct: 82,
    offCpuPct: 18,
    onCpuFrames: [
      { id: 'r', label: 'pool_exec (82% running)', level: 0, xPct: 2, wPct: 96, tone: 'accent' },
      { id: 'a1', label: 'compress_chunk (56%)', level: 1, xPct: 2, wPct: 56, tone: 'ok' },
      { id: 'a2', label: 'crc32_x86 (40%)', level: 1, xPct: 58, wPct: 40, tone: 'teal' },
    ],
    offCpuFrames: [
      { id: 'or', label: 'TASK_RUNNING (run-queue wait)', level: 0, xPct: 2, wPct: 96, tone: 'warn' },
      { id: 'oa', label: 'preempted_wait_cpu (138 ms P99)', level: 1, xPct: 2, wPct: 84, tone: 'danger', hot: true },
      { id: 'ob', label: 'sleep (12%)', level: 1, xPct: 86, wPct: 12, tone: 'teal' },
    ],
    tma: {
      retiring: 61,
      badSpec: 5,
      frontend: 11,
      backend: 23,
      l2Highlight: '61% Retiring! Each thread executes fast once scheduled on silicon.',
    },
    ebpf: {
      runqlatP99: '138 ms',
      runqlatTone: 'danger',
      biolatencyP99: '95 us',
      biolatencyTone: 'ok',
      offcpuTop: '138 ms waiting in CFS run-queue (TASK_RUNNING)',
    },
    stepSummaries: [
      'Every thread runs efficiently (IPC 1.90, 2 ms service time S), yet P99 response time R = 145 ms. Predict which diagnostic tool isolates the hidden queue wait W.',
      'On-CPU Flame Graph shows normal compression frames (no single bad function!). Standard sleep-only Off-CPU profiles miss TASK_RUNNING threads waiting for a core.',
      'TMA confirms 61% Retiring (silicon is healthy). Meanwhile eBPF runqlat (sched_wakeup -> sched_switch) catches the smoking gun: 138 ms P99 spent queued waiting for a CPU core!',
      'eBPF runqlat CPU starvation confirmed! Right-sizing the thread pool from 128 to 8–16 workers (and isolating noisy neighbors) eliminates the 138 ms scheduler queue.',
    ],
    verdictSummary:
      'Neither On-CPU Flame Graphs nor TMA observe threads waiting in the OS run-queue. eBPF runqlat directly measures scheduler queue latency W = 138 ms.',
    fixAction: 'Cap compute worker pool to vCPU count (8–16) and isolate noisy neighbors via cgroups CPU shares.',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Flame Graphs',
  '3. TMA & eBPF Probes',
  '4. Verdict & Fix',
] as const;

const TONE_FILL: Record<FlameFrame['tone'], string> = {
  accent: 'var(--accent-soft)',
  ok: 'var(--ok-soft)',
  warn: 'var(--warn-soft)',
  danger: 'var(--danger-soft)',
  purple: 'var(--purple-soft)',
  teal: 'var(--teal-soft)',
};

const TONE_STROKE: Record<FlameFrame['tone'], string> = {
  accent: 'var(--accent)',
  ok: 'var(--ok)',
  warn: 'var(--warn)',
  danger: 'var(--danger)',
  purple: 'var(--purple)',
  teal: 'var(--teal)',
};

export function FlameGraphTmaLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('cache-miss-backend');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);
  const [flameView, setFlameView] = useState<FlameView>('on-cpu');
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
    setFlameView('on-cpu');
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.fg-anim-target',
        { opacity: 0.55, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, flameView, reducedMotion] }
  );

  const showFlames = step >= 1;
  const showTmaEbpf = step >= 2;
  const showVerdict = step >= 3;
  const predictionMatched = prediction !== null && prediction === preset.truth;

  const activeFrames = flameView === 'on-cpu' ? preset.onCpuFrames : preset.offCpuFrames;
  const svgW = 820;
  const svgH = 192;
  const plotLeft = 24;
  const plotW = 772;
  const baseY = 148;
  const frameH = 24;
  const frameGap = 3;

  return (
    <CustomLab
      title="Interactive Diagnostic Lab: Flame Graphs, TMA & eBPF Triage"
      badge="Trace Triage · POE"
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
              setFlameView('on-cpu');
            }}
            title="Reset to Step 0"
          >
            <RotateCcw size={13} />
          </button>
        </>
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

        {/* Symptom Strip (Always visible at Step 0+) */}
        <div
          className="panel-box"
          style={{
            padding: '0.5rem 0.75rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: '0.45rem',
            fontSize: '0.76rem',
          }}
        >
          <div>
            <span style={{ color: 'var(--text-muted)' }}>CPU Utilization: </span>
            <strong className="mono">{preset.symptoms.cpuUtil}</strong>
          </div>
          <div>
            <span style={{ color: 'var(--text-muted)' }}>IPC: </span>
            <strong className="mono">{preset.symptoms.ipc}</strong>
          </div>
          <div>
            <span style={{ color: 'var(--text-muted)' }}>P99 Latency: </span>
            <strong className="mono" style={{ color: 'var(--warn)' }}>
              {preset.symptoms.p99Latency}
            </strong>
          </div>
          <div>
            <span style={{ color: 'var(--text-muted)' }}>Workload: </span>
            <strong className="mono">{preset.symptoms.activeWork}</strong>
          </div>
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
            {(Object.keys(PREDICTION_LABELS) as PredictionChoice[]).map((choice) => (
              <button
                key={choice}
                type="button"
                className={`step-btn ${prediction === choice ? 'active' : ''}`}
                onClick={() => setPrediction(choice)}
              >
                {PREDICTION_LABELS[choice]}
              </button>
            ))}
          </div>
        </div>

        {/* Visual 1: On-CPU vs Off-CPU Flame Graph SVG */}
        <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '0.4rem',
              marginBottom: '0.35rem',
              fontSize: '0.77rem',
            }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
              <Flame size={14} style={{ color: 'var(--warn)' }} />
              <strong className="mono">{preset.title}</strong>
            </div>
            <div className="prim-controls">
              <button
                type="button"
                className={`step-btn ${flameView === 'on-cpu' ? 'active' : ''}`}
                onClick={() => setFlameView('on-cpu')}
              >
                On-CPU ({preset.onCpuPct}% wall)
              </button>
              <button
                type="button"
                className={`step-btn ${flameView === 'off-cpu' ? 'active' : ''}`}
                onClick={() => setFlameView('off-cpu')}
              >
                Off-CPU ({preset.offCpuPct}% wall)
              </button>
            </div>
          </div>

          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: svgW, margin: '0 auto' }}
            role="img"
            aria-label={`Interactive ${flameView === 'on-cpu' ? 'On-CPU' : 'Off-CPU'} Flame Graph for ${preset.title}`}
          >
            <rect
              x="10"
              y="8"
              width="800"
              height="176"
              rx="10"
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
              strokeWidth="1.4"
            />
            <text x="24" y="28" fontSize="11" fontWeight="700" fill="var(--text)">
              {flameView === 'on-cpu'
                ? 'On-CPU Flame Graph (perf record -F 99 -g)'
                : 'Off-CPU Flame Graph (eBPF sched_switch delta)'}
            </text>
            <text x="796" y="28" textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              {showFlames
                ? flameView === 'on-cpu'
                  ? `Share of running CPU samples (${preset.onCpuPct}% of wall time)`
                  : `Share of blocked/waiting time (${preset.offCpuPct}% of wall time)`
                : 'Locked at Step 0 — advance to Step 2 (Flame Graphs) to reveal stack frames'}
            </text>

            {showFlames ? (
              activeFrames.map((f) => {
                const x = plotLeft + (f.xPct / 100) * plotW;
                const w = Math.max(44, (f.wPct / 100) * plotW - 3);
                const y = baseY - (f.level + 1) * (frameH + frameGap);
                return (
                  <g key={`${flameView}-${f.id}`} className="fg-anim-target">
                    <rect
                      x={x}
                      y={y}
                      width={w}
                      height={frameH}
                      rx="4"
                      fill={TONE_FILL[f.tone]}
                      stroke={TONE_STROKE[f.tone]}
                      strokeWidth={f.hot ? '2' : '1.3'}
                    />
                    <text
                      x={x + w / 2}
                      y={y + 15.5}
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight={f.hot ? '700' : '600'}
                      fontFamily="var(--font-mono)"
                      fill="var(--text)"
                    >
                      {w < 110 ? f.label.slice(0, 14) : f.label}
                    </text>
                  </g>
                );
              })
            ) : (
              <g>
                <rect
                  x={plotLeft}
                  y={64}
                  width={plotW}
                  height={62}
                  rx="8"
                  fill="var(--bg-subtle)"
                  stroke="var(--border-strong)"
                  strokeDasharray="5 4"
                />
                <text
                  x={svgW / 2}
                  y={99}
                  textAnchor="middle"
                  fontSize="11.5"
                  fontWeight="600"
                  fontFamily="var(--font-mono)"
                  fill="var(--text-muted)"
                >
                  Step 0 (Predict First): Make a prediction above, then click Next to inspect On-CPU vs. Off-CPU stacks
                </text>
              </g>
            )}

            <line x1={plotLeft} y1={154} x2={plotLeft + plotW} y2={154} stroke="var(--border-strong)" strokeWidth="1.2" />
            <text x={svgW / 2} y={171} textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              X-axis = alphabetical stack aggregation (width = % samples, NOT wall-clock time) · Y-axis = call depth
            </text>
          </svg>
        </div>

        {/* Visual 2: TMA 4-Slot Partition + eBPF Probes */}
        <div className="lab-grid-2">
          <div className="panel-box fg-anim-target" style={{ padding: '0.55rem 0.75rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
              <strong className="mono" style={{ fontSize: '0.77rem' }}>
                Top-Down Microarchitecture Analysis (TMA) Level-1 (100% Slots)
              </strong>
              <span className="status-pill">{showTmaEbpf ? 'Unfolded' : 'Hidden until Step 3'}</span>
            </div>

            {showTmaEbpf ? (
              <>
                <div
                  style={{
                    display: 'flex',
                    height: 26,
                    borderRadius: 6,
                    overflow: 'hidden',
                    border: '1px solid var(--border-strong)',
                    marginBottom: '0.45rem',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                  }}
                >
                  {[
                    { key: 'Ret', val: preset.tma.retiring, bg: 'var(--ok-soft)', fg: 'var(--ok)' },
                    { key: 'BadSpec', val: preset.tma.badSpec, bg: 'var(--warn-soft)', fg: 'var(--warn)' },
                    { key: 'FE', val: preset.tma.frontend, bg: 'var(--purple-soft)', fg: 'var(--purple)' },
                    { key: 'BE', val: preset.tma.backend, bg: 'var(--danger-soft)', fg: 'var(--danger)' },
                  ].map((s) => (
                    <div
                      key={s.key}
                      style={{
                        width: `${s.val}%`,
                        background: s.bg,
                        color: s.fg,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        borderRight: '1px solid var(--border)',
                      }}
                      title={`${s.key}: ${s.val}%`}
                    >
                      {s.val >= 11 ? `${s.val}%` : ''}
                    </div>
                  ))}
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
                    gap: '0.3rem',
                    fontSize: '0.72rem',
                    fontFamily: 'var(--font-mono)',
                    marginBottom: '0.35rem',
                  }}
                >
                  <div style={{ color: 'var(--ok)' }}>Retiring: {preset.tma.retiring}%</div>
                  <div style={{ color: 'var(--warn)' }}>Bad Spec: {preset.tma.badSpec}%</div>
                  <div style={{ color: 'var(--purple)' }}>Frontend: {preset.tma.frontend}%</div>
                  <div style={{ color: 'var(--danger)' }}>Backend: {preset.tma.backend}%</div>
                </div>
                <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                  <strong>L2 Note:</strong> {preset.tma.l2Highlight}
                </div>
              </>
            ) : (
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', padding: '0.6rem 0' }}>
                Advance to <strong>Step 3 (TMA &amp; eBPF Probes)</strong> to inspect hardware pipeline issue slots.
              </div>
            )}
          </div>

          <div className="panel-box fg-anim-target" style={{ padding: '0.55rem 0.75rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
              <strong className="mono" style={{ fontSize: '0.77rem' }}>
                eBPF Kernel Latency Probes (runqlat, biolatency, offcputime)
              </strong>
              <span className="status-pill">{showTmaEbpf ? 'Live Maps' : 'Hidden until Step 3'}</span>
            </div>

            {showTmaEbpf ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.32rem', fontSize: '0.77rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span className="mono" style={{ color: 'var(--text-muted)' }}>
                    runqlat P99 (CPU queue W):
                  </span>
                  <strong
                    className="mono"
                    style={{
                      color:
                        preset.ebpf.runqlatTone === 'danger'
                          ? 'var(--danger)'
                          : preset.ebpf.runqlatTone === 'warn'
                          ? 'var(--warn)'
                          : 'var(--ok)',
                    }}
                  >
                    {preset.ebpf.runqlatP99}
                  </strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span className="mono" style={{ color: 'var(--text-muted)' }}>
                    biolatency P99 (Block I/O S):
                  </span>
                  <strong
                    className="mono"
                    style={{
                      color:
                        preset.ebpf.biolatencyTone === 'danger'
                          ? 'var(--danger)'
                          : preset.ebpf.biolatencyTone === 'warn'
                          ? 'var(--warn)'
                          : 'var(--ok)',
                    }}
                  >
                    {preset.ebpf.biolatencyP99}
                  </strong>
                </div>
                <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
                  <strong>Off-CPU Summary:</strong> {preset.ebpf.offcpuTop}
                </div>
              </div>
            ) : (
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', padding: '0.6rem 0' }}>
                Advance to <strong>Step 3 (TMA &amp; eBPF Probes)</strong> to compare scheduler and block I/O histograms.
              </div>
            )}
          </div>
        </div>

        {/* Step Narrative & Verdict Banner */}
        <div
          className={`lab-banner ${
            showVerdict
              ? prediction === null || predictionMatched
                ? 'lab-banner--ok'
                : 'lab-banner--warn'
              : ''
          }`}
          style={{ fontSize: '0.8rem' }}
        >
          <div>
            <strong>{STEP_LABELS[step]}:</strong> {preset.stepSummaries[step]}
          </div>
          {showVerdict && (
            <div style={{ marginTop: '0.45rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                {prediction === null ? (
                  <AlertTriangle size={15} style={{ color: 'var(--warn)', flexShrink: 0 }} />
                ) : predictionMatched ? (
                  <CheckCircle2 size={15} style={{ color: 'var(--ok)', flexShrink: 0 }} />
                ) : (
                  <AlertTriangle size={15} style={{ color: 'var(--warn)', flexShrink: 0 }} />
                )}
                <span>
                  <strong>Verdict ({PREDICTION_LABELS[preset.truth]}):</strong> {preset.verdictSummary}
                </span>
              </div>
              {prediction !== null && !predictionMatched && (
                <div style={{ fontSize: '0.77rem', color: 'var(--text-muted)' }}>
                  Your prediction was <strong>{PREDICTION_LABELS[prediction]}</strong> — revisit Step 2 &amp; Step 3 to see
                  which signal actually dominated.
                </div>
              )}
              <div className="mono" style={{ fontSize: '0.75rem', color: 'var(--ok)' }}>
                Engineering Fix: {preset.fixAction}
              </div>
            </div>
          )}
        </div>
      </div>
    </CustomLab>
  );
}
