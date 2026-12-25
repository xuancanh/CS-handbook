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
  | 'transferable-vs-clone'
  | 'sw-network-vs-swr'
  | 'coop-coep-sab'
  | 'csp-strict-dynamic-tt';

type Tone = 'accent' | 'ok' | 'warn' | 'danger' | 'purple' | 'teal';

interface ActorNode {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  subtitle: string;
  stateAtStep: [string, string, string];
  toneAtStep: [Tone, Tone, Tone];
}

interface FlowArrow {
  id: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  label: string;
  sublabel?: string;
  tone: Tone;
  revealAtStep: number;
  dashed?: boolean;
  labelYOffset?: number;
}

interface StatusPill {
  id: string;
  x: number;
  y: number;
  w: number;
  text: string;
  tone: Tone;
  revealAtStep: number;
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  badgeText: string;
  questionStem: string;
  options: { id: string; label: string }[];
  truthId: string;
  actors: ActorNode[];
  arrows: FlowArrow[];
  pills: StatusPill[];
  metricsAtFinal: { label: string; value: string; tone: Tone }[];
  inspectorLine: string;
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
  'transferable-vs-clone': {
    id: 'transferable-vs-clone',
    shortLabel: '1. Transferable Zero-Copy',
    title: 'Main UI Thread Transfers a 64 MiB ArrayBuffer to a Dedicated Web Worker',
    badgeText: 'postMessage(buf, [buf])',
    questionStem:
      'Predict: Main thread calls worker.postMessage(buf, [buf]) on a 64 MiB ArrayBuffer. What happens to copy latency and main thread buf.byteLength?',
    options: [
      { id: 'copy-both', label: 'Copies 64 MiB (~45 ms); main keeps byteLength = 67,108,864' },
      { id: 'zero-copy-neuter', label: 'O(1) ownership handoff (< 0.1 ms); main buf is neutered (byteLength = 0)' },
      { id: 'shared-rw', label: 'Both threads read & write the same 64 MiB concurrently' },
    ],
    truthId: 'zero-copy-neuter',
    actors: [
      {
        id: 'main',
        x: 34,
        y: 54,
        w: 220,
        h: 102,
        title: 'Main UI Thread (Window)',
        subtitle: 'V8 Isolate #1 · Owns DOM',
        stateAtStep: ['buf.byteLength = 64 MiB', 'Neutered: byteLength = 0', 'RAM held: 0 MiB (Detached)'],
        toneAtStep: ['accent', 'warn', 'ok'],
      },
      {
        id: 'ipc',
        x: 306,
        y: 54,
        w: 208,
        h: 102,
        title: 'IPC Descriptor Channel',
        subtitle: 'StructuredSerializeWithTransfer',
        stateAtStep: ['Pending [buf] transfer list', 'Pointer moved (0 B copied)', 'Time: ~0.04 ms (vs 45 ms clone)'],
        toneAtStep: ['purple', 'ok', 'ok'],
      },
      {
        id: 'worker',
        x: 566,
        y: 54,
        w: 220,
        h: 102,
        title: 'Dedicated Web Worker',
        subtitle: 'V8 Isolate #2 · Off-Main-Thread',
        stateAtStep: ['Idle (awaiting message)', 'Owns buf.byteLength = 64 MiB', 'Peak Total RAM: 64 MiB (1x)'],
        toneAtStep: ['teal', 'ok', 'ok'],
      },
    ],
    arrows: [
      {
        id: 'arr-send',
        x1: 254,
        y1: 92,
        x2: 306,
        y2: 92,
        label: 'postMessage',
        tone: 'purple',
        revealAtStep: 1,
        labelYOffset: -10,
      },
      {
        id: 'arr-recv',
        x1: 514,
        y1: 92,
        x2: 566,
        y2: 92,
        label: 'O(1) handoff',
        tone: 'ok',
        revealAtStep: 1,
        labelYOffset: -10,
      },
    ],
    pills: [
      {
        id: 'pill-clone',
        x: 34,
        y: 174,
        w: 360,
        text: 'Contrast: Structured Clone (no [buf]) copies 64 MiB -> ~45 ms & 128 MiB peak',
        tone: 'warn',
        revealAtStep: 2,
      },
      {
        id: 'pill-race',
        x: 416,
        y: 174,
        w: 370,
        text: 'Detaching sender guarantees single-owner invariant (zero data races)',
        tone: 'ok',
        revealAtStep: 2,
      },
    ],
    metricsAtFinal: [
      { label: 'Main-Thread Serialization', value: '< 0.1 ms (O(1))', tone: 'ok' },
      { label: 'Sender buf.byteLength', value: '0 (Neutered)', tone: 'warn' },
      { label: 'Peak Memory Footprint', value: '64 MiB (1x Buffer)', tone: 'accent' },
    ],
    inspectorLine:
      'worker.postMessage(buf, [buf]); // main buf.byteLength === 0; worker onmessage: e.data.byteLength === 67108864',
    stepSummaries: [
      'Inspect the initial state: Main UI Thread holds a 64 MiB ArrayBuffer in V8 Isolate #1. Predict what postMessage(buf, [buf]) does to serialization cost and sender ownership.',
      'Observe the Transferable handoff: The browser detaches the backing store descriptor from Main (setting buf.byteLength = 0) and moves sole ownership to the Dedicated Web Worker without copying bytes.',
      'Explain: Transferable preserves single-writer memory safety (unlike SharedArrayBuffer) while avoiding the ~45 ms Structured Clone pause and doubled 128 MiB Random Access Memory (RAM) spike.',
    ],
  },

