import { useMemo, useRef, useState } from 'react';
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

type PresetId = 'closed-1' | 'open-100' | 'closed-4' | 'hdr-backfill';
type PredictionChoice = 'masks' | 'moderate' | 'explodes';

interface SimPreset {
  id: PresetId;
  shortLabel: string;
  title: string;
  modeTag: string;
  questionStem: string;
  truth: PredictionChoice;
  healthyCount: number;
  pausedMeasuredCount: number;
  omittedCount: number;
  backfilledCount: number;
  p50: number;
  p90: number;
  p99: number;
  max: number;
  bucketCounts: { label: string; raw: number; corrected: number; highlight?: boolean }[];
  stepSummaries: [string, string, string, string];
  verdictDetail: string;
}

const PRESETS: Record<PresetId, SimPreset> = {
  'closed-1': {
    id: 'closed-1',
    shortLabel: '1. Closed-Loop wrk (1 Conn)',
    title: 'Closed-Loop wrk (1 Connection, 10 ms Service Time, 500 ms GC Pause)',
    modeTag: 'Closed-Loop · Coordinated Omission',
    questionStem:
      'Prediction: Out of a 2,000 ms run, 1 client sends the next request only after receiving a reply (10 ms normal, one 500 ms Stop-The-World pause at t=500–1,000 ms). What will the reported P99 latency be?',
    truth: 'masks',
    healthyCount: 150,
    pausedMeasuredCount: 1,
    omittedCount: 49,
    backfilledCount: 0,
    p50: 10,
    p90: 10,
    p99: 10,
    max: 500,
    bucketCounts: [
      { label: '8–15 ms', raw: 150, corrected: 150 },
      { label: '16–63 ms', raw: 0, corrected: 0 },
      { label: '64–255 ms', raw: 0, corrected: 0 },
      { label: '256–511 ms', raw: 1, corrected: 1, highlight: true },
    ],
    stepSummaries: [
      'Inspect the 2,000 ms window. The server freezes from t=500 to t=1,000 ms. In closed-loop mode, the client waits on req #50 and never sends requests #51–#99 during the freeze. Predict P99 above!',
      'Schedule trace: 50 requests finish before t=500 ms (10 ms each), 1 request (#50) stalls for 500 ms, and 100 finish after t=1,000 ms. 49 expected slots were silently skipped.',
      'HdrHistogram records 150 samples in [8–15 ms] and only 1 sample in [256–511 ms] (0.66% of 151 total). Because 0.66% < 1%, the 99th percentile sits at index 149 -> 10 ms!',
      'Coordinated Omission masks the outage: P99 reports 10 ms even though the server was completely unresponsive for 25% of the entire benchmark!',
    ],
    verdictDetail: 'P99 = 10 ms (1/151 = 0.66% > 10 ms; 49 expected requests omitted)',
  },
  'open-100': {
    id: 'open-100',
    shortLabel: '2. Open-Loop wrk2 (100 RPS)',
    title: 'Open-Loop wrk2 (Fixed 100 RPS = 10 ms Interval, 500 ms GC Pause)',
    modeTag: 'Open-Loop · True Response Time',
    questionStem:
      'Prediction: An open-loop wrk2 generator fires on a strict 10 ms schedule (200 total requests) across the same 500 ms pause (worker pool unfreezes concurrently at t=1,000 ms). What will P99 be?',
    truth: 'explodes',
    healthyCount: 150,
    pausedMeasuredCount: 50,
    omittedCount: 0,
    backfilledCount: 0,
    p50: 10,
    p90: 310,
    p99: 490,
    max: 510,
    bucketCounts: [
      { label: '8–15 ms', raw: 150, corrected: 150 },
      { label: '16–63 ms', raw: 5, corrected: 5 },
      { label: '64–255 ms', raw: 19, corrected: 19 },
      { label: '256–511 ms', raw: 26, corrected: 26, highlight: true },
    ],
    stepSummaries: [
      'Inspect the fixed 100 Requests Per Second (RPS) arrival schedule. Requests #50–#99 still arrive every 10 ms during the 500 ms pause and pile up in the queue. Predict P99 above!',
      'Schedule trace: All 50 paused-window arrivals wait until t=1,000 ms, experiencing response times (1,000 - t_sched) + 10 ms = 510, 500, 490, ..., 20 ms.',
      'HdrHistogram records 150 fast samples and 50 tail samples spread across [16–511 ms]. Now 25% of all 200 requests exceed the 10 ms Service Level Objective!',
      'Open-loop reveals the real user impact: P50 stays 10 ms, P90 jumps to 310 ms, and P99 explodes to 490 ms—matching the 500 ms outage.',
    ],
    verdictDetail: 'P99 = 490 ms, P90 = 310 ms (50/200 = 25% impacted; zero omitted arrivals)',
  },
  'closed-4': {
    id: 'closed-4',
    shortLabel: '3. Closed-Loop wrk (4 Conns)',
    title: 'Closed-Loop wrk Scaled to 4 Concurrent Connections (500 ms Pause)',
    modeTag: 'Closed-Loop · Concurrency Trap',
    questionStem:
      'Prediction: Engineers often add more closed-loop threads hoping to fix latency blind spots. With 4 connections (each 10 ms healthy) hitting the 500 ms pause, what happens to P99?',
    truth: 'masks',
    healthyCount: 600,
    pausedMeasuredCount: 4,
    omittedCount: 196,
    backfilledCount: 0,
    p50: 10,
    p90: 10,
    p99: 10,
    max: 500,
    bucketCounts: [
      { label: '8–15 ms', raw: 600, corrected: 600 },
      { label: '16–63 ms', raw: 0, corrected: 0 },
      { label: '64–255 ms', raw: 0, corrected: 0 },
      { label: '256–511 ms', raw: 4, corrected: 4, highlight: true },
    ],
    stepSummaries: [
      'Now 4 closed-loop connections each send back-to-back requests (600 healthy + 4 stalled). Does 4x concurrency expose the 500 ms pause at P99? Predict above!',
      'Schedule trace: All 4 connections stall simultaneously on a single request at t=500 ms. Each skips 49 slots (196 omitted across the 4 connections)!',
      'HdrHistogram records 600 samples at 10 ms and 4 samples at 500 ms. Notice 4 / 604 = 0.66%—the exact same tail fraction as 1 connection!',
      'Adding closed-loop concurrency NEVER fixes Coordinated Omission: healthy throughput and omitted requests scale together, keeping P99 pinned at 10 ms.',
    ],
    verdictDetail: 'P99 = 10 ms (4/604 = 0.66% > 10 ms; 196 expected requests omitted)',
  },
  'hdr-backfill': {
    id: 'hdr-backfill',
    shortLabel: '4. HdrHistogram CO Back-Fill',
    title: 'HdrHistogram recordValueWithExpectedInterval(500 ms, 10 ms)',
    modeTag: 'Post-Hoc Correction · HdrHistogram',
    questionStem:
      'Prediction: Starting from the 1-connection closed-loop samples (150 x 10 ms, 1 x 500 ms), HdrHistogram auto-backfills missed 10 ms intervals up to 500 ms. What happens to P99?',
    truth: 'explodes',
    healthyCount: 150,
    pausedMeasuredCount: 1,
    omittedCount: 0,
    backfilledCount: 49,
    p50: 10,
    p90: 300,
    p99: 490,
    max: 500,
    bucketCounts: [
      { label: '8–15 ms', raw: 150, corrected: 151 },
      { label: '16–63 ms', raw: 0, corrected: 5 },
      { label: '64–255 ms', raw: 0, corrected: 19 },
      { label: '256–511 ms', raw: 1, corrected: 25, highlight: true },
    ],
    stepSummaries: [
      'We have only the 1-connection closed-loop data (150 x 10 ms + 1 x 500 ms), plus the expected interval (10 ms). Predict P99 after HdrHistogram CO correction!',
      'Correction loop: Seeing 500 ms > 10 ms, recordValueWithExpectedInterval() steps down by 10 ms (490, 480, ..., 10 ms), synthesizing the 49 omitted waits.',
      'Compare raw vs. corrected HdrHistogram buckets: 1 + 49 = 50 tail samples populate [8–511 ms], restoring the linear wait-time ramp.',
      'CO-corrected HdrHistogram recovers P90 = 300 ms and P99 = 490 ms from closed-loop logs, matching open-loop wrk2 without rewriting the client!',
    ],
    verdictDetail: 'Corrected P99 = 490 ms, P90 = 300 ms (49 omitted samples reconstructed)',
  },
};

