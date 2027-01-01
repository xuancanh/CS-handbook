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
  | 'microtask-starvation'
  | 'long-task-inp'
  | 'scheduler-yield'
  | 'cls-session-window';

interface TimelineSpan {
  id: string;
  lane: number;
  start: number;
  end: number;
  label: string;
  shortLabel?: string;
  tone: 'accent' | 'ok' | 'warn' | 'danger' | 'purple' | 'teal';
  revealAtStep: number;
}

interface TimelineMarker {
  time: number;
  lane: number;
  label: string;
  tone: 'accent' | 'ok' | 'warn' | 'danger' | 'purple';
  revealAtStep: number;
}

interface ShiftBar {
  id: string;
  time: number;
  score: number;
  title: string;
  hadRecentInput: boolean;
  windowLabel: string;
  revealAtStep: number;
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  refreshHz: 60 | 120;
  maxMs: number;
  mode: 'timeline' | 'cls';
  lanes: string[];
  spans?: TimelineSpan[];
  markers?: TimelineMarker[];
  shifts?: ShiftBar[];
  questionStem: string;
  options: { id: string; label: string }[];
  truthId: string;
  metricsAtFinal: { label: string; value: string; tone: 'ok' | 'warn' | 'danger' | 'accent' }[];
  poEntryPreview: string;
  stepSummaries: [string, string, string];
}