  'sw-network-vs-swr': {
    id: 'sw-network-vs-swr',
    shortLabel: '2. Service Worker SWR',
    title: 'Service Worker Intercepts GET /api/feed.json Under Stale-While-Revalidate (SWR)',
    badgeText: 'FetchEvent · SWR',
    questionStem:
      'Predict: Cache holds v1 (5 ms read) and Origin holds v2 (180 ms RTT). Under Stale-While-Revalidate (SWR), what does this navigation get immediately and when is v2 cached?',
    options: [
      { id: 'wait-v2', label: 'Waits 180 ms for Origin and returns v2 immediately' },
      { id: 'serve-v1-bg-v2', label: 'Returns cached v1 in ~5 ms; background waitUntil() writes v2 for next load' },
      { id: 'serve-v1-never', label: 'Returns v1 and skips the network fetch completely' },
    ],
    truthId: 'serve-v1-bg-v2',
    actors: [
      {
        id: 'tab',
        x: 34,
        y: 54,
        w: 205,
        h: 102,
        title: 'Controlled Page Tab',
        subtitle: 'fetch("/api/feed.json")',
        stateAtStep: ['Awaiting /api/feed.json', 'Receives v1 at t = 5 ms!', 'TTFB ~5 ms (Next load = v2)'],
        toneAtStep: ['accent', 'ok', 'ok'],
      },
      {
        id: 'sw',
        x: 292,
        y: 54,
        w: 236,
        h: 102,
        title: 'Service Worker + Cache API',
        subtitle: 'Cache Storage: ETag "v1"',
        stateAtStep: ['Cache hit: v1 ready (~5 ms)', 'respondWith(v1) + fetch(req)', 'waitUntil(): cache.put(v2)'],
        toneAtStep: ['teal', 'purple', 'ok'],
      },
      {
        id: 'origin',
        x: 580,
        y: 54,
        w: 206,
        h: 102,
        title: 'Origin Server (HTTPS)',
        subtitle: 'Latest payload: ETag "v2"',
        stateAtStep: ['Network RTT: 180 ms', 'Revalidation in flight...', '200 OK (v2) at t = 185 ms'],
        toneAtStep: ['warn', 'warn', 'accent'],
      },
    ],
    arrows: [
      {
        id: 'sw-hit',
        x1: 292,
        y1: 88,
        x2: 239,
        y2: 88,
        label: 'v1 (5 ms)',
        tone: 'ok',
        revealAtStep: 1,
        labelYOffset: -10,
      },
      {
        id: 'sw-reval',
        x1: 528,
        y1: 88,
        x2: 580,
        y2: 88,
        label: 'bg fetch',
        tone: 'purple',
        revealAtStep: 1,
        dashed: true,
        labelYOffset: -10,
      },
      {
        id: 'sw-put',
        x1: 580,
        y1: 126,
        x2: 528,
        y2: 126,
        label: 'v2 (185 ms)',
        tone: 'accent',
        revealAtStep: 2,
        labelYOffset: 16,
      },
    ],
    pills: [
      {
        id: 'pill-waituntil',
        x: 34,
        y: 174,
        w: 390,
        text: 'event.waitUntil() keeps Service Worker alive until cache.put(v2) resolves',
        tone: 'purple',
        revealAtStep: 2,
      },
      {
        id: 'pill-nf',
        x: 444,
        y: 174,
        w: 342,
        text: 'Compare: Network-First waits 180 ms (uses v1 only if offline)',
        tone: 'warn',
        revealAtStep: 2,
      },
    ],
    metricsAtFinal: [
      { label: 'Observed Page TTFB', value: '~5 ms (Stale v1)', tone: 'ok' },
      { label: 'Background Revalidation', value: '185 ms (v2 Cached)', tone: 'purple' },
      { label: 'Next Navigation Payload', value: 'v2 (Instant Hit)', tone: 'accent' },
    ],
    inspectorLine:
      'event.respondWith(cached || networkFetch); event.waitUntil(networkFetch.then(r => cache.put(req, r.clone())));',
    stepSummaries: [
      'Inspect the Service Worker (SW) cache: /api/feed.json has stale ETag "v1" locally while Origin holds "v2" across a 180 ms round-trip. Predict what SWR returns now.',
      'Observe SWR execution: respondWith() immediately resolves from Cache Storage with v1 (~5 ms) while kicking off a concurrent background fetch() to Origin.',
      'Explain: event.waitUntil() prevents the browser from terminating the idle Service Worker before the 185 ms network response arrives and updates Cache Storage to v2 for future loads.',
    ],
  },