const STEP_LABELS = [
  '1. Inspect & Predict',
  '2. Arrival Schedule',
  '3. HdrHistogram Buckets',
  '4. Verdict & Error',
] as const;

const PREDICTION_LABELS: Record<PredictionChoice, string> = {
  masks: 'P99 ≈ 10 ms (Masks Pause)',
  moderate: 'P99 ≈ 60–120 ms (Partial)',
  explodes: 'P99 ≥ 350 ms (Exposes Pause)',
};

export function CoordinatedOmissionLab() {
  const { reducedMotion } = useSlidePlayback();
  const [presetId, setPresetId] = useState<PresetId>('closed-1');
  const [step, setStep] = useState<number>(0);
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
        '.co-anim-target',
        { opacity: 0.55, y: 4 },
        { opacity: 1, y: 0, duration: 0.24, stagger: 0.03, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: containerRef, dependencies: [step, presetId, reducedMotion] }
  );

  // Representative 20 slots representing t = 0..2000 ms (each slot = 100 ms / 10 requests)
  // Slots 0..4 (0..500 ms healthy), Slots 5..9 (500..1000 ms pause), Slots 10..19 (1000..2000 ms healthy)
  const timelineSlots = useMemo(() => {
    return Array.from({ length: 20 }, (_, i) => {
      const inPause = i >= 5 && i < 10;
      const isPauseStart = i === 5;
      let kind: 'healthy' | 'stalled' | 'omitted' | 'queued' | 'backfilled' = 'healthy';
      if (inPause) {
        if (presetId === 'open-100') {
          kind = 'queued';
        } else if (presetId === 'hdr-backfill') {
          kind = isPauseStart ? 'stalled' : 'backfilled';
        } else {
          kind = isPauseStart ? 'stalled' : 'omitted';
        }
      }
      return { idx: i, tStart: i * 100, inPause, kind };
    });
  }, [presetId]);

  const showScheduleDetail = step >= 1;
  const showBuckets = step >= 2;
  const showVerdict = step >= 3;

  const bannerClass = !showVerdict
    ? ''
    : preset.truth === 'masks'
    ? 'lab-banner--danger'
    : 'lab-banner--ok';

  const predictionMatched = prediction !== null && prediction === preset.truth;
  const maxBucketVal = Math.max(
    ...preset.bucketCounts.map((b) => Math.max(b.raw, b.corrected)),
    1
  );

  // SVG timeline geometry
  const svgW = 820;
  const svgH = 166;
  const padL = 68;
  const padR = 796;
  const slotW = (padR - padL) / 20;

  return (
    <CustomLab
      title="Coordinated Omission & HdrHistogram Simulator"
      badge="Load Lab · POE"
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
        {/* Scenario Preset Pills */}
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
            {(['masks', 'moderate', 'explodes'] as PredictionChoice[]).map((choice) => (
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

        {/* Visual 1: Arrival & Execution Timeline SVG */}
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
            viewBox={`0 0 ${svgW} ${svgH}`}
            style={{ width: '100%', height: 'auto', display: 'block', maxWidth: svgW, margin: '0 auto' }}
            role="img"
            aria-label={`Request arrival timeline for ${preset.title}`}
          >
            {/* Pause Band (t = 500..1000 ms, slots 5..9) */}
            <rect
              x={padL + 5 * slotW}
              y={26}
              width={5 * slotW}
              height={96}
              rx={6}
              fill="var(--danger-soft)"
              stroke="var(--danger-border)"
              strokeDasharray="4 3"
            />
            <text
              x={padL + 7.5 * slotW}
              y={18}
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              fill="var(--danger)"
            >
              500 ms STW GC Pause (t=500..1,000 ms)
            </text>

            {/* Row Labels */}
            <text x="12" y={56} fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text-muted)">
              Ideal
            </text>
            <text x="12" y={98} fontSize="10.2" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              Actual
            </text>

            {/* 20 Time Slots (100 ms buckets of 10 arrivals each) */}
            {timelineSlots.map((slot) => {
              const x = padL + slot.idx * slotW + 2;
              const w = slotW - 4;

              // Top row: Ideal open-loop arrivals (always active)
              const idealFill = 'var(--accent-soft)';
              const idealStroke = 'var(--accent)';

              // Bottom row: Actual recorded requests
              let actFill = 'var(--ok-soft)';
              let actStroke = 'var(--ok)';
              let actLabel = '10ms';
              let dashed = false;

              if (showScheduleDetail && slot.inPause) {
                if (slot.kind === 'stalled') {
                  actFill = 'var(--warn-soft)';
                  actStroke = 'var(--warn)';
                  actLabel = '500';
                } else if (slot.kind === 'omitted') {
                  actFill = 'transparent';
                  actStroke = 'var(--danger)';
                  actLabel = 'SKIP';
                  dashed = true;
                } else if (slot.kind === 'queued') {
                  actFill = 'var(--danger-soft)';
                  actStroke = 'var(--danger)';
                  actLabel = `${510 - (slot.idx - 5) * 100}`;
                } else if (slot.kind === 'backfilled') {
                  actFill = 'var(--purple-soft)';
                  actStroke = 'var(--purple)';
                  actLabel = '+CO';
                }
              } else if (!showScheduleDetail && slot.inPause) {
                actFill = 'var(--bg-subtle)';
                actStroke = 'var(--border-strong)';
                actLabel = '?';
              }

              return (
                <g key={slot.idx} className="co-anim-target">
                  <rect
                    x={x}
                    y={38}
                    width={w}
                    height={24}
                    rx={4}
                    fill={idealFill}
                    stroke={idealStroke}
                    strokeWidth="1.2"
                  />
                  <text
                    x={x + w / 2}
                    y={53}
                    textAnchor="middle"
                    fontSize="8.5"
                    fontFamily="var(--font-mono)"
                    fill="var(--text)"
                  >
                    100/s
                  </text>

                  <rect
                    x={x}
                    y={80}
                    width={w}
                    height={28}
                    rx={4}
                    fill={actFill}
                    stroke={actStroke}
                    strokeWidth="1.4"
                    strokeDasharray={dashed ? '3 2' : undefined}
                  />
                  <text
                    x={x + w / 2}
                    y={98}
                    textAnchor="middle"
                    fontSize="8.8"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                    fill={
                      dashed
                        ? 'var(--danger)'
                        : slot.kind === 'backfilled' && showScheduleDetail
                        ? 'var(--purple)'
                        : 'var(--text)'
                    }
                  >
                    {actLabel}
                  </text>
                </g>
              );
            })}

            {/* Time Axis Labels (clear of boxes) */}
            {[0, 500, 1000, 1500, 2000].map((ms) => {
              const xPos = padL + (ms / 2000) * (padR - padL);
              return (
                <g key={ms}>
                  <line x1={xPos} y1={126} x2={xPos} y2={132} stroke="var(--border-strong)" />
                  <text
                    x={xPos}
                    y={146}
                    textAnchor={ms === 0 ? 'start' : ms === 2000 ? 'end' : 'middle'}
                    fontSize="9.5"
                    fontFamily="var(--font-mono)"
                    fill="var(--text-muted)"
                  >
                    t={ms}ms
                  </text>
                </g>
              );
            })}
            <text
              x={430}
              y={160}
              textAnchor="middle"
              fontSize="9.5"
              fontFamily="var(--font-mono)"
              fill="var(--text-faint)"
            >
              Each block = 100 ms interval (10 ideal scheduled requests at 100 RPS)
            </text>
          </svg>
        </div>

        {/* Visual 2: HdrHistogram Buckets + Percentiles (Step >= 2) */}
        {showBuckets && (
          <div className="lab-grid-2 co-anim-target">
            <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
              <div className="panel-box-title" style={{ marginBottom: '0.35rem' }}>
                HdrHistogram Log-Linear Bucket Counts
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                {preset.bucketCounts.map((b) => {
                  const val = presetId === 'hdr-backfill' ? b.corrected : b.raw;
                  const pct = val === 0 ? 0 : Math.max(4, (val / maxBucketVal) * 100);
                  return (
                    <div
                      key={b.label}
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '86px 1fr 48px',
                        alignItems: 'center',
                        gap: '0.45rem',
                        fontSize: '0.76rem',
                      }}
                    >
                      <span className="mono" style={{ color: 'var(--text-secondary)' }}>
                        {b.label}
                      </span>
                      <div
                        style={{
                          height: '12px',
                          background: 'var(--bg-subtle)',
                          borderRadius: '4px',
                          overflow: 'hidden',
                        }}
                      >
                        <div
                          style={{
                            width: `${pct}%`,
                            height: '100%',
                            background: b.highlight ? 'var(--danger)' : 'var(--accent)',
                            borderRadius: '4px',
                          }}
                        />
                      </div>
                      <span className="mono" style={{ textAlign: 'right', fontWeight: 700 }}>
                        {val}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="panel-box" style={{ padding: '0.55rem 0.75rem' }}>
              <div className="panel-box-title" style={{ marginBottom: '0.35rem' }}>
                Reported Percentiles &amp; Sample Accounting
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(4, 1fr)',
                  gap: '0.4rem',
                  marginBottom: '0.45rem',
                }}
              >
                {[
                  { k: 'P50', v: `${preset.p50} ms`, warn: false },
                  { k: 'P90', v: `${preset.p90} ms`, warn: preset.p90 > 50 },
                  { k: 'P99', v: `${preset.p99} ms`, warn: preset.p99 > 50 },
                  { k: 'Max', v: `${preset.max} ms`, warn: true },
                ].map((m) => (
                  <div
                    key={m.k}
                    style={{
                      padding: '0.35rem',
                      borderRadius: '6px',
                      background: 'var(--bg-subtle)',
                      border: `1px solid ${m.warn ? 'var(--warn-border)' : 'var(--border)'}`,
                      textAlign: 'center',
                    }}
                  >
                    <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
                      {m.k}
                    </div>
                    <div
                      className="mono"
                      style={{
                        fontSize: '0.84rem',
                        fontWeight: 700,
                        color: m.k === 'P99' && preset.truth === 'masks' ? 'var(--danger)' : 'var(--text)',
                      }}
                    >
                      {m.v}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mono" style={{ fontSize: '0.73rem', color: 'var(--text-secondary)' }}>
                Healthy: {preset.healthyCount} · Paused: {preset.pausedMeasuredCount} · Omitted:{' '}
                <strong style={{ color: preset.omittedCount > 0 ? 'var(--danger)' : 'var(--ok)' }}>
                  {preset.omittedCount}
                </strong>
                {preset.backfilledCount > 0 ? ` · Back-filled: +${preset.backfilledCount}` : ''}
              </div>
            </div>
          </div>
        )}

        {/* Step Explanation & Verdict Banner */}
        <div className={`lab-banner ${bannerClass}`} style={{ fontSize: '0.83rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              {showVerdict && preset.truth !== 'masks' && (
                <CheckCircle2 size={17} style={{ color: 'var(--ok)', flexShrink: 0, marginTop: 2 }} />
              )}
              {showVerdict && preset.truth === 'masks' && (
                <AlertTriangle size={17} style={{ color: 'var(--danger)', flexShrink: 0, marginTop: 2 }} />
              )}
              <div>
                <strong>{STEP_LABELS[step]}:</strong> {preset.stepSummaries[step]}
              </div>
            </div>

            {showVerdict && (
              <div
                className="mono"
                style={{
                  fontSize: '0.77rem',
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
                {prediction !== null && (
                  <span style={{ color: predictionMatched ? 'var(--ok)' : 'var(--danger)', fontWeight: 700 }}>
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
