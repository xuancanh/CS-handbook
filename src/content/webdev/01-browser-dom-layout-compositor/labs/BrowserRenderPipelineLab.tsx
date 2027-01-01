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
  | 'animate-geometry'
  | 'animate-compositor'
  | 'layout-thrashing'
  | 'contained-subtree';

type PredictionChoice =
  | 'full-layout-jank'
  | 'compositor-only'
  | 'forced-sync-thrash'
  | 'scoped-or-skipped';

interface StageCost {
  stage: 'JS' | 'Style' | 'Layout' | 'Paint' | 'Composite';
  thread: 'main' | 'compositor';
  ms: number;
  active: boolean;
  note: string;
}

interface PipelinePreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  snippet: string;
  questionStem: string;
  truth: PredictionChoice;
  totalMs: number;
  dirtyScope: 'global' | 'layer-only' | 'thrash-loop' | 'contained';
  dirtyLabel: string;
  stages: StageCost[];
  stepSummaries: [string, string, string, string];
  verdictDetail: string;
}

const PREDICTION_LABELS: Record<PredictionChoice, string> = {
  'full-layout-jank': 'Layout + Paint (> 16.67 ms)',
  'compositor-only': 'Compositor Only (< 1 ms)',
  'forced-sync-thrash': 'Forced Sync Thrashing (N× Flushes)',
  'scoped-or-skipped': 'Scoped / Skipped Subtree (≤ 2 ms)',
};