  'coop-coep-sab': {
    id: 'coop-coep-sab',
    shortLabel: '3. COOP / COEP Isolation',
    title: 'Cross-Origin Isolation Gate for SharedArrayBuffer & High-Resolution Timers',
    badgeText: 'COOP + COEP + CORP',
    questionStem:
      'Predict: Top document sends COOP: same-origin + COEP: require-corp, while a 3rd-party CDN image omits CORP & CORS headers. What happens to the image and SharedArrayBuffer?',
    options: [
      { id: 'img-loads-sab-throws', label: 'CDN image renders normally; new SharedArrayBuffer() throws' },
      {
        id: 'img-blocked-sab-unlocked',
        label: 'Browser blocks CDN image (missing CORP/CORS); document gets crossOriginIsolated=true & SharedArrayBuffer',
      },
      { id: 'both-allowed', label: 'Both CDN image and SharedArrayBuffer succeed with no extra headers' },
    ],
    truthId: 'img-blocked-sab-unlocked',
    actors: [
      {
        id: 'doc',
        x: 34,
        y: 54,
        w: 220,
        h: 102,
        title: 'Top Document (app.example)',
        subtitle: 'COOP: same-origin | COEP: require-corp',
        stateAtStep: ['crossOriginIsolated: ?', 'crossOriginIsolated = true', 'SAB + 5 µs timers UNLOCKED'],
        toneAtStep: ['accent', 'ok', 'ok'],
      },
      {
        id: 'gate',
        x: 300,
        y: 54,
        w: 220,
        h: 102,
        title: 'Browser Process Boundary',
        subtitle: 'Spectre Process Isolation Gate',
        stateAtStep: ['Checks opener & subresources', 'Severed popups; enforces CORP', 'Zero un-opted-in cross bytes'],
        toneAtStep: ['purple', 'warn', 'ok'],
      },
      {
        id: 'cdn',
        x: 566,
        y: 54,
        w: 220,
        h: 102,
        title: '3rd-Party CDN (cdn.other)',
        subtitle: 'avatar.png (no CORP / no CORS)',
        stateAtStep: ['Subresource request pending', 'BLOCKED by COEP policy!', 'Fix: CORP: cross-origin / CORS'],
        toneAtStep: ['teal', 'danger', 'warn'],
      },
    ],
    arrows: [
      {
        id: 'coep-check',
        x1: 254,
        y1: 94,
        x2: 300,
        y2: 94,
        label: 'COI ok',
        tone: 'ok',
        revealAtStep: 1,
        labelYOffset: -10,
      },
      {
        id: 'corp-block',
        x1: 566,
        y1: 94,
        x2: 520,
        y2: 94,
        label: 'BLOCKED',
        tone: 'danger',
        revealAtStep: 1,
        labelYOffset: -10,
      },
    ],
    pills: [
      {
        id: 'pill-spectre',
        x: 34,
        y: 174,
        w: 368,
        text: 'Why: Blocks un-opted-in pixels from entering process before granting SAB',
        tone: 'danger',
        revealAtStep: 2,
      },
      {
        id: 'pill-fix',
        x: 420,
        y: 174,
        w: 366,
        text: 'Fix: Add Cross-Origin-Resource-Policy: cross-origin or COEP: credentialless',
        tone: 'ok',
        revealAtStep: 2,
      },
    ],
    metricsAtFinal: [
      { label: 'window.crossOriginIsolated', value: 'true (Process Isolated)', tone: 'ok' },
      { label: '3rd-Party Image (No CORP)', value: 'Blocked (ERR_BLOCKED)', tone: 'danger' },
      { label: 'SharedArrayBuffer & Timer', value: 'Unlocked (~5 µs)', tone: 'accent' },
    ],
    inspectorLine:
      'Cross-Origin-Opener-Policy: same-origin; Cross-Origin-Embedder-Policy: require-corp -> self.crossOriginIsolated === true',
    stepSummaries: [
      'Inspect the response headers: Top document sets COOP (Cross-Origin-Opener-Policy: same-origin) and COEP (Cross-Origin-Embedder-Policy: require-corp). Third-party CDN image lacks CORP/CORS.',
      'Observe enforcement: The browser grants crossOriginIsolated = true on the isolated renderer process, but COEP blocks the CDN image because it lacks Cross-Origin-Resource-Policy: cross-origin.',
      'Explain: Blocking un-opted-in cross-origin subresources prevents Spectre memory-disclosure leaks, making it safe to unlock SharedArrayBuffer (SAB) and microsecond performance.now() timers.',
    ],
  },

