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

type PresetId = 'a11y-focus-live' | 'tus-chunk-retry' | 'sse-resume-tokens' | 'ws-backpressure';

interface PredictionOption {
  id: string;
  label: string;
}

interface LabPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  snippet: string;
  questionStem: string;
  options: PredictionOption[];
  correctId: string;
  stepSummaries: [string, string, string, string];
  verdictText: string;
}

const PRESETS: Record<PresetId, LabPreset> = {
  'a11y-focus-live': {
    id: 'a11y-focus-live',
    shortLabel: '1. Focus Trap & aria-live',
    title: 'Modal Focus Trapping (inert) vs. Streaming aria-live Politeness',
    snippet: '<dialog aria-modal="true"> + background[inert] | #ai-stream[aria-live="assertive"]',
    questionStem:
      'A modal dialog traps Tab/Shift+Tab between its Close and Save buttons while the background Document Object Model (DOM) is marked inert. Meanwhile, an Artificial Intelligence (AI) token stream appends words into an aria-live="assertive" div. What happens when the user presses Tab on Save, then Escape?',
    options: [
      {
        id: 'trap-ok-politeness-bug',
        label: 'Tab wraps to Close & Escape restores opener focus, but aria-live="assertive" cuts off speech on every token',
      },
      {
        id: 'focus-escapes',
        label: 'Tab leaks into background links because aria-modal="true" disables native focus trapping',
      },
      {
        id: 'live-silent',
        label: 'aria-live="assertive" buffers all tokens silently until the modal closes',
      },
    ],
    correctId: 'trap-ok-politeness-bug',
    stepSummaries: [
      'Inspect the Accessibility Tree (AOM) at Step 0: #open-btn launched <dialog>, background <main> has inert, focus currently sits on [Save], and #ai-stream is receiving live tokens with aria-live="assertive".',
      'Step 1 — Keyboard Tab Wrap & inert: Because <main inert> removes background controls from the AOM and Tab order, pressing Tab on [Save] wraps cleanly back to [Close] inside the modal.',
      'Step 2 — aria-live Interruption Bug: Every incoming AI token mutating aria-live="assertive" flushes the Screen Reader speech queue immediately—canceling the announcement of [Close] mid-word!',
      'Step 3 — Escape Restore & Fix: Pressing Escape closes <dialog> and restores focus to #open-btn. Fix the speech collision by switching #ai-stream to aria-live="polite" and committing sentence/turn chunks (with aria-busy="true" while streaming).',
    ],
    verdictText:
      'Focus trap + Escape restoration work via inert & openerRef, while aria-live="assertive" interrupts speech per token—switch to aria-live="polite" + buffered chunks.',
  },
  'tus-chunk-retry': {
    id: 'tus-chunk-retry',
    shortLabel: '2. tus Chunk Retry',
    title: 'Resumable Chunked Upload (tus Protocol) + SHA-256 Verification',
    snippet: 'File: 25 MiB | Chunk size: 5 MiB | Chunk 3 drops at 12 MiB (HTTP 503)',
    questionStem:
      'A 25 MiB video uploads via tus in 5 MiB PATCH chunks. Chunks 1–2 succeed (Upload-Offset: 10 MiB), then Chunk 3 fails at 12 MiB with HTTP 503. When HEAD /files/u-91 returns Upload-Offset: 10485760, what does the client do next?',
    options: [
      {
        id: 'restart-zero',
        label: 'Re-POSTs a new upload from offset 0 because partial chunks invalidate SHA-256',
      },
      {
        id: 'resume-10mib',
        label: 'Waits jittered backoff and sends PATCH at Upload-Offset: 10485760 (10 MiB), skipping chunks 1–2',
      },
      {
        id: 'resume-12mib',
        label: 'Resumes PATCH at 12 MiB because Transmission Control Protocol (TCP) ACKed 2 MiB of Chunk 3 before the 503',
      },
    ],
    correctId: 'resume-10mib',
    stepSummaries: [
      'Inspect the 25 MiB upload split into five 5 MiB chunks. Chunks 1–2 (0–10 MiB) are durably committed; Chunk 3 (10–15 MiB) hit HTTP 503 after transmitting 2 MiB (at 12 MiB).',
      'Step 1 — Authoritative HEAD Offset Check: Client sends HEAD /files/u-91. The server only commits complete validated chunks, discarding the unverified 2 MiB buffer and returning Upload-Offset: 10485760.',
      'Step 2 — Jittered Exponential Backoff + PATCH: Client waits rand(0, min(cap, base * 2^attempt)) and retries PATCH from Upload-Offset: 10485760 with Upload-Checksum: sha256 <chunk-digest>.',
      'Step 3 — Final SHA-256 & Verdict: Chunks 3–5 complete to 25 MiB with zero retransmission of the first 10 MiB (saving 40% bandwidth vs. monolithic multipart/form-data restart).',
    ],
    verdictText:
      'Client resumes PATCH at Upload-Offset: 10485760 (10 MiB) after jittered backoff; unverified bytes (10–12 MiB) are discarded cleanly.',
  },
  'sse-resume-tokens': {
    id: 'sse-resume-tokens',
    shortLabel: '3. SSE Last-Event-ID',
    title: 'Server-Sent Events (SSE) Over HTTP/2 & Cellular Handoff Recovery',
    snippet: 'Content-Type: text/event-stream | retry: 1500 | events id: 42, 43 → Wi-Fi drops',
    questionStem:
      'A Large Language Model (LLM) token stream over Server-Sent Events (SSE) sends retry: 1500 and events id: 42, id: 43 before a Wi-Fi to 5G cellular handoff drops Transmission Control Protocol (TCP). When native EventSource reconnects, what happens?',
    options: [
      {
        id: 'no-resume',
        label: 'Restarts generation from token 0 unless client code manually tracks cursors in localStorage',
      },
      {
        id: 'last-event-id',
        label: 'Browser waits ~1.5 s and sends Last-Event-ID: 43 header so the server replays id ≥ 44 from buffer',
      },
      {
        id: 'ws-upgrade',
        label: 'EventSource automatically upgrades to WebSocket and sends a binary ACK for event 43',
      },
    ],
    correctId: 'last-event-id',
    stepSummaries: [
      'Inspect the HTTP/2 SSE stream: events id: 42 ("Hello") and id: 43 (" world") arrived; id: 44–45 are queued on the server when the phone switches from Wi-Fi to 5G cellular.',
      'Step 1 — Native Retry Timer: EventSource detects EOF/network change, waits the server-configured retry: 1500 ms (no custom JS timer needed), and opens a new HTTP/2 GET request.',
      'Step 2 — Automatic Last-Event-ID Header: The browser automatically attaches Last-Event-ID: 43. The stateless SSE edge reads events > 43 from its short Time to Live (TTL) Redis Stream via XREAD (stream consumer read command).',
      'Step 3 — Seamless Replay & Verdict: Tokens id: 44 and id: 45 stream immediately without duplicating 42–43 or re-invoking the expensive LLM inference pass.',
    ],
    verdictText:
      'EventSource automatically reconnects after retry: 1500 ms with Last-Event-ID: 43, enabling lossless replay of id ≥ 44.',
  },
  'ws-backpressure': {
    id: 'ws-backpressure',
    shortLabel: '4. WS Backpressure',
    title: 'WebSocket (RFC 6455) Slow-Consumer Backpressure & bufferedAmount',
    snippet: 'Producer: 64 KiB / 10 ms (6.4 MB/s) | 3G Uplink: 1.0 MB/s | No backpressure check',
    questionStem:
      'A client calls ws.send(64 KiB) every 10 ms (6.4 MB/s) over a 1.0 MB/s link without inspecting ws.bufferedAmount. After 2 seconds (200 ticks), what happens to browser memory and latency?',
    options: [
      {
        id: 'tcp-pauses-js',
        label: 'ws.send() blocks the JavaScript Main Thread synchronously until TCP drains',
      },
      {
        id: 'ws-drops-old',
        label: 'RFC 6455 automatically discards older queued frames when Round-Trip Time (RTT) exceeds 200 ms',
      },
      {
        id: 'buffer-grows',
        label: 'ws.bufferedAmount grows by ~54 KiB/tick (~10.8 MB in 2s), risking Out-of-Memory (OOM) unless gated by a high-water mark',
      },
    ],
    correctId: 'buffer-grows',
    stepSummaries: [
      'Inspect the producer vs. link rates at t = 0: Producer emits 64 KiB every 10 ms (6.4 MB/s) while the 3G socket drains only 10 KiB every 10 ms (1.0 MB/s).',
      'Step 1 — t = 1s Unchecked Send: ws.send() is non-blocking! Once the kernel TCP send buffer fills, browser userspace WebSocket queue accumulates ~5.4 MB of stale frames.',
      'Step 2 — t = 2s Buffer Bloat vs. High-Water Mark: Unchecked ws.bufferedAmount hits ~10.8 MB (~10.8 s of stale queue lag!) heading toward tab Out-of-Memory (OOM). Adding a 256 KiB high-water check pauses or coalesces deltas.',
      'Step 3 — Bounded Queue & Verdict: Application-level backpressure (checking ws.bufferedAmount < HIGH_WATER and coalescing intermediate positions) keeps latency sub-250 ms and memory flat.',
    ],
    verdictText:
      'ws.bufferedAmount balloons to ~10.8 MB in 2 s (stale queue + OOM risk); app-level high-water checks + delta coalescing bound memory and latency.',
  },
};