const PRESETS: Record<PresetId, LabPreset> = {
  'microtask-starvation': {
    id: 'microtask-starvation',
    shortLabel: '1. Microtask Flood vs. rAF',
    title: 'Click Handler Spawns a 60 ms Microtask Chain Before requestAnimationFrame (60 Hz)',
    refreshHz: 60,
    maxMs: 90,
    mode: 'timeline',
    lanes: ['Macrotasks', 'Microtasks', 'Render / rAF'],
    spans: [
      {
        id: 'mt-click',
        lane: 0,
        start: 0,
        end: 10,
        label: 'click() 10ms',
        shortLabel: '10ms',
        tone: 'accent',
        revealAtStep: 0,
      },
      {
        id: 'mt-drain',
        lane: 1,
        start: 10,
        end: 70,
        label: 'Microtask queue drain (60ms)',
        shortLabel: '60ms drain',
        tone: 'danger',
        revealAtStep: 1,
      },
      {
        id: 'mt-raf',
        lane: 2,
        start: 70,
        end: 82,
        label: 'rAF + Paint',
        shortLabel: 'rAF',
        tone: 'warn',
        revealAtStep: 1,
      },
      {
        id: 'mt-next',
        lane: 0,
        start: 82,
        end: 89,
        label: 'setTimeout',
        shortLabel: 't0',
        tone: 'teal',
        revealAtStep: 2,
      },
    ],
    markers: [
      { time: 16.67, lane: 2, label: 'Missed VSync #1', tone: 'danger', revealAtStep: 1 },
      { time: 50.0, lane: 2, label: 'Long Task >50ms', tone: 'danger', revealAtStep: 2 },
    ],
    questionStem:
      'Predict: Inside click(), JS calls requestAnimationFrame() and starts a Promise.then() loop taking 60 ms total. When does rAF paint?',
    options: [
      { id: 'at-16', label: 'At 16.7 ms (VSync interrupts microtasks)' },
      { id: 'after-70', label: 'At ~70 ms (after full microtask drain)' },
      { id: 'after-settimeout', label: 'After setTimeout(0) finishes' },
    ],
    truthId: 'after-70',
    metricsAtFinal: [
      { label: 'Frame Budget (60 Hz)', value: '16.67 ms', tone: 'accent' },
      { label: 'Missed VSyncs', value: '4 frames', tone: 'danger' },
      { label: 'rAF Start / INP', value: '70 ms / 82 ms', tone: 'warn' },
    ],
    poEntryPreview:
      '{ entryType: "event", name: "click", startTime: 0, duration: 82, processingStart: 0, processingEnd: 70 }',
    stepSummaries: [
      'Inspect the initial 10 ms click() macrotask. It schedules requestAnimationFrame() and a recursive Promise.then() chain (~60 ms). Predict when rAF executes.',
      'Observe Event Loop: The microtask checkpoint MUST drain to empty before the browser can enter the rendering phase. Three 16.67 ms VSync deadlines pass un-painted!',
      'Explain: Only after all 60 ms of microtasks drain (t = 70 ms) do rAF, Style, Layout, and Paint run—turning a 10 ms click into an 82 ms Long Task before setTimeout(0) even starts.',
    ],
  },
  'long-task-inp': {
    id: 'long-task-inp',
    shortLabel: '2. Long Task & INP',
    title: 'User Taps at t = 20 ms While a 185 ms V8 Hydration + GC Task Occupies Main Thread',
    refreshHz: 60,
    maxMs: 240,
    mode: 'timeline',
    lanes: ['Main Thread', 'Tap Input Delay', 'Handler + Paint'],
    spans: [
      {
        id: 'lt-hydra',
        lane: 0,
        start: 0,
        end: 185,
        label: 'Long Task: V8 Hydration + Major GC (185 ms)',
        shortLabel: '185 ms Long Task',
        tone: 'danger',
        revealAtStep: 0,
      },
      {
        id: 'lt-delay',
        lane: 1,
        start: 20,
        end: 185,
        label: 'Input Delay = 165 ms (blocked)',
        shortLabel: '165ms',
        tone: 'warn',
        revealAtStep: 1,
      },
      {
        id: 'lt-proc',
        lane: 2,
        start: 185,
        end: 205,
        label: '20ms JS',
        shortLabel: '20ms',
        tone: 'purple',
        revealAtStep: 1,
      },
      {
        id: 'lt-pres',
        lane: 2,
        start: 205,
        end: 222,
        label: '17ms Paint',
        shortLabel: '17ms',
        tone: 'accent',
        revealAtStep: 2,
      },
    ],
    markers: [
      { time: 20, lane: 1, label: 'Pointerdown @20ms', tone: 'accent', revealAtStep: 0 },
      { time: 222, lane: 2, label: 'Next Paint @222ms', tone: 'danger', revealAtStep: 2 },
    ],
    questionStem:
      'Predict: User taps at 20 ms while a 185 ms Long Task runs, then the click handler takes 20 ms and Presentation takes 17 ms. What is INP vs. legacy FID?',
    options: [
      { id: 'inp-37', label: 'INP = 37 ms (ignores task wait); FID = 165 ms' },
      { id: 'inp-165', label: 'INP = 165 ms; FID = 202 ms' },
      { id: 'inp-202', label: 'INP = 202 ms (Needs Improvement); FID = 165 ms' },
    ],
    truthId: 'inp-202',
    metricsAtFinal: [
      { label: 'Legacy FID (Input Delay)', value: '165 ms (Good)', tone: 'warn' },
      { label: 'INP Total Latency', value: '202 ms (>200 ms)', tone: 'danger' },
      { label: 'CWV Rating (p75)', value: 'Needs Improvement', tone: 'warn' },
    ],
    poEntryPreview:
      '{ entryType: "event", name: "click", startTime: 20, processingStart: 185, processingEnd: 205, duration: 202 }',
    stepSummaries: [
      'A 185 ms synchronous Hydration task (attaching JS event listeners and state to server-rendered HTML) plus Garbage Collection (GC) occupies the main thread when the user taps at t = 20 ms. Predict both legacy FID (First Input Delay) and modern INP (Interaction to Next Paint).',
      'Observe Breakdown: Input Delay is 165 ms (queued until the 185 ms task yields), plus 20 ms event handler Processing (finishes at t = 205 ms).',
      'Explain: Presentation Delay adds 17 ms (Style/Layout/Paint/Composite) so Next Paint lands at t = 222 ms. INP = 222 - 20 = 202 ms (breaches 200 ms), whereas FID stopped counting at 165 ms!',
    ],
  },
  'scheduler-yield': {
    id: 'scheduler-yield',
    shortLabel: '3. scheduler.yield() (120 Hz)',
    title: 'Chunking Work Into 6 ms Slices with scheduler.yield() Under an 8.33 ms (120 Hz) Budget',
    refreshHz: 120,
    maxMs: 60,
    mode: 'timeline',
    lanes: ['Chunked Script', 'Tap Interaction', '120 Hz Paint'],
    spans: [
      {
        id: 'sy-c1',
        lane: 0,
        start: 0,
        end: 6,
        label: 'C1 6ms',
        shortLabel: 'C1',
        tone: 'accent',
        revealAtStep: 0,
      },
      {
        id: 'sy-c2',
        lane: 0,
        start: 8.33,
        end: 14.33,
        label: 'C2 6ms',
        shortLabel: 'C2',
        tone: 'accent',
        revealAtStep: 1,
      },
      {
        id: 'sy-delay',
        lane: 1,
        start: 10,
        end: 14.33,
        label: '4ms',
        shortLabel: '4ms',
        tone: 'teal',
        revealAtStep: 1,
      },
      {
        id: 'sy-proc',
        lane: 1,
        start: 14.33,
        end: 20.33,
        label: 'Tap 6ms',
        shortLabel: 'Tap',
        tone: 'ok',
        revealAtStep: 1,
      },
      {
        id: 'sy-paint1',
        lane: 2,
        start: 20.33,
        end: 24.33,
        label: 'Paint',
        shortLabel: 'P',
        tone: 'ok',
        revealAtStep: 2,
      },
      {
        id: 'sy-c3',
        lane: 0,
        start: 25,
        end: 31,
        label: 'C3 6ms',
        shortLabel: 'C3',
        tone: 'purple',
        revealAtStep: 2,
      },
      {
        id: 'sy-c4',
        lane: 0,
        start: 33.33,
        end: 39.33,
        label: 'C4 6ms',
        shortLabel: 'C4',
        tone: 'purple',
        revealAtStep: 2,
      },
    ],
    markers: [
      { time: 10, lane: 1, label: 'User Tap @10ms', tone: 'accent', revealAtStep: 0 },
      { time: 24.33, lane: 2, label: 'Next Paint @24.3ms', tone: 'ok', revealAtStep: 2 },
    ],
    questionStem:
      'Predict: After Chunk 2 finishes at 14.3 ms (yielded via scheduler.yield()), a user tap from t = 10 ms is waiting alongside a low-priority analytics task. What runs next?',
    options: [
      { id: 'c3-first', label: 'Chunk 3 runs immediately (ignores tap)' },
      { id: 'tap-then-c3', label: 'User Tap + Paint run first, then Chunk 3 resumes ahead of analytics' },
      { id: 'analytics-first', label: 'Analytics runs first; Chunk 3 goes to back of queue' },
    ],
    truthId: 'tap-then-c3',
    metricsAtFinal: [
      { label: 'Frame Budget (120 Hz)', value: '8.33 ms', tone: 'accent' },
      { label: 'Long Tasks (>50 ms)', value: '0', tone: 'ok' },
      { label: 'Resulting INP', value: '14.3 ms (Good)', tone: 'ok' },
    ],
    poEntryPreview:
      '{ entryType: "event", name: "click", startTime: 10.0, processingStart: 14.3, processingEnd: 20.3, duration: 14.3 }',
    stepSummaries: [
      'Chunk 1 (6 ms) yields cleanly inside the 8.33 ms (120 Hz) budget. A user tap arrives at t = 10 ms during Chunk 2. Predict scheduling order at the yield point.',
      'Observe Scheduling: At t = 14.3 ms, scheduler.yield() yields to higher-priority user input! Input Delay is just 4.3 ms and the 6 ms tap handler runs immediately.',
      'Explain: After Next Paint completes (t = 24.3 ms, INP = 14.3 ms), Chunk 3 resumes with prioritized continuation ahead of queued background analytics (avoiding setTimeout(0) starvation).',
    ],
  },
  'cls-session-window': {
    id: 'cls-session-window',
    shortLabel: '4. CLS Session Windowing',
    title: 'Layout Instability Entries Across 2.4 Seconds: Unsized Banner, Webfont Swap & Click Shift',
    refreshHz: 60,
    maxMs: 2400,
    mode: 'cls',
    lanes: ['Layout Shifts'],
    shifts: [
      {
        id: 's1',
        time: 450,
        score: 0.18,
        title: 'Shift #1: Unsized Ad',
        hadRecentInput: false,
        windowLabel: 'Window 1',
        revealAtStep: 0,
      },
      {
        id: 's2',
        time: 1050,
        score: 0.12,
        title: 'Shift #2: Webfont Swap',
        hadRecentInput: false,
        windowLabel: 'Window 1 (gap 0.6s < 1s)',
        revealAtStep: 1,
      },
      {
        id: 's3',
        time: 1950,
        score: 0.25,
        title: 'Shift #3: Accordion Open',
        hadRecentInput: true,
        windowLabel: 'Excluded (click @1600ms)',
        revealAtStep: 2,
      },
    ],
    markers: [
      { time: 1600, lane: 0, label: 'User Click @1600ms', tone: 'accent', revealAtStep: 0 },
    ],
    questionStem:
      'Predict: Shift #1 (0.18 at 450 ms) and Shift #2 (0.12 at 1050 ms) have no recent input; Shift #3 (0.25 at 1950 ms) occurs 350 ms after a click. What is CLS?',
    options: [
      { id: 'cls-055', label: '0.55 (sums all three layout shifts)' },
      { id: 'cls-030', label: '0.30 (Poor > 0.25; Shift #3 excluded)' },
      { id: 'cls-018', label: '0.18 (max single shift only)' },
    ],
    truthId: 'cls-030',
    metricsAtFinal: [
      { label: 'Window 1 Sum (#1 + #2)', value: '0.30 (Poor > 0.25)', tone: 'danger' },
      { label: 'Shift #3 (hadRecentInput)', value: '0.25 (Excluded)', tone: 'ok' },
      { label: 'Reported CLS Score', value: '0.30', tone: 'danger' },
    ],
    poEntryPreview:
      '{ entryType: "layout-shift", value: 0.12, hadRecentInput: false, startTime: 1050.0 } // #3 hadRecentInput: true -> ignored',
    stepSummaries: [
      'Inspect three layout-shift entries across 2.4 s, plus a user click at t = 1600 ms. Predict the final Cumulative Layout Shift (CLS) reported by PerformanceObserver.',
      'Observe Windowing: Shift #2 (1050 ms) occurs 600 ms after Shift #1 (450 ms). Since the gap is < 1 s and total span < 5 s, both merge into Session Window 1: 0.18 + 0.12 = 0.30.',
      'Explain: Shift #3 (0.25 at 1950 ms) occurs 350 ms (< 500 ms) after the click, so hadRecentInput is true and CLS ignores it. Final CLS = max window sum = 0.30 (Poor).',
    ],
  },
};

