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
  | 'swr-edge-shield'
  | 'vary-fragmentation'
  | 'streaming-hydration'
  | 'stale-optimistic-race';

type Tone = 'accent' | 'ok' | 'warn' | 'danger' | 'purple' | 'teal';

interface TimelineSpan {
  id: string;
  lane: number;
  start: number;
  end: number;
  label: string;
  shortLabel?: string;
  tone: Tone;
  revealAtStep: number;
}

interface TimelineMarker {
  time: number;
  label: string;
  tone: Tone;
  revealAtStep: number;
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  axisUnit: string;
  maxTime: number;
  ticks: number[];
  lanes: string[];
  spans: TimelineSpan[];
  markers: TimelineMarker[];
  questionStem: string;
  options: { id: string; label: string }[];
  truthId: string;
  verdictTone: 'ok' | 'warn' | 'danger';
  metricsAtFinal: { label: string; value: string; tone: Tone }[];
  tracePreview: string;
  stepSummaries: [string, string, string];
}

const TONE_VARS: Record<Tone, { fill: string; stroke: string; text: string }> = {
  accent: { fill: 'var(--accent-soft)', stroke: 'var(--accent)', text: 'var(--accent)' },
  ok: { fill: 'var(--ok-soft)', stroke: 'var(--ok)', text: 'var(--ok)' },
  warn: { fill: 'var(--warn-soft)', stroke: 'var(--warn)', text: 'var(--warn)' },
  danger: { fill: 'var(--danger-soft)', stroke: 'var(--danger)', text: 'var(--danger)' },
  purple: { fill: 'var(--purple-soft)', stroke: 'var(--purple)', text: 'var(--purple)' },
  teal: { fill: 'var(--teal-soft)', stroke: 'var(--teal)', text: 'var(--teal)' },
};