  'csp-strict-dynamic-tt': {
    id: 'csp-strict-dynamic-tt',
    shortLabel: '4. CSP strict-dynamic + TT',
    title: "CSP Nonce + 'strict-dynamic' With Trusted Types DOM XSS Sink Enforcement",
    badgeText: 'CSP Level 3 + Trusted Types',
    questionStem:
      "Predict: Policy is script-src 'nonce-k9x' 'strict-dynamic'; require-trusted-types-for 'script'. Nonced app.js appends <script src='plugin.js'> (no nonce), and XSS sets el.innerHTML = str.",
    options: [
      { id: 'both-blocked', label: 'Both plugin.js (no nonce) and el.innerHTML string are blocked' },
      {
        id: 'plugin-allowed-xss-blocked',
        label: "plugin.js is allowed via 'strict-dynamic'; raw el.innerHTML throws TypeError via Trusted Types",
      },
      { id: 'plugin-blocked-xss-allowed', label: 'plugin.js is blocked; el.innerHTML executes unless regex-filtered' },
    ],
    truthId: 'plugin-allowed-xss-blocked',
    actors: [
      {
        id: 'nonced',
        x: 34,
        y: 54,
        w: 220,
        h: 102,
        title: '<script nonce="k9x">',
        subtitle: 'Cryptographic Per-Response Root',
        stateAtStep: ['Trusted root (nonce matches)', 'Creates child <script src=...>', 'Transitively trusts plugin.js'],
        toneAtStep: ['ok', 'ok', 'ok'],
      },
      {
        id: 'csp',
        x: 298,
        y: 54,
        w: 224,
        h: 102,
        title: 'CSP + Trusted Types Gate',
        subtitle: "'strict-dynamic' & sink check",
        stateAtStep: ['Enforcing script & DOM sinks', 'Propagates trust to child script', 'Rejects raw string at innerHTML!'],
        toneAtStep: ['purple', 'accent', 'danger'],
      },
      {
        id: 'sink',
        x: 566,
        y: 54,
        w: 220,
        h: 102,
        title: 'DOM Sink (el.innerHTML)',
        subtitle: 'Input: "<img src=x onerror=...>"',
        stateAtStep: ['Raw string assignment pending', 'TypeError BEFORE HTML parse!', 'Requires TrustedHTML policy'],
        toneAtStep: ['warn', 'danger', 'ok'],
      },
    ],
    arrows: [
      {
        id: 'csp-prop',
        x1: 254,
        y1: 94,
        x2: 298,
        y2: 94,
        label: 'Allow child',
        tone: 'ok',
        revealAtStep: 1,
        labelYOffset: -10,
      },
      {
        id: 'tt-block',
        x1: 566,
        y1: 94,
        x2: 522,
        y2: 94,
        label: 'TypeError',
        tone: 'danger',
        revealAtStep: 1,
        labelYOffset: -10,
      },
    ],
    pills: [
      {
        id: 'pill-sd',
        x: 34,
        y: 174,
        w: 368,
        text: "'strict-dynamic' trusts scripts loaded by nonced roots without host allowlists",
        tone: 'ok',
        revealAtStep: 2,
      },
      {
        id: 'pill-tt',
        x: 420,
        y: 174,
        w: 366,
        text: 'Trusted Types stops DOM XSS sinks unless minted by createPolicy()',
        tone: 'purple',
        revealAtStep: 2,
      },
    ],
    metricsAtFinal: [
      { label: 'Dynamic plugin.js (No Nonce)', value: 'Allowed (Transitive)', tone: 'ok' },
      { label: 'Raw el.innerHTML = str', value: 'Blocked (TypeError)', tone: 'danger' },
      { label: 'Safe Sink Requirement', value: 'TrustedHTML Object', tone: 'purple' },
    ],
    inspectorLine:
      "Content-Security-Policy: script-src 'nonce-k9x' 'strict-dynamic'; object-src 'none'; base-uri 'none'; require-trusted-types-for 'script'",
    stepSummaries: [
      "Inspect the dual policy: Content Security Policy (CSP) uses 'nonce-k9x' + 'strict-dynamic', while Trusted Types enforces require-trusted-types-for 'script' on Document Object Model (DOM) sinks.",
      "Observe both checks: The nonced script dynamically appends plugin.js (trusted via 'strict-dynamic' propagation), whereas raw string assignment to el.innerHTML throws a TypeError immediately.",
      "Explain: 'strict-dynamic' solves third-party loader ergonomics without brittle CDN allowlists, while Trusted Types closes DOM Cross-Site Scripting (XSS) sinks that script-src alone cannot intercept.",
    ],
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Observe Execution',
  '3. Explain & Metrics',
] as const;

export function WebWorkerIsolationLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('transferable-vs-clone');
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
        '.wwi-anim-target',
        { opacity: 0.55, y: 4 },
        { opacity: 1, y: 0, duration: 0.25, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const showExplain = step >= 2;
  const predictionMatched = prediction !== null && prediction === preset.truthId;
  const bannerClass = !showExplain
    ? ''
    : preset.id === 'coop-coep-sab' || preset.id === 'csp-strict-dynamic-tt'
    ? 'lab-banner--warn'
    : 'lab-banner--ok';

  return (
    <CustomLab
      title="Interactive Lab: Workers, Service Worker Caching, COOP/COEP & CSP"
      badge="POE Simulator · 4 Scenarios"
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
        {/* Presets & Step Pills */}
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

        {/* SVG Architecture & Flow Canvas */}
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
              {preset.badgeText}
            </span>
          </div>

          <svg
            viewBox="0 0 820 222"
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
            role="img"
            aria-label={preset.title}
          >
            <defs>
              {(['accent', 'ok', 'warn', 'danger', 'purple', 'teal'] as Tone[]).map((t) => (
                <marker
                  key={t}
                  id={`wwi-arr-${t}`}
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill={TONE_VARS[t].stroke} />
                </marker>
              ))}
            </defs>

            <rect
              x="12"
              y="10"
              width="796"
              height="202"
              rx="10"
              fill="var(--bg-elevated)"
              stroke="var(--border-strong)"
              strokeWidth="1.5"
            />

            <text x="34" y="34" fontSize="10.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              Step {step + 1} State Trace · {preset.badgeText}
            </text>

            {/* Actor Boxes */}
            {preset.actors.map((act) => {
              const tone = act.toneAtStep[step];
              const pal = TONE_VARS[tone];
              return (
                <g key={act.id} className="wwi-anim-target">
                  <rect
                    x={act.x}
                    y={act.y}
                    width={act.w}
                    height={act.h}
                    rx="8"
                    fill={pal.fill}
                    stroke={pal.stroke}
                    strokeWidth="1.7"
                  />
                  <text
                    x={act.x + act.w / 2}
                    y={act.y + 21}
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="700"
                    fill={pal.text}
                  >
                    {act.title}
                  </text>
                  <text
                    x={act.x + act.w / 2}
                    y={act.y + 38}
                    textAnchor="middle"
                    fontSize="9.2"
                    fontFamily="var(--font-mono)"
                    fill="var(--text-secondary)"
                  >
                    {act.subtitle}
                  </text>
                  <rect
                    x={act.x + 10}
                    y={act.y + 50}
                    width={act.w - 20}
                    height={38}
                    rx="5"
                    fill="var(--bg-elevated)"
                    stroke={pal.stroke}
                    strokeWidth="1"
                  />
                  <text
                    x={act.x + act.w / 2}
                    y={act.y + 73}
                    textAnchor="middle"
                    fontSize="9.6"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill="var(--text)"
                  >
                    {act.stateAtStep[step]}
                  </text>
                </g>
              );
            })}

            {/* Flow Arrows */}
            {preset.arrows.map((arr) => {
              if (step < arr.revealAtStep) return null;
              const pal = TONE_VARS[arr.tone];
              const midX = (arr.x1 + arr.x2) / 2;
              const labelY = arr.y1 + (arr.labelYOffset ?? -10);
              return (
                <g key={arr.id} className="wwi-anim-target">
                  <line
                    x1={arr.x1}
                    y1={arr.y1}
                    x2={arr.x2}
                    y2={arr.y2}
                    stroke={pal.stroke}
                    strokeWidth="2.2"
                    strokeDasharray={arr.dashed ? '4 3' : undefined}
                    markerEnd={`url(#wwi-arr-${arr.tone})`}
                  />
                  <text
                    x={midX}
                    y={labelY}
                    textAnchor="middle"
                    fontSize="9.2"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={pal.text}
                  >
                    {arr.label}
                  </text>
                </g>
              );
            })}

            {/* Bottom Annotation Pills (placed cleanly in y=174..198 clear of boxes and outer border) */}
            {preset.pills.map((pill) => {
              if (step < pill.revealAtStep) return null;
              const pal = TONE_VARS[pill.tone];
              return (
                <g key={pill.id} className="wwi-anim-target">
                  <rect
                    x={pill.x}
                    y={pill.y}
                    width={pill.w}
                    height={24}
                    rx="5"
                    fill={pal.fill}
                    stroke={pal.stroke}
                    strokeWidth="1.2"
                  />
                  <text
                    x={pill.x + pill.w / 2}
                    y={pill.y + 15.5}
                    textAnchor="middle"
                    fontSize="9.2"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={pal.text}
                  >
                    {pill.text}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Step 2 Metrics */}
        {showExplain && (
          <div className="lab-grid-3 wwi-anim-target">
            {preset.metricsAtFinal.map((m) => {
              const pal = TONE_VARS[m.tone];
              return (
                <div
                  key={m.label}
                  className="panel-box"
                  style={{ padding: '0.5rem 0.7rem', borderColor: pal.stroke }}
                >
                  <div className="panel-box-title" style={{ marginBottom: '0.2rem' }}>
                    {m.label}
                  </div>
                  <div className="mono" style={{ fontSize: '0.9rem', fontWeight: 700, color: pal.text }}>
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
              {showExplain && (preset.id === 'transferable-vs-clone' || preset.id === 'sw-network-vs-swr') && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showExplain && (preset.id === 'coop-coep-sab' || preset.id === 'csp-strict-dynamic-tt') && (
                <AlertTriangle size={17} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} />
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
                <span style={{ color: 'var(--text-secondary)' }}>{preset.inspectorLine}</span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched ? 'Prediction matched ✓' : 'Prediction differed — review trace'}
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