const PRESETS: Record<PresetId, PipelinePreset> = {
  'animate-geometry': {
    id: 'animate-geometry',
    shortLabel: '1. Animate left / width',
    title: 'Geometry Animation: Mutating style.left on 1,200-Node Tree',
    snippet: 'requestAnimationFrame(() => { card.style.left = `${x}px`; });',
    questionStem:
      'A requestAnimationFrame callback mutates card.style.left every frame inside an uncontained 1,200-node DOM tree. Which pipeline stages run and will it hit 60 Hz (16.67 ms)?',
    truth: 'full-layout-jank',
    totalMs: 21.9,
    dirtyScope: 'global',
    dirtyLabel: 'NeedsLayout + NeedsPaint (propagates to ancestor/sibling boxes)',
    stages: [
      { stage: 'JS', thread: 'main', ms: 0.6, active: true, note: 'Mutates inline left' },
      { stage: 'Style', thread: 'main', ms: 1.8, active: true, note: 'Updates ComputedStyle' },
      { stage: 'Layout', thread: 'main', ms: 11.4, active: true, note: 'Reflows box geometry' },
      { stage: 'Paint', thread: 'main', ms: 7.2, active: true, note: 'Re-records & rasterizes' },
      { stage: 'Composite', thread: 'compositor', ms: 0.9, active: true, note: 'Uploads new tiles to GPU' },
    ],
    stepSummaries: [
      'Inspect the mutation: changing CSS left alters geometric layout coordinates on the Main Thread. Predict which pipeline stages run and whether it fits the 16.67 ms (60 Hz) frame budget.',
      'Dirty bits set: NeedsStyleRecalc + NeedsLayout + NeedsPaint. Because the parent container lacks CSS containment, Blink walks up and invalidates neighboring flow boxes.',
      'Main Thread executes JS (0.6 ms) → Style (1.8 ms) → Layout (11.4 ms) → Paint/Raster (7.2 ms) = 21.0 ms before handing off 0.9 ms to the GPU Compositor.',
      'Frame budget missed! Total 21.9 ms exceeds the 16.67 ms (60 Hz) deadline, dropping to ~30–45 fps. Animating transform: translateX() instead avoids both Layout and Paint.',
    ],
    verdictDetail: '21.9 ms total (Main Thread 21.0 ms) — misses 16.67 ms 60 Hz budget.',
  },
  'animate-compositor': {
    id: 'animate-compositor',
    shortLabel: '2. Animate transform / opacity',
    title: 'Compositor Animation: Mutating transform on Promoted Layer',
    snippet: 'requestAnimationFrame(() => { card.style.transform = `translateX(${x}px)`; });',
    questionStem:
      'The card is promoted to its own GPU compositor layer and JavaScript updates card.style.transform. Which stages execute on the Main Thread vs. the Compositor Thread?',
    truth: 'compositor-only',
    totalMs: 0.8,
    dirtyScope: 'layer-only',
    dirtyLabel: 'CompositorTransformDirty only (Layout & Paint skipped)',
    stages: [
      { stage: 'JS', thread: 'main', ms: 0.3, active: true, note: 'Updates transform matrix' },
      { stage: 'Style', thread: 'main', ms: 0.0, active: false, note: 'Skipped (fast-path)' },
      { stage: 'Layout', thread: 'main', ms: 0.0, active: false, note: 'Zero geometry change' },
      { stage: 'Paint', thread: 'main', ms: 0.0, active: false, note: 'GPU texture reused' },
      { stage: 'Composite', thread: 'compositor', ms: 0.5, active: true, note: 'GPU multiplies 4×4 matrix' },
    ],
    stepSummaries: [
      'Inspect the mutation: transform and opacity do not affect sibling box geometry or layer pixel contents. Predict the Main Thread and Compositor Thread cost.',
      'Dirty bit set: CompositorTransformDirty only. NeedsLayout and NeedsPaint stay FALSE—already-rasterized GPU texture tiles remain valid!',
      'Main Thread spends just 0.3 ms updating the transform property (or 0 ms if driven by CSS Keyframes or the Web Animations API (WAAPI) on the Compositor Thread), and the GPU Compositor draws in 0.5 ms.',
      'Passes both 60 Hz (16.67 ms) and 120 Hz (8.33 ms) effortlessly at 0.8 ms total! Even a busy Main Thread cannot stall a CSS/WAAPI compositor-driven transform.',
    ],
    verdictDetail: '0.8 ms total (0 ms Layout, 0 ms Paint) — locks 120 Hz smoothly.',
  },
  'layout-thrashing': {
    id: 'layout-thrashing',
    shortLabel: '3. offsetHeight Thrash Loop',
    title: 'Forced Synchronous Layout: 40× Write–Read Interleaving',
    snippet: 'for (const el of cards40) { el.style.width = `${w}px`; h = el.offsetHeight; }',
    questionStem:
      'A loop over 40 cards writes el.style.width and immediately reads el.offsetHeight on each iteration. What does the browser execute before the loop can finish?',
    truth: 'forced-sync-thrash',
    totalMs: 67.5,
    dirtyScope: 'thrash-loop',
    dirtyLabel: '40× Synchronous Style + Layout Flushes inside JS Task',
    stages: [
      { stage: 'JS', thread: 'main', ms: 2.1, active: true, note: '40 loop iterations' },
      { stage: 'Style', thread: 'main', ms: 12.4, active: true, note: '40× forced style recalcs' },
      { stage: 'Layout', thread: 'main', ms: 43.9, active: true, note: '40× synchronous reflows!' },
      { stage: 'Paint', thread: 'main', ms: 8.1, active: true, note: 'Paint runs at frame end' },
      { stage: 'Composite', thread: 'compositor', ms: 1.0, active: true, note: 'GPU layer composite' },
    ],
    stepSummaries: [
      'Inspect the loop: each iteration dirties geometry via style.width and immediately queries geometric offsetHeight. Predict the pipeline execution pattern.',
      'Write sets NeedsLayout = true; reading offsetHeight forces the engine to flush Style + Layout SYNCHRONOUSLY right inside JavaScript before returning the pixel integer—40 times in a row!',
      'Main Thread burns 56.3 ms on 40 back-to-back Style+Layout flushes inside the JS task itself, followed by 8.1 ms Paint and 1.0 ms Composite.',
      'Severe 67.5 ms Long Task (> 50 ms main-thread block, dropping 4 consecutive 60 Hz frames)! Batching all offsetHeight reads BEFORE all style.width writes collapses 40 layouts into 1.',
    ],
    verdictDetail: '67.5 ms total (40× synchronous layouts) — blocks Main Thread for 4 frames.',
  },
  'contained-subtree': {
    id: 'contained-subtree',
    shortLabel: '4. contain: strict / content-visibility',
    title: 'CSS Containment: Isolated Subtree & Off-Screen Skipping',
    snippet: '.widget { contain: strict; } /* or .feed-item { content-visibility: auto; } */',
    questionStem:
      'A DOM mutation updates text inside a widget with contain: strict (or an off-screen block with content-visibility: auto). How does the browser scope Style, Layout, and Paint?',
    truth: 'scoped-or-skipped',
    totalMs: 1.9,
    dirtyScope: 'contained',
    dirtyLabel: 'Isolated O(k) subtree boundary (or skipped off-screen)',
    stages: [
      { stage: 'JS', thread: 'main', ms: 0.4, active: true, note: 'Updates local text node' },
      { stage: 'Style', thread: 'main', ms: 0.5, active: true, note: 'Scoped to widget subtree' },
      { stage: 'Layout', thread: 'main', ms: 0.4, active: true, note: 'Stopped at contain root' },
      { stage: 'Paint', thread: 'main', ms: 0.4, active: true, note: 'Clipped to widget bounds' },
      { stage: 'Composite', thread: 'compositor', ms: 0.2, active: true, note: 'Composite widget tile' },
    ],
    stepSummaries: [
      'Inspect the CSS boundary: contain: strict (size + layout + style + paint) guarantees internal changes cannot alter ancestor or sibling box sizes. Predict the cost.',
      'Dirty propagation hits the containment root and STOPS: external document layout is untouched. With content-visibility: auto off-screen, Layout and Paint drop to 0 ms until scrolled near viewport.',
      'Main Thread resolves local Style (0.5 ms), local Layout (0.4 ms), and clipped Paint (0.4 ms) in 1.7 ms total, then GPU composites in 0.2 ms.',
      '1.9 ms total! Containment converts O(N_document) reflows into O(N_widget) updates and lets content-visibility: auto skip off-screen subtrees altogether.',
    ],
    verdictDetail: '1.9 ms total — bounded subtree fits cleanly inside 8.33 ms (120 Hz) budget.',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Dirty Bits & Scope',
  '3. Thread Execution',
  '4. Frame Budget & Verdict',
] as const;

export function BrowserRenderPipelineLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('animate-geometry');
  const [step, setStep] = useState<number>(0); // Initialize at Step 0 for POE learning
  const [prediction, setPrediction] = useState<PredictionChoice | null>(null);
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
        '.brp-anim-target',
        { opacity: 0.5, scale: 0.98 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.25,
          stagger: 0.04,
          ease: 'power2.out',
          overwrite: 'auto',
        }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const showDirty = step >= 1;
  const showTimeline = step >= 2;
  const showVerdict = step >= 3;

  const isHealthy = preset.totalMs <= 16.67;
  const bannerClass = !showVerdict
    ? ''
    : isHealthy
    ? 'lab-banner--ok'
    : preset.truth === 'forced-sync-thrash'
    ? 'lab-banner--danger'
    : 'lab-banner--warn';

  const predictionMatched = prediction !== null && prediction === preset.truth;

  // Timeline SVG math
  const svgW = 820;
  const svgH = 222;
  const laneX = 148;
  const laneMaxW = 640;
  const maxMsScale = preset.totalMs > 30 ? 75 : 26;
  const msToW = (ms: number) => Math.max(0, (ms / maxMsScale) * laneMaxW);

  const mainStages = preset.stages.filter((s) => s.thread === 'main' && s.ms > 0);
  const compStages = preset.stages.filter((s) => s.thread === 'compositor' && s.ms > 0);
  const mainTotal = mainStages.reduce((acc, s) => acc + s.ms, 0);

  const stageColor = (stage: StageCost['stage']) => {
    switch (stage) {
      case 'JS':
        return { fill: 'var(--warn-soft)', stroke: 'var(--warn)' };
      case 'Style':
        return { fill: 'var(--purple-soft)', stroke: 'var(--purple)' };
      case 'Layout':
        return { fill: 'var(--danger-soft)', stroke: 'var(--danger)' };
      case 'Paint':
        return { fill: 'var(--teal-soft)', stroke: 'var(--teal)' };
      case 'Composite':
        return { fill: 'var(--ok-soft)', stroke: 'var(--ok)' };
    }
  };

  return (
    <CustomLab
      title="Browser Rendering Pipeline & Frame Budget Simulator"
      badge="Pipeline Lab · POE"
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
            <RotateCcw size={13} />
          </button>
        </>
      }
    >
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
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

        {/* Step Selector Pills */}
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

        {/* Prediction Question Stem Directly ABOVE Predict: Buttons */}
        <div
          className="panel-box"
          style={{
            padding: '0.55rem 0.75rem',
            background: 'var(--bg-subtle)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.45rem',
          }}
        >
          <div style={{ fontSize: '0.82rem', color: 'var(--text)', fontWeight: 600 }}>
            {preset.questionStem}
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

        {/* Visual Stage Canvas */}
        <div className="panel-box" style={{ padding: '0.6rem 0.75rem' }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '0.4rem',
              marginBottom: '0.45rem',
            }}
          >
            <strong className="mono" style={{ fontSize: '0.79rem', color: 'var(--text)' }}>
              {preset.title}
            </strong>
            <code
              style={{
                fontSize: '0.73rem',
                padding: '0.15rem 0.45rem',
                borderRadius: 5,
                background: 'var(--bg-code)',
                border: '1px solid var(--border)',
              }}
            >
              {preset.snippet}
            </code>
          </div>

          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: svgW, margin: '0 auto' }}
            role="img"
            aria-label={`Browser rendering pipeline visualization for ${preset.title}`}
          >
            <defs>
              <marker id="brp-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--border-strong)" />
              </marker>
            </defs>

            {/* Top Row: 5 Pipeline Stage Status Boxes */}
            {preset.stages.map((st, idx) => {
              const x = 18 + idx * 158;
              const y = 14;
              const w = 142;
              const h = 58;
              const c = stageColor(st.stage);
              const isLit = !showDirty || st.active;
              return (
                <g key={st.stage} className="brp-anim-target" opacity={isLit ? 1 : 0.36}>
                  <rect
                    x={x}
                    y={y}
                    width={w}
                    height={h}
                    rx={8}
                    fill={showDirty && st.active ? c.fill : 'var(--bg-subtle)'}
                    stroke={showDirty && st.active ? c.stroke : 'var(--border-strong)'}
                    strokeWidth={showDirty && st.active ? 1.8 : 1.2}
                  />
                  <text
                    x={x + w / 2}
                    y={y + 21}
                    textAnchor="middle"
                    fontSize="11.5"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="var(--text)"
                  >
                    {st.stage}
                  </text>
                  <text
                    x={x + w / 2}
                    y={y + 38}
                    textAnchor="middle"
                    fontSize="9.3"
                    fill="var(--text-secondary)"
                  >
                    {showDirty ? (st.active ? `${st.ms.toFixed(1)} ms` : 'SKIPPED') : st.thread === 'main' ? 'Main Thread' : 'GPU Compositor'}
                  </text>
                  <text
                    x={x + w / 2}
                    y={y + 51}
                    textAnchor="middle"
                    fontSize="8.3"
                    fill="var(--text-muted)"
                  >
                    {st.note}
                  </text>
                  {idx < preset.stages.length - 1 && (
                    <line
                      x1={x + w + 2}
                      y1={y + h / 2}
                      x2={x + 156}
                      y2={y + h / 2}
                      stroke="var(--border-strong)"
                      strokeWidth="1.5"
                      markerEnd="url(#brp-arr)"
                    />
                  )}
                </g>
              );
            })}

            {/* Middle Scope Banner */}
            <rect
              x="18"
              y="84"
              width="784"
              height="24"
              rx="6"
              fill={
                !showDirty
                  ? 'var(--bg-subtle)'
                  : preset.dirtyScope === 'layer-only' || preset.dirtyScope === 'contained'
                  ? 'var(--ok-soft)'
                  : 'var(--warn-soft)'
              }
              stroke="var(--border)"
            />
            <text
              x="410"
              y="100"
              textAnchor="middle"
              fontSize="10.2"
              fontWeight="650"
              fontFamily="var(--font-mono)"
              fill="var(--text)"
            >
              {showDirty
                ? `Dirty Scope: ${preset.dirtyLabel}`
                : 'Step 1 (Inspect & Predict): Predict Main Thread vs. GPU Compositor execution before advancing'}
            </text>

            {/* Bottom Thread Execution Lanes */}
            {/* Main Thread Lane */}
            <rect x="18" y="120" width="122" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
            <text x="79" y="140" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              Main Thread
            </text>
            <line x1={laneX} y1="136" x2={laneX + laneMaxW} y2="136" stroke="var(--border)" strokeWidth="1" />

            {/* GPU Compositor Thread Lane */}
            <rect x="18" y="162" width="122" height="32" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
            <text x="79" y="182" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              Compositor/GPU
            </text>
            <line x1={laneX} y1="178" x2={laneX + laneMaxW} y2="178" stroke="var(--border)" strokeWidth="1" />

            {/* 8.33 ms (120 Hz) and 16.67 ms (60 Hz) Deadline Lines */}
            <line
              x1={laneX + msToW(8.33)}
              y1="116"
              x2={laneX + msToW(8.33)}
              y2="198"
              stroke="var(--teal)"
              strokeWidth="1.3"
              strokeDasharray="3 3"
            />
            <text
              x={laneX + msToW(8.33)}
              y="211"
              textAnchor="end"
              fontSize="8.8"
              fontFamily="var(--font-mono)"
              fill="var(--teal)"
            >
              8.3ms (120Hz)
            </text>

            <line
              x1={laneX + msToW(16.67)}
              y1="116"
              x2={laneX + msToW(16.67)}
              y2="198"
              stroke="var(--danger)"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
            <text
              x={laneX + msToW(16.67) + 4}
              y="211"
              textAnchor="start"
              fontSize="8.8"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill="var(--danger)"
            >
              16.7ms (60Hz)
            </text>

            {/* Execution Bars (Step >= 2) */}
            {showTimeline && (() => {
              let cursorX = laneX;
              return (
                <g className="brp-anim-target">
                  {mainStages.map((st) => {
                    const barW = Math.max(8, msToW(st.ms));
                    const x = cursorX;
                    cursorX += barW + 2;
                    const c = stageColor(st.stage);
                    return (
                      <g key={`bar-${st.stage}`}>
                        <rect
                          x={x}
                          y={122}
                          width={barW}
                          height={28}
                          rx={4}
                          fill={c.fill}
                          stroke={c.stroke}
                          strokeWidth="1.5"
                        />
                        {barW >= 34 && (
                          <text
                            x={x + barW / 2}
                            y={140}
                            textAnchor="middle"
                            fontSize="9.3"
                            fontWeight="700"
                            fontFamily="var(--font-mono)"
                            fill="var(--text)"
                          >
                            {st.stage}
                          </text>
                        )}
                      </g>
                    );
                  })}

                  {compStages.map((st) => {
                    const startX = laneX + msToW(mainTotal) + 4;
                    const barW = Math.max(12, msToW(st.ms));
                    const c = stageColor(st.stage);
                    const placeLeft = startX + barW + 92 > svgW - 12;
                    return (
                      <g key={`comp-${st.stage}`}>
                        <rect
                          x={startX}
                          y={164}
                          width={barW}
                          height={28}
                          rx={4}
                          fill={c.fill}
                          stroke={c.stroke}
                          strokeWidth="1.6"
                        />
                        <text
                          x={placeLeft ? startX - 8 : startX + barW + 8}
                          y={182}
                          textAnchor={placeLeft ? 'end' : 'start'}
                          fontSize="9.6"
                          fontWeight="700"
                          fontFamily="var(--font-mono)"
                          fill="var(--text)"
                        >
                          {preset.totalMs.toFixed(1)} ms total
                        </text>
                      </g>
                    );
                  })}
                </g>
              );
            })()}
          </svg>
        </div>

        {/* Step Summary & Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && isHealthy && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && !isHealthy && (
                <AlertTriangle
                  size={17}
                  style={{
                    color: preset.truth === 'forced-sync-thrash' ? 'var(--danger)' : 'var(--warn)',
                    flexShrink: 0,
                    marginTop: 2,
                  }}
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
                  <strong>Verdict:</strong> {PREDICTION_LABELS[preset.truth]} — {preset.verdictDetail}
                </span>
                {prediction !== null && (
                  <span
                    style={{
                      color: predictionMatched ? 'var(--ok)' : 'var(--danger)',
                      fontWeight: 700,
                    }}
                  >
                    {predictionMatched
                      ? 'Prediction matched ✓'
                      : `Your prediction (${PREDICTION_LABELS[prediction]}) differed`}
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