const STEP_LABELS = ['1. Predict', '2. Observe Timeline', '3. Metrics & Explain'] as const;

const TONE_VARS: Record<
  'accent' | 'ok' | 'warn' | 'danger' | 'purple' | 'teal',
  { fill: string; stroke: string; text: string }
> = {
  accent: { fill: 'var(--accent-soft)', stroke: 'var(--accent)', text: 'var(--accent)' },
  ok: { fill: 'var(--ok-soft)', stroke: 'var(--ok)', text: 'var(--ok)' },
  warn: { fill: 'var(--warn-soft)', stroke: 'var(--warn)', text: 'var(--warn)' },
  danger: { fill: 'var(--danger-soft)', stroke: 'var(--danger)', text: 'var(--danger)' },
  purple: { fill: 'var(--purple-soft)', stroke: 'var(--purple)', text: 'var(--purple)' },
  teal: { fill: 'var(--teal-soft)', stroke: 'var(--teal)', text: 'var(--teal)' },
};

export function CoreWebVitalsLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('microtask-starvation');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const preset = PRESETS[presetId];

  const selectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  const resetAll = () => {
    setStep(0);
    setPrediction(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      gsap.fromTo(
        '.cwv-anim-target',
        { opacity: 0.55, scale: 0.98 },
        { opacity: 1, scale: 1, duration: 0.24, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [presetId, step, reducedMotion] }
  );

  // SVG Geometry — generous spacing so labels & pills never collide with borders
  const svgW = 820;
  const labelW = 128;
  const trackRight = 796;
  const trackW = trackRight - labelW;
  const topPad = 34;
  const rowH = preset.mode === 'cls' ? 116 : 48;
  const svgH = topPad + preset.lanes.length * rowH + 34;
  const timeToX = (t: number) => labelW + (t / preset.maxMs) * trackW;

  const vsyncInterval = preset.refreshHz === 60 ? 16.67 : 8.33;
  const vsyncTicks: number[] = [];
  if (preset.mode === 'timeline') {
    for (let t = vsyncInterval; t < preset.maxMs - 1; t += vsyncInterval) {
      vsyncTicks.push(t);
    }
  }
  const tickStep =
    preset.maxMs >= 200 ? 3 : preset.refreshHz === 120 ? 2 : 1;

  const showExplain = step >= 2;
  const predictionMatched = prediction !== null && prediction === preset.truthId;
  const bannerClass = !showExplain
    ? ''
    : preset.id === 'scheduler-yield'
    ? 'lab-banner--ok'
    : preset.id === 'long-task-inp'
    ? 'lab-banner--warn'
    : 'lab-banner--danger';

  return (
    <CustomLab
      title="Interactive Event Loop, Frame Budget & Core Web Vitals Simulator"
      badge="Predict → Observe → Explain (POE) · Ch 4"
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
          <button type="button" className="step-btn" onClick={resetAll} title="Reset to Step 0">
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        {/* Presets + Step Pills */}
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

        {/* Step-0 POE Question Stem directly ABOVE Predict Buttons */}
        <div
          className="panel-box"
          style={{
            padding: '0.5rem 0.72rem',
            borderColor: 'var(--accent-border)',
            background: 'var(--bg-subtle)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.45rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.45rem', fontSize: '0.82rem', lineHeight: 1.4 }}>
            <HelpCircle size={15} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
            <span>{preset.questionStem}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
            <span className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
              Predict:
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

        {/* SVG Timeline / CLS Canvas */}
        <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.3rem', fontSize: '0.78rem' }}>
            <strong className="mono" style={{ color: 'var(--text)' }}>
              {preset.title}
            </strong>
            <span className="mono" style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>
              {preset.mode === 'timeline'
                ? `VSync: ${preset.refreshHz} Hz (${vsyncInterval} ms budget)`
                : 'Session Window: max 5 s, gap ≤ 1 s'}
            </span>
          </div>

          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: svgW, margin: '0 auto' }}
            role="img"
            aria-label={preset.title}
          >
            {/* VSync or Time Axis Ticks */}
            {preset.mode === 'timeline'
              ? vsyncTicks.map((t, idx) => {
                  const x = timeToX(t);
                  const showLabel = idx % tickStep === 0;
                  return (
                    <g key={`vsync-${idx}`}>
                      <line
                        x1={x}
                        y1={24}
                        x2={x}
                        y2={svgH - 22}
                        stroke="var(--border-strong)"
                        strokeDasharray="3 3"
                      />
                      {showLabel && (
                        <text
                          x={x}
                          y={svgH - 7}
                          textAnchor="middle"
                          fontSize="9"
                          fontFamily="var(--font-mono)"
                          fill="var(--text-faint)"
                        >
                          {Math.round(t)}ms
                        </text>
                      )}
                    </g>
                  );
                })
              : [0, 400, 800, 1200, 1600, 2000, 2400].map((t) => {
                  const x = timeToX(t);
                  return (
                    <g key={`cls-tick-${t}`}>
                      <line x1={x} y1={24} x2={x} y2={svgH - 22} stroke="var(--border)" strokeDasharray="2 3" />
                      <text
                        x={x}
                        y={svgH - 7}
                        textAnchor="middle"
                        fontSize="9"
                        fontFamily="var(--font-mono)"
                        fill="var(--text-faint)"
                      >
                        {t}ms
                      </text>
                    </g>
                  );
                })}

            {/* Start t=0 axis */}
            <line x1={labelW} y1={24} x2={labelW} y2={svgH - 22} stroke="var(--border-strong)" />
            <text x={labelW} y={svgH - 7} textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-faint)">
              0ms
            </text>

            {/* Lanes */}
            {preset.lanes.map((laneName, idx) => {
              const yMid = topPad + idx * rowH + rowH / 2;
              return (
                <g key={laneName}>
                  <line x1={labelW} y1={yMid} x2={trackRight} y2={yMid} stroke="var(--border)" strokeWidth="1" />
                  <rect x="8" y={yMid - 13} width="112" height="26" rx="5" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
                  <text
                    x="64"
                    y={yMid + 4}
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="var(--text)"
                  >
                    {laneName}
                  </text>
                </g>
              );
            })}

            {/* Timeline Spans */}
            {preset.mode === 'timeline' &&
              preset.spans?.map((sp) => {
                if (step < sp.revealAtStep) return null;
                const x = timeToX(sp.start);
                const w = Math.max(18, timeToX(sp.end) - x);
                const y = topPad + sp.lane * rowH + 10;
                const palette = TONE_VARS[sp.tone];
                const useLong = w >= sp.label.length * 6.8 + 12;
                const textToShow = useLong ? sp.label : (sp.shortLabel ?? sp.label);
                return (
                  <g key={sp.id} className="cwv-anim-target">
                    <rect
                      x={x}
                      y={y}
                      width={w}
                      height={28}
                      rx={5}
                      fill={palette.fill}
                      stroke={palette.stroke}
                      strokeWidth="1.6"
                    />
                    <text
                      x={x + w / 2}
                      y={y + 18}
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill="var(--text)"
                    >
                      {textToShow}
                    </text>
                  </g>
                );
              })}

            {/* CLS Session Window + Shifts */}
            {preset.mode === 'cls' && (
              <>
                {step >= 1 && (
                  <g className="cwv-anim-target">
                    <rect
                      x={timeToX(240)}
                      y={topPad + 6}
                      width={timeToX(1320) - timeToX(240)}
                      height={rowH - 12}
                      rx={8}
                      fill="var(--danger-soft)"
                      stroke="var(--danger-border)"
                      strokeDasharray="4 3"
                    />
                    <text
                      x={(timeToX(240) + timeToX(1320)) / 2}
                      y={topPad + 22}
                      textAnchor="middle"
                      fontSize="9.5"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill="var(--danger)"
                    >
                      Session Window 1 (gap 0.6s ≤ 1s) → sum = 0.30
                    </text>
                  </g>
                )}

                {preset.shifts?.map((sh) => {
                  if (step < sh.revealAtStep) return null;
                  const cx = timeToX(sh.time);
                  const yMid = topPad + rowH / 2 + 12;
                  const palette = sh.hadRecentInput ? TONE_VARS.ok : TONE_VARS.danger;
                  return (
                    <g key={sh.id} className="cwv-anim-target">
                      <rect
                        x={cx - 62}
                        y={yMid - 18}
                        width={124}
                        height={40}
                        rx={6}
                        fill={palette.fill}
                        stroke={palette.stroke}
                        strokeWidth="1.6"
                      />
                      <text
                        x={cx}
                        y={yMid - 2}
                        textAnchor="middle"
                        fontSize="10.2"
                        fontWeight="700"
                        fontFamily="var(--font-mono)"
                        fill={palette.text}
                      >
                        {sh.title.split(':')[0]}: {sh.score.toFixed(2)}
                      </text>
                      <text
                        x={cx}
                        y={yMid + 14}
                        textAnchor="middle"
                        fontSize="8.8"
                        fill="var(--text-secondary)"
                      >
                        {sh.hadRecentInput ? 'hadRecentInput=true' : sh.title.split(': ')[1]}
                      </text>
                    </g>
                  );
                })}
              </>
            )}

            {/* Markers (placed clearly above row 0 or below bars) */}
            {preset.markers?.map((m, idx) => {
              if (step < m.revealAtStep) return null;
              const x = timeToX(m.time);
              const palette = TONE_VARS[m.tone];
              const yLabel = 15;
              const clampedX = Math.max(labelW + 66, Math.min(trackRight - 66, x));
              return (
                <g key={`mk-${idx}`} className="cwv-anim-target">
                  <line
                    x1={x}
                    y1={22}
                    x2={x}
                    y2={svgH - 22}
                    stroke={palette.stroke}
                    strokeWidth="1.6"
                    strokeDasharray="2 2"
                  />
                  <rect
                    x={clampedX - 64}
                    y={yLabel - 12}
                    width={128}
                    height={16}
                    rx={4}
                    fill={palette.fill}
                    stroke={palette.stroke}
                  />
                  <text
                    x={clampedX}
                    y={yLabel - 1}
                    textAnchor="middle"
                    fontSize="8.8"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={palette.text}
                  >
                    {m.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Step 2 Metrics + PerformanceObserver Preview */}
        {showExplain && (
          <div className="lab-grid-3 cwv-anim-target">
            {preset.metricsAtFinal.map((m) => {
              const palette = TONE_VARS[m.tone];
              return (
                <div key={m.label} className="panel-box" style={{ padding: '0.5rem 0.7rem', borderColor: palette.stroke }}>
                  <div className="panel-box-title" style={{ marginBottom: '0.2rem' }}>{m.label}</div>
                  <div className="mono" style={{ fontSize: '0.92rem', fontWeight: 700, color: palette.text }}>
                    {m.value}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Step Explanation & Prediction Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.83rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showExplain && preset.id === 'scheduler-yield' && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showExplain && preset.id !== 'scheduler-yield' && (
                <AlertTriangle
                  size={17}
                  style={{ color: preset.id === 'long-task-inp' ? 'var(--warn)' : 'var(--danger)', flexShrink: 0, marginTop: 2 }}
                />
              )}
              <div>
                <strong>{STEP_LABELS[step]}:</strong> {preset.stepSummaries[step]}
              </div>
            </div>

            {showExplain && (
              <div
                className="mono"
                style={{
                  fontSize: '0.75rem',
                  paddingTop: '0.3rem',
                  borderTop: '1px solid var(--border)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                }}
              >
                <span style={{ color: 'var(--text-secondary)' }}>
                  PerformanceObserver: {preset.poEntryPreview}
                </span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched ? 'Prediction matched ✓' : 'Prediction differed — see timeline'}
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