const PRESETS: Record<PresetId, LabPreset> = {
  'swr-edge-shield': {
    id: 'swr-edge-shield',
    shortLabel: '1. SWR & Origin Shield',
    title: '400 Concurrent Clients Hit Expired Cache (t = 65 s) Inside stale-while-revalidate=300',
    axisUnit: 'ms',
    maxTime: 360,
    ticks: [0, 60, 120, 180, 240, 300, 360],
    lanes: ['400 Clients', 'Edge POPs (4)', 'Origin Shield + DB'],
    spans: [
      {
        id: 'swr-req',
        lane: 0,
        start: 0,
        end: 18,
        label: '400 GET /feed (STALE HIT 14ms)',
        shortLabel: '14ms',
        tone: 'ok',
        revealAtStep: 0,
      },
      {
        id: 'swr-pop',
        lane: 1,
        start: 14,
        end: 44,
        label: '4 POPs emit bg revalidate',
        shortLabel: '4 POP',
        tone: 'accent',
        revealAtStep: 1,
      },
      {
        id: 'swr-shield',
        lane: 2,
        start: 44,
        end: 290,
        label: 'Origin Shield collapses 4 → 1 Origin DB query (246ms)',
        shortLabel: '1 Origin query',
        tone: 'purple',
        revealAtStep: 1,
      },
      {
        id: 'swr-fresh',
        lane: 1,
        start: 290,
        end: 350,
        label: 'Fresh copy cached (age=0)',
        shortLabel: 'Fresh',
        tone: 'ok',
        revealAtStep: 2,
      },
    ],
    markers: [
      { time: 14, label: 'Clients unblocked @14ms', tone: 'ok', revealAtStep: 1 },
      { time: 290, label: 'Cache refreshed @290ms', tone: 'purple', revealAtStep: 2 },
    ],
    questionStem:
      'At t = 65 s, max-age=60 has expired, still inside stale-while-revalidate=300. What do the 400 clients experience, and how many queries reach the Origin Database behind an Origin Shield with request collapsing?',
    options: [
      { id: 'stale-1-origin', label: 'Immediate stale HIT (~14 ms) + 1 collapsed Origin query' },
      { id: 'block-400-origin', label: '300 ms blocking stall + 400 Origin queries' },
      { id: 'stale-400-origin', label: 'Immediate stale HIT + 400 uncoalesced Origin queries' },
    ],
    truthId: 'stale-1-origin',
    verdictTone: 'ok',
    metricsAtFinal: [
      { label: 'Client TTFB (Time to First Byte)', value: '14 ms (Age: 65)', tone: 'ok' },
      { label: 'Origin Shield Collapsing', value: '400 → 1 query', tone: 'purple' },
      { label: 'Origin CPU Spike', value: '0.25% (Protected)', tone: 'ok' },
    ],
    tracePreview:
      'HTTP/2 200 · Cache-Control: public, s-maxage=60, stale-while-revalidate=300 · X-Cache: STALE · Collapsed-Requests: 399',
    stepSummaries: [
      '400 clients request /feed at t = 65 s (5 s past s-maxage=60, within SWR=300). Predict client TTFB and Origin Database query fan-out.',
      'Observe: Edge POPs serve the stale cached body in 14 ms without blocking clients, while background revalidation locks on the Origin Shield—collapsing 4 regional POP misses into 1 Origin fetch.',
      'Explain: Pairing stale-while-revalidate (hides revalidation latency from users) with Origin Shield request collapsing (prevents thundering herds) bounds Origin load to O(1) per expired key.',
    ],
  },
  'vary-fragmentation': {
    id: 'vary-fragmentation',
    shortLabel: '2. Vary Cache Explosion',
    title: 'GET /api/catalog With Vary: User-Agent, Accept-Encoding Across 6 Distinct Browsers',
    axisUnit: 'req',
    maxTime: 6,
    ticks: [0, 1, 2, 3, 4, 5, 6],
    lanes: ['Incoming Client', 'Cache Key Tuple', 'Origin Hit / Miss'],
    spans: [
      {
        id: 'vf-r1',
        lane: 0,
        start: 0,
        end: 1,
        label: 'Chrome 131',
        shortLabel: 'C131',
        tone: 'accent',
        revealAtStep: 0,
      },
      {
        id: 'vf-r2',
        lane: 0,
        start: 1,
        end: 2,
        label: 'Chrome 130',
        shortLabel: 'C130',
        tone: 'accent',
        revealAtStep: 0,
      },
      {
        id: 'vf-r3',
        lane: 0,
        start: 2,
        end: 3,
        label: 'Safari 18',
        shortLabel: 'S18',
        tone: 'teal',
        revealAtStep: 0,
      },
      {
        id: 'vf-r4',
        lane: 0,
        start: 3,
        end: 4,
        label: 'Firefox 133',
        shortLabel: 'FF',
        tone: 'purple',
        revealAtStep: 0,
      },
      {
        id: 'vf-r5',
        lane: 0,
        start: 4,
        end: 5,
        label: 'iOS WebView',
        shortLabel: 'iOS',
        tone: 'warn',
        revealAtStep: 0,
      },
      {
        id: 'vf-r6',
        lane: 0,
        start: 5,
        end: 6,
        label: 'Android',
        shortLabel: 'Andr',
        tone: 'warn',
        revealAtStep: 0,
      },
      {
        id: 'vf-keys',
        lane: 1,
        start: 0,
        end: 6,
        label: '6 distinct (URL + Accept-Encoding + full User-Agent) buckets',
        shortLabel: '6 fragmented keys',
        tone: 'danger',
        revealAtStep: 1,
      },
      {
        id: 'vf-miss1',
        lane: 2,
        start: 0,
        end: 1,
        label: 'MISS',
        shortLabel: 'M1',
        tone: 'danger',
        revealAtStep: 2,
      },
      {
        id: 'vf-miss2',
        lane: 2,
        start: 1,
        end: 2,
        label: 'MISS',
        shortLabel: 'M2',
        tone: 'danger',
        revealAtStep: 2,
      },
      {
        id: 'vf-miss3',
        lane: 2,
        start: 2,
        end: 3,
        label: 'MISS',
        shortLabel: 'M3',
        tone: 'danger',
        revealAtStep: 2,
      },
      {
        id: 'vf-miss4',
        lane: 2,
        start: 3,
        end: 4,
        label: 'MISS',
        shortLabel: 'M4',
        tone: 'danger',
        revealAtStep: 2,
      },
      {
        id: 'vf-miss5',
        lane: 2,
        start: 4,
        end: 5,
        label: 'MISS',
        shortLabel: 'M5',
        tone: 'danger',
        revealAtStep: 2,
      },
      {
        id: 'vf-miss6',
        lane: 2,
        start: 5,
        end: 6,
        label: 'MISS',
        shortLabel: 'M6',
        tone: 'danger',
        revealAtStep: 2,
      },
    ],
    markers: [
      { time: 3, label: '0% Hit Ratio across 6 reqs', tone: 'danger', revealAtStep: 2 },
    ],
    questionStem:
      'Origin returns Cache-Control: public, s-maxage=3600 alongside Vary: User-Agent, Accept-Encoding. Six sequential requests arrive for the exact same URL from 6 distinct browser User-Agent strings. How many Edge cache misses occur?',
    options: [
      { id: '1-miss', label: '1 miss (5 hits share the URL key)' },
      { id: '2-misses', label: '2 misses (grouped by gzip vs. br)' },
      { id: '6-misses', label: '6 misses (~0% hit rate; every UA fragments the key)' },
    ],
    truthId: '6-misses',
    verdictTone: 'danger',
    metricsAtFinal: [
      { label: 'Edge Cache Hit Ratio', value: '0% (0 / 6)', tone: 'danger' },
      { label: 'Key Cardinality', value: 'O(|UA strings|)', tone: 'warn' },
      { label: 'Fix', value: 'Vary: Accept-Encoding', tone: 'ok' },
    ],
    tracePreview:
      'Bad: Vary: User-Agent, Accept-Encoding  →  Good: Vary: Accept-Encoding (+ normalize device class at Edge before lookup)',
    stepSummaries: [
      'Six requests target the identical /api/catalog URL with s-maxage=3600, but Vary includes User-Agent. Predict how many CDN cache misses occur.',
      'Observe: A shared cache must include every header named in Vary inside its primary lookup key. Thousands of Chrome/Safari/WebView patch versions produce thousands of disjoint keys.',
      'Explain: Vary: User-Agent (or Cookie) collapses CDN hit ratio near 0% and evicts hot objects via LRU churn. Restrict Vary to Accept-Encoding or normalize coarse buckets (mobile/desktop) at the Edge.',
    ],
  },
  'streaming-hydration': {
    id: 'streaming-hydration',
    shortLabel: '3. Streaming SSR + Hydration',
    title: 'Streaming Server-Side Rendering (20ms Shell + 420ms Slow DB) vs. User Tap at t = 180ms',
    axisUnit: 'ms',
    maxTime: 500,
    ticks: [0, 100, 200, 300, 400, 500],
    lanes: ['HTML Stream', 'Slow <Feed /> DB', 'Main Thread Hydrate'],
    spans: [
      {
        id: 'st-shell',
        lane: 0,
        start: 0,
        end: 25,
        label: 'Chunk 1: Shell + <NavMenu> + Fallback',
        shortLabel: 'Shell',
        tone: 'ok',
        revealAtStep: 0,
      },
      {
        id: 'st-db',
        lane: 1,
        start: 0,
        end: 420,
        label: 'Slow SQL Recommendations Query (420 ms)',
        shortLabel: '420ms DB',
        tone: 'warn',
        revealAtStep: 0,
      },
      {
        id: 'st-nav-hyd',
        lane: 2,
        start: 60,
        end: 105,
        label: 'Shell Hydrated',
        shortLabel: 'Shell',
        tone: 'accent',
        revealAtStep: 1,
      },
      {
        id: 'st-click-pri',
        lane: 2,
        start: 180,
        end: 205,
        label: 'Tap @180ms!',
        shortLabel: 'Tap',
        tone: 'purple',
        revealAtStep: 1,
      },
      {
        id: 'st-rc',
        lane: 0,
        start: 420,
        end: 455,
        label: 'Chunk 2: $RC',
        shortLabel: '$RC',
        tone: 'teal',
        revealAtStep: 2,
      },
      {
        id: 'st-feed-hyd',
        lane: 2,
        start: 455,
        end: 495,
        label: 'Feed',
        shortLabel: 'Feed',
        tone: 'ok',
        revealAtStep: 2,
      },
    ],
    markers: [
      { time: 25, label: 'FCP/TTFB @25ms', tone: 'ok', revealAtStep: 1 },
      { time: 180, label: 'User taps <NavMenu> @180ms', tone: 'purple', revealAtStep: 1 },
      { time: 420, label: 'Template swap @420ms', tone: 'teal', revealAtStep: 2 },
    ],
    questionStem:
      'Using Streaming SSR (renderToPipeableStream) with <Suspense> around the 420 ms <Feed /> query, what happens when the user taps <NavMenu> in the shell at t = 180 ms?',
    options: [
      { id: 'blocked-420', label: 'Screen stays blank and tap is lost until t = 420 ms' },
      { id: 'shell-hydrates-first', label: 'Shell painted at 25 ms; Selective Hydration handles tap immediately' },
      { id: 'csr-blank', label: 'Browser aborts stream and falls back to Client-Side Rendering' },
    ],
    truthId: 'shell-hydrates-first',
    verdictTone: 'ok',
    metricsAtFinal: [
      { label: 'TTFB (Streaming vs Monolith)', value: '25 ms vs 420 ms', tone: 'ok' },
      { label: 'Tap INP @180ms', value: '25 ms (Interactive)', tone: 'purple' },
      { label: 'Suspense Boundary Swap', value: 'Out-of-order $RC', tone: 'teal' },
    ],
    tracePreview:
      'HTTP Chunk 1 (t=25ms): <template id="B:0"></template> + Fallback  →  Chunk 2 (t=420ms): <div hidden id="S:0">...</div><script>$RC("B:0","S:0")</script>',
    stepSummaries: [
      'The server flushes Chunk 1 (shell + <Suspense> fallback) in 25 ms while the 420 ms database query still runs. Predict what happens when a user clicks <NavMenu> at t = 180 ms.',
      'Observe: Because Chunk 1 already reached the browser, First Contentful Paint and <NavMenu> hydration succeed long before 420 ms. Selective Hydration prioritizes any clicked <Suspense> boundary.',
      'Explain: Streaming SSR decouples TTFB/FCP from the slowest backend query, and Selective Hydration prevents large un-streamed trees from holding user interactions hostage.',
    ],
  },
  'stale-optimistic-race': {
    id: 'stale-optimistic-race',
    shortLabel: '4. Optimistic UI Race',
    title: 'Rapid Edits: Slow Mutation #1 ("A", Fails @600ms) vs. Fast Mutation #2 ("Ada", Succeeds @140ms)',
    axisUnit: 'ms',
    maxTime: 660,
    ticks: [0, 120, 240, 360, 480, 600, 660],
    lanes: ['UI Optimistic State', 'PATCH #1 ("A", fails)', 'PATCH #2 ("Ada", ok)'],
    spans: [
      {
        id: 'or-m1',
        lane: 1,
        start: 0,
        end: 600,
        label: 'PATCH #1 ("A") in-flight → HTTP 500 @600ms',
        shortLabel: 'PATCH #1 → 500',
        tone: 'danger',
        revealAtStep: 0,
      },
      {
        id: 'or-m2',
        lane: 2,
        start: 40,
        end: 160,
        label: 'PATCH #2 ("Ada") → 200 OK',
        shortLabel: '200 OK',
        tone: 'ok',
        revealAtStep: 0,
      },
      {
        id: 'or-ui0',
        lane: 0,
        start: 0,
        end: 40,
        label: '"A"',
        shortLabel: '"A"',
        tone: 'accent',
        revealAtStep: 1,
      },
      {
        id: 'or-ui1',
        lane: 0,
        start: 40,
        end: 600,
        label: 'UI shows "Ada" (server = "Ada")',
        shortLabel: '"Ada"',
        tone: 'ok',
        revealAtStep: 1,
      },
      {
        id: 'or-ui-bug',
        lane: 0,
        start: 600,
        end: 660,
        label: 'BUG→"Alice"',
        shortLabel: 'BUG',
        tone: 'danger',
        revealAtStep: 2,
      },
    ],
    markers: [
      { time: 160, label: 'Server commits "Ada" @160ms', tone: 'ok', revealAtStep: 1 },
      { time: 600, label: 'Stale #1 rollback @600ms', tone: 'danger', revealAtStep: 2 },
    ],
    questionStem:
      'Initial name is "Alice". Mutation #1 ("A", slow, will fail at t = 600 ms) starts before Mutation #2 ("Ada", fast, succeeds at t = 160 ms). Without epoch/inflight guards, what happens to the UI at t = 600 ms?',
    options: [
      { id: 'stays-ada', label: 'UI stays "Ada" because HTTP/2 serializes mutations' },
      { id: 'corrupted-rollback', label: 'Late error #1 rolls cache back to stale "Alice" (data loss)' },
      { id: 'browser-aborts', label: 'Browser automatically cancels Mutation #1 when #2 starts' },
    ],
    truthId: 'corrupted-rollback',
    verdictTone: 'danger',
    metricsAtFinal: [
      { label: 'Server Authoritative Value', value: '"Ada" (Req #2 won)', tone: 'ok' },
      { label: 'Unguarded UI After t=600ms', value: '"Alice" (Stale rollback!)', tone: 'danger' },
      { label: 'Fix (Epoch / Inflight Gate)', value: 'Rollback iff epoch === latest', tone: 'accent' },
    ],
    tracePreview:
      'Guard: onMutate saves (prev, epoch = ++seq); onError rolls back ONLY if epoch === seq; onSettled invalidates ONLY if isMutating() === 1',
    stepSummaries: [
      'Two optimistic PATCH mutations overlap: #1 ("A") stalls for 600 ms and fails; #2 ("Ada") commits at 160 ms. Predict the UI state at t = 600 ms without concurrency guards.',
      'Observe: At t = 160 ms, server state and UI both agree on "Ada". Meanwhile #1 is still in flight holding its t = 0 snapshot prev = "Alice" in its closure.',
      'Explain: When #1 rejects at t = 600 ms, a naive onError(prev) blindly overwrites "Ada" with "Alice". Guard rollbacks with a monotonic mutation epoch and defer query invalidation until inflight count returns to 0.',
    ],
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Observe Trace',
  '3. Explain & Metrics',
] as const;

export function HttpCacheHydrationLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('swr-edge-shield');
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
        '.ch3-anim-target',
        { opacity: 0.45, y: 6 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const svgW = 820;
  const labelRectW = 142;
  const labelW = 158;
  const trackRight = 800;
  const trackW = trackRight - labelW;
  const topPad = 36;
  const rowH = 48;
  const svgH = topPad + preset.lanes.length * rowH + 30;
  const timeToX = (t: number) => labelW + (t / preset.maxTime) * trackW;

  const showExplain = step >= 2;
  const predictionMatched = prediction !== null && prediction === preset.truthId;
  const bannerClass = !showExplain
    ? ''
    : preset.verdictTone === 'ok'
    ? 'lab-banner--ok'
    : preset.verdictTone === 'warn'
    ? 'lab-banner--warn'
    : 'lab-banner--danger';

  return (
    <CustomLab
      title="Interactive Lab: HTTP Caching, Origin Shielding, Streaming SSR & Optimistic Races"
      badge="POE Simulator · Ch 6"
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
        {/* Scenario Preset Pills & Step Pills */}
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

        {/* Timeline SVG */}
        <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '0.4rem',
              marginBottom: '0.3rem',
              fontSize: '0.78rem',
            }}
          >
            <strong className="mono" style={{ color: 'var(--text)' }}>
              {preset.title}
            </strong>
            <span className="mono" style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>
              POE (Predict → Observe → Explain) Trace
            </span>
          </div>

          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: svgW, margin: '0 auto' }}
            role="img"
            aria-label={preset.title}
          >
            {/* Grid ticks */}
            {preset.ticks.map((t) => {
              const x = timeToX(t);
              return (
                <g key={`tick-${t}`}>
                  <line
                    x1={x}
                    y1={24}
                    x2={x}
                    y2={svgH - 22}
                    stroke="var(--border)"
                    strokeDasharray="3 3"
                  />
                  <text
                    x={x}
                    y={svgH - 7}
                    textAnchor="middle"
                    fontSize="9"
                    fontFamily="var(--font-mono)"
                    fill="var(--text-faint)"
                  >
                    {t}
                    {preset.axisUnit === 'ms' ? 'ms' : ''}
                  </text>
                </g>
              );
            })}

            {/* Lanes */}
            {preset.lanes.map((laneName, idx) => {
              const yMid = topPad + idx * rowH + rowH / 2;
              return (
                <g key={laneName}>
                  <line x1={labelW} y1={yMid} x2={trackRight} y2={yMid} stroke="var(--border)" strokeWidth="1" />
                  <rect
                    x="8"
                    y={yMid - 13}
                    width={labelRectW}
                    height="26"
                    rx="5"
                    fill="var(--bg-subtle)"
                    stroke="var(--border-strong)"
                  />
                  <text
                    x={8 + labelRectW / 2}
                    y={yMid + 4}
                    textAnchor="middle"
                    fontSize="9.2"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="var(--text)"
                  >
                    {laneName}
                  </text>
                </g>
              );
            })}

            {/* Spans */}
            {preset.spans.map((sp) => {
              if (step < sp.revealAtStep) return null;
              const x = timeToX(sp.start);
              const rawW = timeToX(sp.end) - x;
              const y = topPad + sp.lane * rowH + 10;
              const palette = TONE_VARS[sp.tone];
              const useLong = rawW >= sp.label.length * 6.3 + 16;
              const textToShow = useLong ? sp.label : (sp.shortLabel ?? sp.label);
              const minRequiredW = Math.ceil(textToShow.length * 5.8 + 16);
              const w = Math.max(28, rawW, minRequiredW);
              const clampedSpanX = Math.min(x, trackRight - w);
              return (
                <g key={sp.id} className="ch3-anim-target">
                  <rect
                    x={clampedSpanX}
                    y={y}
                    width={w}
                    height={28}
                    rx={5}
                    fill={palette.fill}
                    stroke={palette.stroke}
                    strokeWidth="1.6"
                  />
                  <text
                    x={clampedSpanX + w / 2}
                    y={y + 18}
                    textAnchor="middle"
                    fontSize="9.4"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="var(--text)"
                  >
                    {textToShow}
                  </text>
                </g>
              );
            })}

            {/* Top Markers (kept clear of lane boxes & borders) */}
            {preset.markers.map((m, idx) => {
              if (step < m.revealAtStep) return null;
              const x = timeToX(m.time);
              const palette = TONE_VARS[m.tone];
              const pillW = Math.max(116, Math.ceil(m.label.length * 5.8 + 22));
              const clampedX = Math.max(labelW + pillW / 2 + 4, Math.min(trackRight - pillW / 2 - 4, x));
              return (
                <g key={`mk-${idx}`} className="ch3-anim-target">
                  <line
                    x1={x}
                    y1={23}
                    x2={x}
                    y2={svgH - 22}
                    stroke={palette.stroke}
                    strokeWidth="1.6"
                    strokeDasharray="2 2"
                  />
                  <rect
                    x={clampedX - pillW / 2}
                    y={3}
                    width={pillW}
                    height={17}
                    rx={4}
                    fill={palette.fill}
                    stroke={palette.stroke}
                  />
                  <text
                    x={clampedX}
                    y={14.5}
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

        {/* Step 2 Metrics Cards */}
        {showExplain && (
          <div className="lab-grid-3 ch3-anim-target">
            {preset.metricsAtFinal.map((m) => {
              const palette = TONE_VARS[m.tone];
              return (
                <div key={m.label} className="panel-box" style={{ padding: '0.5rem 0.7rem', borderColor: palette.stroke }}>
                  <div className="panel-box-title" style={{ marginBottom: '0.2rem' }}>
                    {m.label}
                  </div>
                  <div className="mono" style={{ fontSize: '0.9rem', fontWeight: 700, color: palette.text }}>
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
              {showExplain && preset.verdictTone === 'ok' && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showExplain && preset.verdictTone !== 'ok' && (
                <AlertTriangle
                  size={17}
                  style={{
                    color: preset.verdictTone === 'warn' ? 'var(--warn)' : 'var(--danger)',
                    flexShrink: 0,
                    marginTop: 2,
                  }}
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
                <span style={{ color: 'var(--text-secondary)' }}>{preset.tracePreview}</span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched ? 'Prediction matched ✓' : 'Prediction differed — see trace'}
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
