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
  | 'import-waterfall'
  | 'speculation-prerender'
  | 'local-first-sync'
  | 'mfe-federation-drift';

interface TimelineBar {
  id: string;
  lane: number;
  start: number;
  end: number;
  label: string;
  shortLabel?: string;
  tone: 'accent' | 'ok' | 'warn' | 'danger' | 'purple' | 'teal';
  revealAtStep: number;
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  maxMs: number;
  lanes: string[];
  bars: TimelineBar[];
  questionStem: string;
  options: { id: string; label: string }[];
  truthId: string;
  metricsAtFinal: { label: string; value: string; tone: 'ok' | 'warn' | 'danger' | 'accent' }[];
  telemetryPreview: string;
  stepSummaries: [string, string, string, string];
}

const PRESETS: Record<PresetId, LabPreset> = {
  'import-waterfall': {
    id: 'import-waterfall',
    shortLabel: '1. Dynamic Import Waterfall',
    title: '4-Hop Nested Dynamic import() Cascade vs. <link rel="modulepreload">',
    maxMs: 420,
    lanes: ['HTML + Entry', 'Route Chunk', 'Chart + Data', 'Fixed Preload'],
    bars: [
      {
        id: 'wf-html',
        lane: 0,
        start: 0,
        end: 60,
        label: 'index.html (60ms)',
        shortLabel: 'HTML',
        tone: 'accent',
        revealAtStep: 0,
      },
      {
        id: 'wf-entry',
        lane: 0,
        start: 60,
        end: 135,
        label: 'entry.js (75ms)',
        shortLabel: 'entry.js',
        tone: 'purple',
        revealAtStep: 1,
      },
      {
        id: 'wf-route',
        lane: 1,
        start: 135,
        end: 225,
        label: 'import(Dashboard.js) 90ms',
        shortLabel: 'Route 90ms',
        tone: 'warn',
        revealAtStep: 1,
      },
      {
        id: 'wf-chart',
        lane: 2,
        start: 225,
        end: 325,
        label: 'import(Chart.js) 100ms',
        shortLabel: 'Chart 100ms',
        tone: 'danger',
        revealAtStep: 2,
      },
      {
        id: 'wf-api',
        lane: 2,
        start: 325,
        end: 405,
        label: 'fetch(/api) 80ms',
        shortLabel: 'API 80ms',
        tone: 'danger',
        revealAtStep: 2,
      },
      {
        id: 'fix-parallel',
        lane: 3,
        start: 60,
        end: 160,
        label: 'modulepreload: entry + Dashboard + Chart (100ms)',
        shortLabel: 'Parallel 100ms',
        tone: 'ok',
        revealAtStep: 3,
      },
      {
        id: 'fix-api',
        lane: 3,
        start: 160,
        end: 240,
        label: 'fetch(/api) 80ms',
        shortLabel: 'API 80ms',
        tone: 'teal',
        revealAtStep: 3,
      },
    ],
    questionStem:
      'In a 4-hop nested dynamic import chain (80 ms Round-Trip Time (RTT) + parse per hop), what breaks Largest Contentful Paint (LCP), and what flattens the module graph?',
    options: [
      {
        id: 'a',
        label: 'HTTP/2 multiplexing automatically fetches Chart.js at t = 60 ms without hints',
      },
      {
        id: 'b',
        label: 'Each nested import() waits for parent parse/eval (~405 ms serial chain); <link rel="modulepreload"> flattens discovery to 1 RTT',
      },
      {
        id: 'c',
        label: 'Converting ECMAScript Modules (ESM) back to CommonJS require() eliminates browser round trips',
      },
    ],
    truthId: 'b',
    metricsAtFinal: [
      { label: 'Serial Waterfall LCP', value: '405 ms (4 RTTs)', tone: 'danger' },
      { label: 'Modulepreload LCP', value: '240 ms (-41%)', tone: 'ok' },
      { label: 'Discovery Hops', value: '4 hops -> 1 hop', tone: 'accent' },
    ],
    telemetryPreview:
      'PerformanceResourceTiming: entry(135ms) -> route(225ms) -> chart(325ms) | Fix: rel="modulepreload" pre-parses module graph',
    stepSummaries: [
      'Step 0 (Predict): index.html arrives at t = 60 ms. Before stepping forward, predict why nested dynamic import() chains stall rendering even on HTTP/2.',
      'Step 1 (Observe Cascade): The browser cannot discover Dashboard.js until entry.js downloads, parses, and executes at t = 135 ms.',
      'Step 2 (Root Cause): Chart.js is discovered only after Dashboard.js executes (t = 225 ms), stretching critical path to 405 ms across 4 serial network dependencies.',
      'Step 3 (Fix & Verdict): Emitting <link rel="modulepreload"> in HTML for the route closure downloads and compiles entry, Dashboard, and Chart in parallel at t = 60 ms!',
    ],
  },
  'speculation-prerender': {
    id: 'speculation-prerender',
    shortLabel: '2. Speculation Rules Prerender',
    title: '<script type="speculationrules"> Moderate Hover Prerender vs. Un-Guarded Side Effects',
    maxMs: 360,
    lanes: ['User Action', 'Network / Cache', 'Renderer Process', 'Safe Header Guard'],
    bars: [
      {
        id: 'sp-hover',
        lane: 0,
        start: 0,
        end: 140,
        label: 'Pointer hover (140ms dwell)',
        shortLabel: 'Hover 140ms',
        tone: 'accent',
        revealAtStep: 0,
      },
      {
        id: 'sp-net',
        lane: 1,
        start: 40,
        end: 180,
        label: 'GET /checkout (Sec-Purpose: prefetch;prerender)',
        shortLabel: 'Prerender Fetch',
        tone: 'purple',
        revealAtStep: 1,
      },
      {
        id: 'sp-render',
        lane: 2,
        start: 110,
        end: 230,
        label: 'Hidden Prerendered Tree (document.prerendering)',
        shortLabel: 'Hidden Render',
        tone: 'ok',
        revealAtStep: 1,
      },
      {
        id: 'sp-click',
        lane: 0,
        start: 230,
        end: 245,
        label: 'Click -> Instant Swap (~15ms)',
        shortLabel: 'Click Swap (~15ms)',
        tone: 'ok',
        revealAtStep: 2,
      },
      {
        id: 'sp-danger',
        lane: 3,
        start: 40,
        end: 165,
        label: 'TRAP: /logout GET prerendered without guard!',
        shortLabel: 'Side-Effect Bug',
        tone: 'danger',
        revealAtStep: 2,
      },
      {
        id: 'sp-safe',
        lane: 3,
        start: 185,
        end: 345,
        label: 'Fix: where:{not:{href_matches:"/logout"}} + Clear-Site-Data',
        shortLabel: 'Safe Guard',
        tone: 'teal',
        revealAtStep: 3,
      },
    ],
    questionStem:
      'What is the user-perceived LCP when a Speculation Rules "moderate" prerender completes before click, and what server/rule trap must be prevented?',
    options: [
      {
        id: 'a',
        label: 'activationStart aligns near click (~0–15 ms LCP), provided side-effecting URLs are excluded and logout sends Clear-Site-Data: "prefetchCache"',
      },
      {
        id: 'b',
        label: 'Prerender only downloads raw HTML bytes without parsing CSS or running top-level JS',
      },
      {
        id: 'c',
        label: 'Browsers automatically rewrite GET /logout into POST so speculationrules never triggers side effects',
      },
    ],
    truthId: 'a',
    metricsAtFinal: [
      { label: 'Activated LCP', value: '~15 ms (activationStart)', tone: 'ok' },
      { label: 'Eagerness Policy', value: 'moderate (hover/200ms)', tone: 'accent' },
      { label: 'Auth Cache Hygiene', value: 'Clear-Site-Data', tone: 'warn' },
    ],
    telemetryPreview:
      'PerformanceNavigationTiming.activationStart = 228ms | Header: Sec-Purpose: prefetch;prerender | Guard: href_matches exclusion',
    stepSummaries: [
      'Step 0 (Predict): User hovers over /checkout for 140 ms. Predict how moderate prerender behaves versus prefetch—and what happens if /logout is matched.',
      'Step 1 (Observe Prerender): At hover (~40 ms), browser issues GET with Sec-Purpose: prefetch;prerender and builds the hidden Document Object Model (DOM), CSS Object Model (CSSOM), and JS tree offscreen.',
      'Step 2 (Trap Exposed): Clicking at t = 230 ms swaps the live tree in ~15 ms (near-zero LCP), BUT an unexcluded GET /logout or stale auth cache corrupts session state!',
      'Step 3 (Fix & Verdict): Exclude stateful URLs via where.not.href_matches, use POST for mutations, and emit Clear-Site-Data: "prefetchCache" on auth changes.',
    ],
  },
  'local-first-sync': {
    id: 'local-first-sync',
    shortLabel: '3. Local-First OPFS Sync',
    title: 'Local-First SQLite-WASM (OPFS) + Outbox Mutation Queue & HLC Merge',
    maxMs: 400,
    lanes: ['UI Thread', 'Worker (OPFS WAL)', 'Outbox Queue', 'Peer Sync / HLC'],
    bars: [
      {
        id: 'lf-ui',
        lane: 0,
        start: 0,
        end: 25,
        label: 'Offline Edit (0.4ms UI commit)',
        shortLabel: 'UI Commit (0.4ms)',
        tone: 'ok',
        revealAtStep: 0,
      },
      {
        id: 'lf-opfs',
        lane: 1,
        start: 15,
        end: 65,
        label: 'SyncAccessHandle WAL write (OPFS)',
        shortLabel: 'OPFS WAL',
        tone: 'teal',
        revealAtStep: 1,
      },
      {
        id: 'lf-outbox',
        lane: 2,
        start: 65,
        end: 210,
        label: 'Offline Outbox [mut_81f, mut_82a] (queued)',
        shortLabel: 'Outbox Queued',
        tone: 'warn',
        revealAtStep: 1,
      },
      {
        id: 'lf-net-err',
        lane: 3,
        start: 120,
        end: 210,
        label: 'Network Offline (navigator.onLine=false)',
        shortLabel: 'Offline Gap',
        tone: 'danger',
        revealAtStep: 2,
      },
      {
        id: 'lf-sync',
        lane: 3,
        start: 220,
        end: 385,
        label: 'Reconnect: Idempotent Push + HLC Last-Write-Wins (LWW) Merge',
        shortLabel: 'HLC Sync OK',
        tone: 'ok',
        revealAtStep: 3,
      },
    ],
    questionStem:
      'Why does Local-First SQLite-WASM (WebAssembly) inside a Dedicated Worker use Origin Private File System (OPFS) SyncAccessHandle instead of IndexedDB—and how does reconnect avoid duplicate writes?',
    options: [
      {
        id: 'a',
        label: 'OPFS runs inside the Main UI thread so React reads SQLite synchronously without Inter-Process Communication (IPC)',
      },
      {
        id: 'b',
        label: 'OPFS SyncAccessHandle gives synchronous byte-range file I/O in a Worker (fast Write-Ahead Log, WAL), while clientMutationId + Hybrid Logical Clock (HLC) ensures idempotent convergence',
      },
      {
        id: 'c',
        label: 'IndexedDB automatically resolves Conflict-free Replicated Data Type (CRDT) merge conflicts using TCP sequence numbers',
      },
    ],
    truthId: 'b',
    metricsAtFinal: [
      { label: 'Local Read/Write p99', value: '0.4 ms (zero RTT)', tone: 'ok' },
      { label: 'Storage Primitive', value: 'OPFS SyncAccessHandle', tone: 'accent' },
      { label: 'Conflict Resolution', value: 'clientMutationId + HLC', tone: 'ok' },
    ],
    telemetryPreview:
      'Worker SQLite3 Virtual File System (VFS)=opfs-sahpool | Outbox drained 2 ops (0 duplicates) | HLC(1735584000, c=1, node=A) > node=B',
    stepSummaries: [
      'Step 0 (Predict): User edits a task while offline. Predict where the write lands immediately and how conflicts resolve when two devices edit offline.',
      'Step 1 (Observe Local Commit): Worker writes synchronously to the OPFS Write-Ahead Log (WAL) via FileSystemSyncAccessHandle and appends an idempotent op to the Outbox table.',
      'Step 2 (Observe Offline Queue): Network drops do NOT block UI; local reads see the committed state immediately while outbox entries await connectivity.',
      'Step 3 (Fix & Verdict): On reconnect, the sync engine flushes clientMutationId-keyed ops idempotently and merges concurrent fields deterministically via Hybrid Logical Clocks (HLC).',
    ],
  },
  'mfe-federation-drift': {
    id: 'mfe-federation-drift',
    shortLabel: '4. Module Federation Drift',
    title: 'Micro-Frontend Singleton Drift (2 React Copies) vs. Shared Contract + CSS @layer',
    maxMs: 360,
    lanes: ['Host Shell', 'Remote Checkout', 'Shared Scope', 'CSS Cascade'],
    bars: [
      {
        id: 'mf-host',
        lane: 0,
        start: 0,
        end: 95,
        label: 'Host loads react@18.3.1',
        shortLabel: 'Host R18.3',
        tone: 'accent',
        revealAtStep: 0,
      },
      {
        id: 'mf-remote-bad',
        lane: 1,
        start: 95,
        end: 215,
        label: 'Remote loads 2nd react@19.0.0!',
        shortLabel: '2nd React!',
        tone: 'danger',
        revealAtStep: 1,
      },
      {
        id: 'mf-crash',
        lane: 2,
        start: 165,
        end: 255,
        label: 'CRASH: Invalid Hook Call (2 dispatchers)',
        shortLabel: 'Hook Crash',
        tone: 'danger',
        revealAtStep: 2,
      },
      {
        id: 'mf-css-bad',
        lane: 3,
        start: 165,
        end: 255,
        label: 'CSS collision: .btn global override!',
        shortLabel: 'CSS Clash',
        tone: 'warn',
        revealAtStep: 2,
      },
      {
        id: 'mf-fix-scope',
        lane: 2,
        start: 260,
        end: 350,
        label: 'singleton:true + requiredVersion:^18.3',
        shortLabel: '1 React OK',
        tone: 'ok',
        revealAtStep: 3,
      },
      {
        id: 'mf-fix-layer',
        lane: 3,
        start: 260,
        end: 350,
        label: '@layer ds.tokens, ds.comp, mfe.remote',
        shortLabel: '@layer Safe',
        tone: 'teal',
        revealAtStep: 3,
      },
    ],
    questionStem:
      'Why does loading a Remote Micro-Frontend (MFE) compiled with react@19.0.0 inside a Host on react@18.3.1 break Hooks unless Module Federation singleton negotiation is enforced?',
    options: [
      {
        id: 'a',
        label: 'Module Federation downloads two separate ReactCurrentDispatcher singletons so hooks read null; singleton:true + semver contract + CSS @layer prevent drift',
      },
      {
        id: 'b',
        label: 'ESM live bindings automatically transpile React 19 hooks down to React 18 at runtime',
      },
      {
        id: 'c',
        label: 'Duplicate React copies only increase bundle bytes by 5 KB and never affect Context or Hooks',
      },
    ],
    truthId: 'a',
    metricsAtFinal: [
      { label: 'React Instances', value: '2 (crash) -> 1 (singleton)', tone: 'ok' },
      { label: 'Version Contract', value: 'requiredVersion: ^18.3.0', tone: 'accent' },
      { label: 'Style Isolation', value: '@layer + DS tokens', tone: 'ok' },
    ],
    telemetryPreview:
      'MF SharedScope["react"] = { 18.3.1: loaded, singleton: true, strictVersion: true } | CSS @layer order locked',
    stepSummaries: [
      'Step 0 (Predict): Host initializes react@18.3.1 and mounts Remote Checkout. Predict what fails if Remote ships react@19.0.0 with mismatched shared scope.',
      'Step 1 (Observe Drift): Without singleton: true + compatible semver, the runtime loads a second React module instance from the remote chunk.',
      'Step 2 (Failure Mode): Remote components call hooks against React #2 dispatcher while Host Context lives in React #1—throwing Invalid Hook Call + colliding .btn CSS.',
      'Step 3 (Fix & Verdict): Enforce singleton: true + strict semver contract in Module Federation, wrap remotes in ErrorBoundary fallbacks, and isolate CSS via @layer.',
    ],
  },
};