const STEP_LABELS = [
  '0. Inspect & Predict',
  '1. Trigger Mechanism',
  '2. Failure / Edge Trace',
  '3. Fix & Verdict',
] as const;

export function A11yFormsAndRealtimeWebLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('a11y-focus-live');
  const [step, setStep] = useState<number>(0);
  const [prediction, setPrediction] = useState<string | null>(null);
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
        '.a11y-lab-anim',
        { opacity: 0.65, y: 5 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  const showStep1 = step >= 1;
  const showStep2 = step >= 2;
  const showVerdict = step >= 3;
  const predictionMatched = prediction !== null && prediction === preset.correctId;

  const bannerClass = !showVerdict
    ? ''
    : prediction === null || predictionMatched
    ? 'lab-banner--ok'
    : 'lab-banner--warn';

  return (
    <CustomLab
      title="Interactive Lab: Accessibility Traps, tus Chunk Retries, SSE Resume & WebSocket Backpressure"
      badge="Step-0 POE · Full Stack"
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
      <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {/* Preset Selector */}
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

        {/* Step Selector */}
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

        {/* Visual SVG Stage */}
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
                fontSize: '0.71rem',
                padding: '0.15rem 0.45rem',
                borderRadius: 5,
                background: 'var(--bg-code)',
                border: '1px solid var(--border)',
              }}
            >
              {preset.snippet}
            </code>
          </div>

          {presetId === 'a11y-focus-live' && (
            <svg
              viewBox="0 0 820 228"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
              role="img"
              aria-label="Modal focus trap with inert background versus aria-live assistive technology announcement queue"
            >
              <defs>
                <marker id="lab-a11y-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
                </marker>
                <marker id="lab-a11y-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ok)" />
                </marker>
              </defs>

              <rect x="10" y="8" width="800" height="212" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />

              {/* Left: Background main[inert] */}
              <g className="a11y-lab-anim">
                <rect
                  x="24"
                  y="24"
                  width="224"
                  height="180"
                  rx="8"
                  fill="var(--bg-subtle)"
                  stroke={showStep1 ? 'var(--ok)' : 'var(--border-strong)'}
                  strokeDasharray="5 3"
                  strokeWidth="1.5"
                />
                <text x="136" y="45" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  &lt;main inert&gt; (Backdrop)
                </text>
                <rect x="40" y="60" width="192" height="40" rx="6" fill="var(--bg-elevated)" stroke={showVerdict ? 'var(--ok)' : 'var(--border)'} strokeWidth={showVerdict ? 1.8 : 1} />
                <text x="136" y="78" textAnchor="middle" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill={showVerdict ? 'var(--ok)' : 'var(--text)'}>
                  #open-btn (Opener)
                </text>
                <text x="136" y="92" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {showVerdict ? 'Esc restores focus here ✓' : 'Removed from AOM while inert'}
                </text>

                <rect x="40" y="114" width="192" height="40" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" opacity="0.6" />
                <text x="136" y="138" textAnchor="middle" fontSize="9.3" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Nav Links (unreachable by Tab)
                </text>
                <text x="136" y="186" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill={showStep1 ? 'var(--ok)' : 'var(--text-muted)'}>
                  {showStep1 ? 'inert blocks Tab leak ✓' : 'Background DOM'}
                </text>
              </g>

              {/* Center: Modal Dialog Focus Ring */}
              <g className="a11y-lab-anim">
                <rect
                  x="266"
                  y="24"
                  width="274"
                  height="180"
                  rx="8"
                  fill="var(--accent-soft)"
                  stroke="var(--accent)"
                  strokeWidth="1.7"
                />
                <text x="403" y="45" textAnchor="middle" fontSize="10.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                  &lt;dialog aria-modal=&quot;true&quot;&gt;
                </text>

                <rect x="278" y="60" width="114" height="42" rx="6" fill="var(--bg-elevated)" stroke={showStep1 ? 'var(--ok)' : 'var(--accent-border)'} strokeWidth={showStep1 ? 2 : 1.3} />
                <text x="335" y="80" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  [Close] (First)
                </text>
                <text x="335" y="94" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill={showStep1 ? 'var(--ok)' : 'var(--text-muted)'}>
                  {showStep1 ? 'Tab wraps here ✓' : 'tabIndex=0'}
                </text>

                <rect x="412" y="60" width="114" height="42" rx="6" fill="var(--bg-elevated)" stroke={!showStep1 ? 'var(--accent)' : 'var(--border-strong)'} strokeWidth={!showStep1 ? 2 : 1.3} />
                <text x="469" y="80" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  [Save] (Last)
                </text>
                <text x="469" y="94" textAnchor="middle" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--accent)">
                  {!showStep1 ? 'activeElement' : 'Tab wraps ←'}
                </text>

                {/* Wrap arrow */}
                <path
                  d="M 469 106 L 469 134 L 335 134 L 335 106"
                  fill="none"
                  stroke={showStep1 ? 'var(--ok)' : 'var(--accent)'}
                  strokeWidth="1.7"
                  markerEnd={showStep1 ? 'url(#lab-a11y-ok)' : 'url(#lab-a11y-arr)'}
                />
                <text x="403" y="152" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill={showStep1 ? 'var(--ok)' : 'var(--text-secondary)'}>
                  {showStep1 ? 'Focus Ring Trapped Inside Modal ✓' : 'Tab at last control wraps to first'}
                </text>
                <text x="403" y="186" textAnchor="middle" fontSize="8.8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {showVerdict ? 'Escape closes & restores #open-btn' : 'Keydown: Tab / Shift+Tab / Escape'}
                </text>
              </g>

              {/* Right: Screen Reader Live Queue */}
              <g className="a11y-lab-anim">
                <rect
                  x="558"
                  y="24"
                  width="238"
                  height="180"
                  rx="8"
                  fill={showVerdict ? 'var(--ok-soft)' : showStep2 ? 'var(--danger-soft)' : 'var(--warn-soft)'}
                  stroke={showVerdict ? 'var(--ok)' : showStep2 ? 'var(--danger)' : 'var(--warn)'}
                  strokeWidth="1.6"
                />
                <text
                  x="677"
                  y="45"
                  textAnchor="middle"
                  fontSize="10.4"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  fill={showVerdict ? 'var(--ok)' : showStep2 ? 'var(--danger)' : 'var(--warn)'}
                >
                  #ai-stream (Live Region)
                </text>
                <rect x="574" y="60" width="206" height="44" rx="6" fill="var(--bg-elevated)" stroke="var(--border)" />
                <text x="677" y="79" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  {showVerdict ? 'aria-live="polite"' : 'aria-live="assertive"'}
                </text>
                <text x="677" y="94" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {showVerdict ? 'aria-atomic="false" · sentence buf' : 'Mutated every ~40 ms token'}
                </text>

                <rect x="574" y="116" width="206" height="52" rx="6" fill="var(--bg-elevated)" stroke={showStep2 && !showVerdict ? 'var(--danger)' : 'var(--border)'} />
                <text x="677" y="136" textAnchor="middle" fontSize="8.6" fontWeight="700" fontFamily="var(--font-mono)" fill={showStep2 && !showVerdict ? 'var(--danger)' : showVerdict ? 'var(--ok)' : 'var(--text-secondary)'}>
                  {showVerdict
                    ? 'Speaks after focus settles ✓'
                    : showStep2
                    ? 'INTERRUPT: "Clo—" cut off!'
                    : 'Screen Reader Speech Queue'}
                </text>
                <text x="677" y="154" textAnchor="middle" fontSize="8" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {showVerdict
                    ? 'Zero modal announcement clash'
                    : showStep2
                    ? 'assertive flushes active utterance'
                    : 'Awaiting next DOM text mutation'}
                </text>
              </g>
            </svg>
          )}

          {presetId === 'tus-chunk-retry' && (
            <svg
              viewBox="0 0 820 226"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
              role="img"
              aria-label="Resumable tus 25 MiB upload split into 5 MiB chunks showing committed offset 10 MiB, HTTP 503 failure at 12 MiB, HEAD recovery, and PATCH resume"
            >
              <rect x="10" y="8" width="800" height="210" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
              <text x="26" y="30" fontSize="11.2" fontWeight="700" fill="var(--text)">
                tus Resumable Upload State (25 MiB = 5 × 5 MiB Chunks)
              </text>
              <text x="794" y="30" textAnchor="end" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                {showVerdict
                  ? 'Committed: 25 MiB / 25 MiB (SHA-256 Verified ✓)'
                  : showStep1
                  ? 'HEAD Upload-Offset: 10485760 (10 MiB)'
                  : 'Last Durable Offset: 10 MiB | Dropped at 12 MiB'}
              </text>

              {[
                { idx: 1, range: '0–5 MiB', state: 'ok' },
                { idx: 2, range: '5–10 MiB', state: 'ok' },
                { idx: 3, range: '10–15 MiB', state: showVerdict ? 'ok' : showStep2 ? 'retrying' : 'fault' },
                { idx: 4, range: '15–20 MiB', state: showVerdict ? 'ok' : 'pending' },
                { idx: 5, range: '20–25 MiB', state: showVerdict ? 'ok' : 'pending' },
              ].map((c, i) => {
                const x = 26 + i * 155;
                const fill =
                  c.state === 'ok'
                    ? 'var(--ok-soft)'
                    : c.state === 'retrying'
                    ? 'var(--accent-soft)'
                    : c.state === 'fault'
                    ? 'var(--danger-soft)'
                    : 'var(--bg-subtle)';
                const stroke =
                  c.state === 'ok'
                    ? 'var(--ok)'
                    : c.state === 'retrying'
                    ? 'var(--accent)'
                    : c.state === 'fault'
                    ? 'var(--danger)'
                    : 'var(--border-strong)';
                return (
                  <g key={c.idx} className="a11y-lab-anim">
                    <rect x={x} y="48" width="144" height="82" rx="8" fill={fill} stroke={stroke} strokeWidth="1.6" />
                    <text x={x + 72} y="69" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                      Chunk {c.idx}
                    </text>
                    <text x={x + 72} y="85" textAnchor="middle" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-secondary)">
                      {c.range}
                    </text>
                    <rect x={x + 12} y="96" width="120" height="24" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
                    <text
                      x={x + 72}
                      y="112"
                      textAnchor="middle"
                      fontSize="8.9"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill={
                        c.state === 'ok'
                          ? 'var(--ok)'
                          : c.state === 'retrying'
                          ? 'var(--accent)'
                          : c.state === 'fault'
                          ? 'var(--danger)'
                          : 'var(--text-muted)'
                      }
                    >
                      {c.state === 'ok'
                        ? 'COMMITTED ✓'
                        : c.state === 'retrying'
                        ? 'PATCH @ 10 MiB'
                        : c.state === 'fault'
                        ? '503 @ 12 MiB ✗'
                        : 'QUEUED'}
                    </text>
                  </g>
                );
              })}

              {/* Protocol Exchange Box */}
              <rect x="26" y="146" width="768" height="58" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="42" y="169" fontSize="9.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {!showStep1
                  ? 'Step 0: Chunks 1–2 stored (10 MiB). Chunk 3 failed mid-flight after 2 MiB (total sent = 12 MiB).'
                  : !showStep2
                  ? 'Step 1: HEAD /files/u-91 → 200 OK · Upload-Offset: 10485760 (server discarded unverified 10–12 MiB tail).'
                  : !showVerdict
                  ? 'Step 2: Full-Jitter Backoff (e.g. 640 ms) → PATCH /files/u-91 (Upload-Offset: 10485760, Upload-Checksum: sha256).'
                  : 'Step 3: Chunks 3–5 uploaded & SHA-256 verified! Retransmitted 5 MiB instead of all 25 MiB (80% saved).'}
              </text>
              <text x="42" y="189" fontSize="9.2" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                {showStep2
                  ? 'Invariant: Server enforces Upload-Offset == stored_offset (Compare-and-Swap) to reject duplicate/out-of-order PATCHes.'
                  : 'Next step checks authoritative server offset via HEAD before retrying.'}
              </text>
            </svg>
          )}

          {presetId === 'sse-resume-tokens' && (
            <svg
              viewBox="0 0 820 226"
              style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
              role="img"
              aria-label="Server-Sent Events over HTTP/2 streaming tokens id 42 and 43, dropping on Wi-Fi to 5G handoff, and resuming id 44 and 45 via Last-Event-ID"
            >
              <rect x="10" y="8" width="800" height="210" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
              <text x="26" y="30" fontSize="11.2" fontWeight="700" fill="var(--text)">
                EventSource (SSE over HTTP/2) — Wi-Fi → 5G Cellular Handoff Replay
              </text>

              {/* Event Sequence Pills */}
              {[
                { id: 42, txt: '"Hello"', phase: 0 },
                { id: 43, txt: '" world"', phase: 0 },
                { id: 44, txt: '" from"', phase: 3 },
                { id: 45, txt: '" edge!"', phase: 3 },
              ].map((ev, idx) => {
                const x = 26 + idx * 195;
                const delivered = ev.phase === 0 || showVerdict;
                return (
                  <g key={ev.id} className="a11y-lab-anim">
                    <rect
                      x={x}
                      y="48"
                      width="178"
                      height="74"
                      rx="8"
                      fill={delivered ? 'var(--ok-soft)' : showStep2 ? 'var(--accent-soft)' : 'var(--warn-soft)'}
                      stroke={delivered ? 'var(--ok)' : showStep2 ? 'var(--accent)' : 'var(--warn)'}
                      strokeWidth="1.5"
                    />
                    <text x={x + 89} y="69" textAnchor="middle" fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                      id: {ev.id}
                    </text>
                    <text x={x + 89} y="87" textAnchor="middle" fontSize="9.8" fontFamily="var(--font-mono)" fill="var(--accent)">
                      data: {ev.txt}
                    </text>
                    <text
                      x={x + 89}
                      y="107"
                      textAnchor="middle"
                      fontSize="8.8"
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                      fill={delivered ? 'var(--ok)' : 'var(--warn)'}
                    >
                      {delivered ? 'Rendered in UI ✓' : showStep2 ? 'Replaying from Redis' : 'Buffered on Server'}
                    </text>
                  </g>
                );
              })}

              {/* Network Drop Marker between 43 and 44 */}
              <line x1="409" y1="42" x2="409" y2="132" stroke="var(--danger)" strokeWidth="2" strokeDasharray="4 3" />
              <rect x="336" y="128" width="146" height="22" rx="4" fill="var(--danger-soft)" stroke="var(--danger)" />
              <text x="409" y="143" textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--danger)">
                Wi-Fi → 5G TCP Drop!
              </text>

              {/* Bottom Status Box */}
              <rect x="26" y="158" width="768" height="46" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
              <text x="42" y="177" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                {!showStep1
                  ? 'Before drop: Browser recorded lastEventId = "43" and retry = 1500 ms from SSE stream.'
                  : !showStep2
                  ? 'Step 1: EventSource waits 1500 ms automatically → opens new HTTP/2 GET /chat/stream.'
                  : !showVerdict
                  ? 'Step 2: Request includes [Last-Event-ID: 43] → Server runs Redis XREAD (stream read) for id > 43.'
                  : 'Step 3: Events 44 & 45 resume seamlessly! Zero duplicate tokens and zero wasted LLM re-inference.'}
              </text>
              <text x="42" y="194" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                Note: Always set id: per SSE chunk &amp; buffer recent stream events (e.g., 60 s TTL) to make reconnects lossless.
              </text>
            </svg>
          )}

          {presetId === 'ws-backpressure' && (() => {
            const queuedMb = !showStep1 ? 0 : !showStep2 ? 5.4 : showVerdict ? 0.25 : 10.8;
            const barPct = Math.min(100, (queuedMb / 12) * 100);
            const barColor = showVerdict ? 'var(--ok)' : queuedMb > 4 ? 'var(--danger)' : 'var(--accent)';
            return (
              <svg
                viewBox="0 0 820 226"
                style={{ width: '100%', height: 'auto', display: 'block', maxWidth: 820, margin: '0 auto' }}
                role="img"
                aria-label="WebSocket RFC 6455 bufferedAmount queue growth when sending 6.4 MB/s over a 1.0 MB/s 3G uplink versus high-water mark backpressure"
              >
                <rect x="10" y="8" width="800" height="210" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.4" />
                <text x="26" y="30" fontSize="11.2" fontWeight="700" fill="var(--text)">
                  WebSocket (RFC 6455) Outbound Queue: Producer (6.4 MB/s) vs. Link (1.0 MB/s)
                </text>

                {/* Producer Box */}
                <rect x="26" y="48" width="210" height="78" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
                <text x="131" y="70" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent)">
                  App Producer
                </text>
                <text x="131" y="89" textAnchor="middle" fontSize="8.6" fontFamily="var(--font-mono)" fill="var(--text)">
                  {showVerdict ? 'Checks bufferedAmount < 256 KiB' : 'ws.send(64 KiB) / 10 ms'}
                </text>
                <text x="131" y="106" textAnchor="middle" fontSize="8.4" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  {showVerdict ? 'Coalesces deltas when full ✓' : 'Rate = 6.4 MB/s (non-blocking)'}
                </text>

                {/* Queue Gauge */}
                <rect x="260" y="48" width="310" height="78" rx="8" fill="var(--bg-subtle)" stroke={barColor} strokeWidth="1.7" />
                <text x="415" y="70" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  ws.bufferedAmount = {queuedMb.toFixed(2)} MB
                </text>
                <rect x="278" y="82" width="274" height="18" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
                <rect x="278" y="82" width={Math.max(6, (274 * barPct) / 100)} height="18" rx="5" fill={barColor} />
                <text x="415" y="116" textAnchor="middle" fontSize="8.9" fontWeight="700" fontFamily="var(--font-mono)" fill={barColor}>
                  {!showStep1
                    ? 't = 0s · Queue empty (0 MB)'
                    : !showStep2
                    ? 't = 1s · +5.4 MB stale frames queued!'
                    : !showVerdict
                    ? 't = 2s · +10.8 MB (10.8s lag → OOM risk!)'
                    : 'Capped ≤ 0.25 MB (250 ms max lag ✓)'}
                </text>

                {/* 3G Uplink Box */}
                <rect x="594" y="48" width="200" height="78" rx="8" fill="var(--teal-soft)" stroke="var(--teal)" strokeWidth="1.5" />
                <text x="694" y="70" textAnchor="middle" fontSize="10.4" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--teal)">
                  3G Cellular TCP Socket
                </text>
                <text x="694" y="89" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--text)">
                  Drain = 1.0 MB/s
                </text>
                <text x="694" y="106" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Backpressure builds upstream
                </text>

                {/* Explanation Strip */}
                <rect x="26" y="142" width="768" height="60" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
                <text x="42" y="164" fontSize="9.6" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
                  {showVerdict
                    ? 'Fix: Poll or gate sends on (ws.bufferedAmount < 256 * 1024); coalesce intermediate frames into latest snapshot.'
                    : 'Why ws.send() never pauses JS: RFC 6455 send() copies into browser userspace queue asynchronously.'}
                </text>
                <text x="42" y="184" fontSize="9.1" fontFamily="var(--font-mono)" fill="var(--text-muted)">
                  Server side: check socket backpressure too (e.g., ws.bufferedAmount &gt; limit → drop/disconnect slow fan-out client).
                </text>
              </svg>
            );
          })()}
        </div>

        {/* Step Summary & Verdict Banner */}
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
                <span>
                  <strong>Verdict:</strong> {preset.verdictText}
                </span>
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
                    {predictionMatched ? 'Prediction matched ✓' : 'Prediction differed — review step 1–2'}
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