const TONE_HEX: Record<TimelineBar['tone'], string> = {
  accent: 'var(--accent)',
  ok: 'var(--ok)',
  warn: 'var(--warn)',
  danger: 'var(--danger)',
  purple: 'var(--purple)',
  teal: 'var(--teal)',
};

const TONE_SOFT: Record<TimelineBar['tone'], string> = {
  accent: 'var(--accent-soft)',
  ok: 'var(--ok-soft)',
  warn: 'var(--warn-soft)',
  danger: 'var(--danger-soft)',
  purple: 'var(--purple-soft)',
  teal: 'var(--teal-soft)',
};

export function BundlerSpeculationLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('import-waterfall');
  const [step, setStep] = useState<0 | 1 | 2 | 3>(0);
  const [prediction, setPrediction] = useState<string | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  const preset = PRESETS[presetId];

  const handleSelectPreset = (id: PresetId) => {
    setPresetId(id);
    setStep(0);
    setPrediction(null);
  };

  useGSAP(
    () => {
      if (reducedMotion || !svgRef.current) return;
      const items = svgRef.current.querySelectorAll('.bsl-bar-anim');
      if (!items.length) return;
      gsap.fromTo(
        items,
        { opacity: 0.45, scaleX: 0.94, transformOrigin: 'left center' },
        { opacity: 1, scaleX: 1, duration: 0.28, stagger: 0.04, ease: 'power2.out' }
      );
    },
    { dependencies: [presetId, step, reducedMotion] }
  );

  const laneStartX = 136;
  const laneWidth = 656;
  const toX = (ms: number) => laneStartX + (ms / preset.maxMs) * laneWidth;
  const toW = (start: number, end: number) =>
    Math.max(18, ((end - start) / preset.maxMs) * laneWidth);

  const showVerdict = step >= 3;
  const isPredictionCorrect = prediction === preset.truthId;

  return (
    <CustomLab
      title="Bundler Waterfalls, Speculation Rules, Local-First OPFS & MFE Simulator"
      badge="Predict → Observe → Explain (POE) · Ch 5"
      actions={
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="step-btn"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1) as 0 | 1 | 2 | 3)}
          >
            <ChevronLeft size={14} /> Prev
          </button>
          <span className="slide-counter">Step {step} / 3</span>
          <button
            type="button"
            className="step-btn primary"
            disabled={step === 3}
            onClick={() => setStep((s) => Math.min(3, s + 1) as 0 | 1 | 2 | 3)}
          >
            {step === 0 ? 'Run Trace' : 'Next'} <ChevronRight size={14} />
          </button>
          <button
            type="button"
            className="step-btn"
            onClick={() => {
              setStep(0);
              setPrediction(null);
            }}
            title="Reset simulator"
          >
            <RotateCcw size={13} />
          </button>
        </div>
      }
    >
      {/* Preset Selector */}
      <div className="step-pills" style={{ marginBottom: '0.2rem' }}>
        {(Object.keys(PRESETS) as PresetId[]).map((id) => (
          <button
            key={id}
            type="button"
            className={`step-pill ${presetId === id ? 'active' : ''}`}
            onClick={() => handleSelectPreset(id)}
          >
            {PRESETS[id].shortLabel}
          </button>
        ))}
      </div>

      {/* Step 0 Prediction Gate */}
      <div className="panel-box" style={{ borderColor: 'var(--accent-border)' }}>
        <div
          className="panel-box-title"
          style={{ color: 'var(--accent)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
        >
          <HelpCircle size={13} />
          <span>Step 0 Prediction Lock — {preset.title}</span>
        </div>
        <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '0.45rem' }}>
          {preset.questionStem}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
          {preset.options.map((opt) => {
            const chosen = prediction === opt.id;
            const right = opt.id === preset.truthId;
            let cls = 'step-btn';
            if (showVerdict) {
              if (right) cls += ' active';
            } else if (chosen) {
              cls += ' primary';
            }
            return (
              <button
                key={opt.id}
                type="button"
                className={cls}
                style={{
                  textAlign: 'left',
                  whiteSpace: 'normal',
                  borderColor: showVerdict && right ? 'var(--ok)' : undefined,
                }}
                onClick={() => setPrediction(opt.id)}
              >
                <strong className="mono" style={{ marginRight: '0.35rem' }}>
                  {opt.id.toUpperCase()}.
                </strong>
                {opt.label}
              </button>
            );
          })}
        </div>
        {showVerdict && prediction && (
          <div
            className={`lab-banner ${isPredictionCorrect ? 'lab-banner--ok' : 'lab-banner--danger'}`}
            style={{ marginTop: '0.5rem' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.8rem' }}>
              {isPredictionCorrect ? (
                <CheckCircle2 size={15} style={{ color: 'var(--ok)', flexShrink: 0 }} />
              ) : (
                <AlertTriangle size={15} style={{ color: 'var(--danger)', flexShrink: 0 }} />
              )}
              <span>
                {isPredictionCorrect
                  ? 'Prediction verified against the trace!'
                  : `Trace showed Option ${preset.truthId.toUpperCase()} — compare your initial intuition with the timeline below.`}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* SVG Timeline */}
      <svg
        ref={svgRef}
        viewBox="0 0 812 198"
        style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 812, margin: '0 auto' }}
        role="img"
        aria-label={`Interactive trace diagram for ${preset.title}`}
      >
        <rect
          x="6"
          y="6"
          width="800"
          height="186"
          rx="9"
          fill="var(--bg-elevated)"
          stroke="var(--border-strong)"
          strokeWidth="1.4"
        />

        {/* Time axis ticks */}
        {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
          const ms = Math.round(preset.maxMs * frac);
          const tx = laneStartX + frac * laneWidth;
          return (
            <g key={frac}>
              <line
                x1={tx}
                y1="22"
                x2={tx}
                y2="178"
                stroke="var(--border)"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
              <text
                x={tx}
                y="18"
                textAnchor="middle"
                fontSize="8"
                fontFamily="var(--font-mono)"
                fill="var(--text-muted)"
              >
                {ms}ms
              </text>
            </g>
          );
        })}

        {/* Lanes */}
        {preset.lanes.map((laneName, idx) => {
          const ly = 28 + idx * 38;
          return (
            <g key={laneName}>
              <rect
                x="14"
                y={ly}
                width="114"
                height="30"
                rx="5"
                fill="var(--bg-subtle)"
                stroke="var(--border)"
              />
              <text
                x="71"
                y={ly + 18}
                textAnchor="middle"
                fontSize="8"
                fontWeight="700"
                fill="var(--text-secondary)"
              >
                {laneName}
              </text>
              <rect
                x={laneStartX}
                y={ly}
                width={laneWidth}
                height="30"
                rx="5"
                fill="var(--bg)"
                stroke="var(--border)"
                strokeWidth="0.9"
              />
            </g>
          );
        })}

        {/* Visible Bars */}
        {preset.bars
          .filter((b) => step >= b.revealAtStep)
          .map((b) => {
            const x = toX(b.start);
            const w = toW(b.start, b.end);
            const y = 32 + b.lane * 38;
            const useLong = w >= b.label.length * 5.2 + 16;
            const shortText = b.shortLabel ?? b.label;
            const fitsInside = useLong || w >= shortText.length * 5.2 + 14;
            const displayLabel = useLong ? b.label : shortText;
            return (
              <g key={b.id} className="bsl-bar-anim">
                <rect
                  x={x}
                  y={y}
                  width={w}
                  height="22"
                  rx="4"
                  fill={TONE_SOFT[b.tone]}
                  stroke={TONE_HEX[b.tone]}
                  strokeWidth="1.4"
                />
                <text
                  x={fitsInside ? x + w / 2 : x + w + 6}
                  y={y + 14}
                  textAnchor={fitsInside ? 'middle' : 'start'}
                  fontSize="7.8"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill={fitsInside ? 'var(--text)' : TONE_HEX[b.tone]}
                >
                  {displayLabel}
                </text>
              </g>
            );
          })}
      </svg>

      {/* Step Explanation + Telemetry Footer */}
      <div className="state-step-summary" style={{ fontSize: '0.82rem' }}>
        {preset.stepSummaries[step]}
      </div>

      <div className="lab-grid-3">
        {preset.metricsAtFinal.map((m) => (
          <div key={m.label} className="panel-box" style={{ padding: '0.45rem 0.65rem' }}>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{m.label}</div>
            <div
              className="mono"
              style={{
                fontSize: '0.84rem',
                fontWeight: 700,
                color: `var(--${m.tone})`,
                marginTop: '0.15rem',
              }}
            >
              {showVerdict ? m.value : 'Run to Step 3 to reveal'}
            </div>
          </div>
        ))}
      </div>

      <div
        className="mono"
        style={{
          fontSize: '0.74rem',
          color: 'var(--text-muted)',
          background: 'var(--bg-subtle)',
          padding: '0.4rem 0.65rem',
          borderRadius: 'var(--radius-xs)',
          border: '1px solid var(--border)',
        }}
      >
        Telemetry: {preset.telemetryPreview}
      </div>
    </CustomLab>
  );
}
